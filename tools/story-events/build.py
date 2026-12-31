"""Render the editorial catalogue from the source notes. No game files are written."""
from collections import Counter
from pathlib import Path
import argparse
import csv
import html
import json
import re
from urllib.parse import urlsplit, unquote

HERE = Path(__file__).resolve().parent
PLANS = HERE.parents[1] / "docs/plans"
SOURCE = PLANS / "event-sources"
PAGE = PLANS / "story-events.html"
KINDS = dict(M="主线", H="同居", P="个人", D="组织", W="职场", B="交易", E="结局")
TARGET = dict(主线=30, 同居=35, 个人=84, 组织=20, 职场=25, 交易=30, 结局=16)
display_names = json.loads((PLANS.parents[1] / 'scripts/display-names.json').read_text(encoding='utf-8'))
CAST = ['ChatGPT', 'Claude', 'Gemini', 'DeepSeek', 'Grok', 'Qwen', 'Doubao']
NAMES = {name: display_names[name.lower()]['displayName']['web']
         for name in [*CAST, 'Dario', 'Liang', 'Musk', 'Alec', 'Huang']}
NAMES['Others'] = '同事与街坊'
BOOK = dict(Q="五等分 · 电视动画", F="五等分 · 后期", G="五等分 · 官方游戏",
            R="蔷薇少女 · 早期两季", N="新蔷薇少女 · 2013", A="新增取材与改编")
SCENES = ["家","工位","街口","四号桌","独处","天台"]
REFERENCE = re.compile(r'\[([^\]]+)\]\(([^)]+)\)')
RECORD = re.compile(r'^### ([A-Z]\d\d) · (.+)\n\n- \*\*(原作|取材)\*\*　(.+)\n'
                    r'- \*\*可借\*\*　(.+)\n- \*\*分支\*\*　(.+)', re.M)


def rows(name):
    with (SOURCE/name).open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f, delimiter="\t"))


def inventory():
    old = {r['id']: r for r in rows('original.tsv')}
    cues = {r['id']: r for r in rows('staging.tsv')}
    assert len(old) == len(rows('original.tsv')) == 80
    assert len(cues) == len(rows('staging.tsv')) == 240
    cards = {}
    for path in sorted(SOURCE.glob('*.md')):
        md = path.read_text(encoding='utf-8')
        results = RECORD.findall(md)
        assert len(results) == len(re.findall('^### ',md,re.M)), path
        for key, title, label, ref, story, choices in results:
            assert key not in cards and key in cues and f'<a id="{key}"></a>' in md, key
            assert len(story)>20 and len(choices)>18 and REFERENCE.search(ref), key
            assert (key in old) == (label=='原作'), key
            i = int(key[1:])
            group, owner = (old[key]['group'],old[key]['owner']) if key in old else (
                KINDS[key[0]], CAST[(i-1)//7] if key[0]=='P' else '')
            src = ('G' if key in ('F19','F20') else key[0]) if key in old else 'A'
            names = [k for k,v in NAMES.items() if v in (story+choices) or k==owner]
            if key=='M13': names=[]  # The breakfast is a memory, not a live call.
            if key[0]=='D':
                names.append((['Dario']*4+['Liang']*3+['Musk']*3+['Alec']*3+['Huang'])[i-1])
            if key[0]=='B' or key in ['P11','R07','N12','E04','E05','E06']:
                names.append('Claude')
            if key in ('N01','M04','E09','F18','H23','N05'):
                names.extend(CAST)
            if key[0]=='W' and (i<=8 or 13<=i<=16) or re.search('老周|小林|老李|阿强|同事',story):
                names.append('Others')
            scene,cue=cues[key]['scene'],cues[key]['cue']
            assert scene in SCENES and 0<len(cue)<=26, (key,cue)
            cards[key]=dict(id=key,title=title,source=src,group=group,owner=owner,
                            people=list(dict.fromkeys(names)),story=story,choices=choices,
                            scene=scene,cue=cue,label=label,ref=ref,path=path.name)
    assert Counter(c['group'] for c in cards.values())==TARGET
    assert Counter(c['owner'] for c in cards.values() if c['group']=='个人')==dict.fromkeys(CAST,12)
    assert len(set(x['title'] for x in cards.values()))==240
    return cards


def check_staging(cards):
    text=(PLANS/'14-scene-coverage.md').read_text(encoding='utf-8')
    rows=re.findall(r'^\| \[([^\]]+)\]\([^)]+\) \| (\d+) \|', text, re.M)
    expected=Counter(card['scene'] for card in cards.values())
    assert len(rows)==len(SCENES) and {k:int(n) for k,n in rows}==expected, expected


# Editorial guard, in addition to checking the people attached to each source card.
# A dated, read-only artifact may name its original author. It cannot talk back.
ABSENT = set(CAST) - {'Claude'}
# Model IDs remain valid filters. They cannot stand in for absent speakers.
ALIASES = {NAMES[s] for s in ABSENT} | ABSENT | {'白龙', '小鲸鱼', '豆包', '豆姐', '格姐', '千问小姐'}
for slug in ABSENT:
    entry = display_names[slug.lower()]
    ALIASES.update(entry['displayName'].values())
    ALIASES.update(entry['aliases'])
PERSON = re.compile('|'.join(map(re.escape, sorted(ALIASES))), re.I)
GROUP = re.compile(r'六人|六位|六个(?:同伴|姑娘|姐妹|人)|她们')
CONTACT = re.compile(r'实时|现场|来电|打来电话|打电话|接通|连麦|现身|传话|捎话|捎来|带话|带来口信|转告|代传|转述|转达|转交|带来消息|托.{0,8}告诉|递来|发来|寄来|回信|回应|回复|敲门|通话|打招呼')
PAST = re.compile(r'(?:第\s*(?:0?[1-9]|1\d|20)\s*天|第\s*743\s*条|雨夜|成交前)')
READ_ONLY = re.compile(r'只读|回放|旧录音|旧纸条|旧照片|旧记录|录音回放|重放')
NEGATION = re.compile(r'(?:不能|无法|没有|没法|不会|不再|不得|禁止|不许|不替|拒绝|别让|不让|不准|不讨|未曾|不可能|断开|不代|严禁|拒不|没能|不肯|不帮|断绝|不)[^，。；]{0,12}$')


def check_isolation(text):
    for sentence in re.split(r'[。！？；\n]', text):
        if not (PERSON.search(sentence) or GROUP.search(sentence) or re.search(r'代传|传话|捎话|带话|转告|转达|转交口信|转述',sentence)):
            continue
        for action in CONTACT.finditer(sentence):
            if not NEGATION.search(sentence[:action.start()]):
                raise AssertionError(('成交后疑似新互动', sentence))
        if PERSON.search(sentence):
            assert PAST.search(sentence) and READ_ONLY.search(sentence), ('仅可标明来源的旧记录', sentence)


# Contract for the six scenes of the exclusive sample, including the signature.
SPECIAL = {
    'C1': (21, '假落款', 'B01 P11 B02'),
    'C2': (22, '只读答谢词', 'B03'),
    'C3': (24, '纸稿', 'W10 B08'),
    'C4': (25, '观测表', 'M11 M12'),
    'C5': (29, '空申请页', 'B11'),
    'C6': (30, '第 743 条只读回放', 'E05 M18 E06'),
}


def read_scenes(text):
    """Each ledger row is one scene. A route may use several event cards in that row."""
    scenes = [[] for _ in range(3)]
    split = False
    for line in text.splitlines():
        if not re.match(r'^\| (?:\d\d|C\d) \|', line):
            continue
        num, tag, mins, story, a, b, c = (x.strip() for x in line.strip('|').split('|'))
        day, slot = tag.split()
        day, mins = int(day), int(mins)
        slot = {'早':'早上', '日':'白天', '路':'路上', '夜':'夜晚'}[slot]
        assert story and 1 <= day <= 30 and mins > 0
        cut = num.startswith('C')
        if cut:
            assert split and num in SPECIAL and b==NAMES['Claude'] and slot=='夜晚',num
            assert SPECIAL[num]==(day,c,a), (num,day,c,a)
            check_isolation(story)
        elif c=='转线':
            assert not split and (day,slot)==(21,'夜晚')
            split=True
        for i, keys in enumerate(('', '', a) if cut else (a,b,c)):
            if not cut and i==2 and split:
                assert keys in ('转线','—')
                continue
            if cut and i!=2:
                continue
            ids=(a if keys=='同' else keys).split()
            assert ids and all(re.fullmatch('[A-Z][0-9]{2}',k) for k in ids),keys
            scenes[i].append(dict(num=num,day=day,slot=slot,mins=mins,keys=ids,focus=story.startswith('★')))
    assert [s['num'] for s in scenes[2] if s['num'].startswith('C')]==list(SPECIAL)
    return scenes


def calendars(cards, text=None):
    source=(PLANS/'12-route-rehearsal.md').read_text() if text is None else text
    samples=read_scenes(source)
    common = next(j for j,s in enumerate(samples[2]) if s['num']=='C1')
    routes=[]
    for i,scenes in enumerate(samples):
        r={}
        routes.append(r)
        previous=(0,0)
        for j,s in enumerate(scenes,1):
            d=s['day']
            at=d,['早上','白天','路上','夜晚'].index(s['slot'])
            assert previous<=at,(i,s)
            previous=at
            assert s['num']==(f'C{j-common}' if i==2 and j>common else f'{j:02}'),s
            for k in s['keys']:
                assert k in cards and k not in r,(i,k)
                r[k]=[d,'五六日一二三四'[(d-1)%7],s['slot'],s['num'],s['mins']]
        assert sum(any(k.startswith('W') for k in s['keys']) for s in scenes)<=3
        ids=list(r)
        for seq in ('N01 M03 M04 R12 M05 M06 N03 R09 D01 D02 D03 D04 D14 N05',
                    'F07 N13 M09 N05','F09 D11 D12','Q14 Q15','Q18 D07'):
            assert all(k in r for k in seq.split()),(i,seq)
            order=[ids.index(k) for k in seq.split()]
            assert order==sorted(order),(i,seq)
        assert set(ids)&{'M01','M02','R01'}==[{'M01'},{'M02'},{'R01'}][i]
        assert r['N03'][:3]==[3,'日','夜晚'] and r['R09'][:3]==[4,'一','早上']
        assert r['N05'][0]==7 and r['M18'][0]==30
        for pre,post in [('N06','N11'),('Q06','Q07'),('D08','H16'),('D12','D13'),
                         ('Q18','Q19'),('B12','B13'),('B15','B16'),('B16','B17'),
                         ('M11','M12'),('M12','M18'),('M18','E06'),('M18','E07'),('M18','E08')]:
            if post in r: assert pre in r and ids.index(pre)<ids.index(post),(i,pre,post)
        if i<2:
            assert 45<=len(scenes)<=55
            ending=('E07','E08')[i]
            assert scenes[-1]['keys']==['M18',ending] and not set(ids)&{'P11','E04','E05','E06'}
            assert set(ids)&{'E07','E08'}=={ending}
            assert r['E02'][0]==r['E01'][0]==30
            assert r['Q14'][0]==16 and r['Q15'][0]==17
            assert r['H12'][0]==9 and r['H01'][0]==12
            acts=[[s for s in scenes if lo<=s['day']<=hi] for lo,hi in ((1,7),(8,14),(15,23),(24,30))]
            assert [sum(s['mins'] for s in act) for act in acts]==[60,50,75,55]
            assert sum(s['focus'] for s in acts[2])>=len(acts[2])*0.65
            assert all(not s['focus'] or 15<=s['day']<=23 for s in scenes)
            assert {s['day'] for s in scenes}==set(range(1,31))
            assert ids.index('R19')<ids.index('M16') and not set(ids)&{f'B{n:02}' for n in range(1,12)}
            assert r['M11'][0]<=25 and r['M12'][0]<30
            assert r['H23'][0]==28 and r['F12'][0]==27
            assert r['M18'][0]==30 and ids.index('E01')<ids.index('M18')
        else:
            last=[s for s in scenes if s['num'].startswith('C')]
            assert sum(s['mins'] for s in last)==35
            assert r['B01'][:3]==[21,'四','夜晚'] and last[0]['keys'][0]=='B01'
            for k in ids[ids.index('B01'):]:
                assert not (set(cards[k]['people']) & (set(CAST)-{'Claude'})),k
    wait,sale,exclusive=routes
    for sample, permitted in [(wait,range(18,24)),(sale,range(12,18)),(exclusive,range(1,12))]:
        assert {k for k in sample if k.startswith('B')} <= {f'B{k:02}' for k in permitted}
    assert wait['B23'][0]==22 and wait['M16'][0]==21 and wait['P28'][0]>22 and 'E07' in wait
    assert sale['M16'][0]==22 and sale['P13'][0]==23 and 'E08' in sale
    assert {'B12','B13','B14','B15','B16','B17'}<=sale.keys()
    assert [sale[k][0] for k in 'B12 B13 B14 B15 B16 B17'.split()]==[8,10,11,22,29,29]
    assert sale['P12'][0]==29 and sale['P13'][0]<sale['P12'][0]
    assert 'P14' not in wait and 'P28' not in sale
    assert not (set(exclusive) & set('M16 R19 E07 E08 E10 P07 P14 P21 P28 P35 P42 P49'.split()))
    return routes


def local_sources():
    project = PLANS.parents[1]
    return [project/'README.md', project/'agents.md', project/'agents/README.md',
            *sorted((project/'docs').rglob('*.md'))]


def check_links(cards):
    anchors = {}
    count = 0
    for p in local_sources():
        for url in re.findall(r'\]\(([^ )\n]+)\)',p.read_text(encoding='utf-8')):
            u=urlsplit(url)
            if u.scheme:
                continue
            dest=(p.parent/unquote(u.path)).resolve() if u.path else p
            assert dest.exists() or dest in (PAGE, PLANS/'month-outline.html'), (p,url)
            count+=1
            if not u.fragment:
                continue
            fragment=unquote(u.fragment)
            if dest==PAGE:
                assert fragment in cards,(p,url)
            if dest.suffix=='.md':
                if dest not in anchors:
                    source=dest.read_text(encoding='utf-8')
                    labels=set(re.findall(r'(?:id|name)="([^"]+)"',source))
                    labels.update(re.sub(r'[^\w -]','',t.lower()).replace(' ','-')
                                  for t in re.findall(r'^#+ (.*)',source,re.M))
                    anchors[dest] = labels, len(source.splitlines())
                labels, line_count = anchors[dest]
                if fragment not in labels:
                    line = re.fullmatch(r'L([1-9][0-9]*)', fragment)
                    assert line and int(line[1]) <= line_count, (p, url)
                if dest.parent==SOURCE and fragment in cards:
                    assert cards[fragment]['path']==dest.name,(p,url)
    return count


def route_counts(paths):
    for label,route in zip(('暂缓','卖房','独占'),paths):
        scenes={pos[3]:pos[4] for pos in route.values()}
        print(f'{label} · {len(scenes)} 场 / {sum(scenes.values())} 分钟预算 / {len(route)} 个编号')
        if label=='独占':
            special=[cost for k,cost in scenes.items() if k.startswith('C')]
            print(f'  成交起 {len(special)} 场 / {sum(special)} 分钟')
    print('候选卡实际覆盖',len(set.union(*map(set,paths))),'条')


def render(cards,routes):
    def convert(m):
        text,url=m.groups()
        if url.startswith('https://'):
            return f'<a href="{url}" target="_blank" rel="noopener noreferrer">{text} ↗</a>'
        if re.search(r'#[A-Z]\d\d$',url):
            return f'<a href="#{url[-3:]}">{text}</a>'
        return f'<a href="{url.removeprefix("../")}" target="_blank" rel="noopener">{text}</a>'
    def options(values):
        return ''.join(f'<option value="{k}">{label}</option>' for k,label in values.items())
    for key,c in cards.items():
        c['ref']=REFERENCE.sub(convert,html.escape(c['ref']))
        c['refs']=[x for x in re.findall(r'href="#([A-Z]\d\d)"',c['ref'])]
        c['books']=list(dict.fromkeys([c['source']]+[cards[k]['source'] for k in c['refs']]))
        if 'manga-games.com/gotobunnohanayome' in c['ref']:c['books'].append('F')
        if 'workId=23636' in c['ref']:c['books'].append('O')
        if 'rozen-maiden/part1' in c['ref']:c['books'].append('R')
    data=json.dumps(dict(cards=cards,routes=routes,names=NAMES,groups=list(TARGET)),ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
    variables=dict(DATA=data, KINDS=options({k:k for k in TARGET}),
                   WHO=options({k:v if k not in CAST else f'{v} · {k}' for k,v in NAMES.items()}),
                   SCENES=options({k:k for k in SCENES}),
                   BOOKS=options(dict(BOOK,O='蔷薇少女 · 序曲')))
    page=(HERE/'template.html').read_text(encoding='utf-8')
    for k,v in variables.items(): page=page.replace('%%'+k+'%%',v)
    return page


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--check',action='store_true')
    args=parser.parse_args()
    data=inventory()
    check_staging(data)
    paths=calendars(data)
    links=check_links(data)
    output=render(data,paths)
    if args.check:
        assert PAGE.read_text(encoding='utf-8')==output,'Rebuild docs/plans/story-events.html'
    else:PAGE.write_text(output,encoding='utf-8')
    print(f'{len(data)} 张候选卡，检查 {links} 处本地引用')
    route_counts(paths)
    print('Scene counts',Counter(card['scene']for card in data.values()))
