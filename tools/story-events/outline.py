"""Compile the four-act discussion calendar. Does not modify game scripts."""
import argparse
import base64
import json
from pathlib import Path
import re

from build import PLANS, CAST, NAMES, inventory, ABSENT, check_isolation, SPECIAL

root = PLANS.parents[1]
out = PLANS / 'month-outline.html'
main = (PLANS / '15-month-outline.md').read_text(encoding='utf-8')
alternate = (PLANS / 'month-review/exclusive.md').read_text(encoding='utf-8')
personal = (PLANS / 'month-review/romance.md').read_text(encoding='utf-8')
bank = inventory()
code = re.compile(r'(?<![A-Za-z])[A-Z]\d\d(?!\d)')
mentioned = set()

PERIODS = ('早上', '白天', '路上', '夜晚', '分支')
PRIVATE = (10, 15, 19, *range(21, 31))
BROADCAST = (2, 9, 14)
TOGETHER = {16:'白天', 17:'夜晚', 18:'夜晚', 19:'路上', 20:'夜晚'}
ACTS = (1, 8, 15, 24)
WINDOWS = dict(Grok=21, Doubao=21, ChatGPT=22, Gemini=22, DeepSeek=22, Claude=23, Qwen=23)
CUTS = {1:'夜晚', 3:'夜晚', 7:'夜晚', 9:'路上', 12:'夜晚', 14:'寄信路上',
        16:'路上', 18:'路上', 23:'夜晚', 25:'路上'}
LETTER = (14, 20, 27)


def track(s):
    for key in code.findall(s):
        assert key in bank, key
        mentioned.add(key)


def cutaways(n, pieces):
    # The shot list belongs to the preceding period, never to a fifth time slot.
    labels = [k for k, _ in pieces]
    variants = [('过场·'+NAMES[s], NAMES[s]) for s in CAST] if n == 18 else [
        ('寄信过场' if n == 14 else '过场', 'all')]
    start = labels.index(CUTS[n]) + 1
    back = '寄信回场' if n == 14 else '回场'
    assert labels[start:start+len(variants)+1] == [k for k,_ in variants]+[back], (n, labels)
    clips = {}
    for (_, value), (_, key) in zip(pieces[start:], variants):
        cells = [t.strip() for t in value.split('｜')]
        count = 7 if n == 1 else 3
        assert len(cells) == 3+count and all(cells), (n, key, f'过场需要标题、地点、人物及 {count} 镜')
        title, place, who, *shots = cells
        assert key == 'all' or key == who, (n, key, who)
        assert not code.search(value), (n, '取材编号留在主场')
        locations, actors = [], []
        if n == 1:
            for i, shot in enumerate(shots):
                match = re.fullmatch(r'【([^／】]+)／([^】]+)】(.+)', shot)
                assert match, (n, i+1, '首夜每镜标明人物和地点')
                actors.append(match[1])
                locations.append(match[2])
                shots[i] = match[3]
            assert set(actors) == {NAMES[s] for s in CAST}, '首夜七人各一镜'
        clips[key] = dict(title=title, place=place, who=who, shots=shots, locations=locations, actors=actors)
    del pieces[start:start+len(variants)]
    return clips


def days(text, start):
    data = {}
    for section in re.split(r'^## ', text, flags=re.M)[1:]:
        m = re.match(r'第 (\d+) 天 · (.) · (.+)', section)
        if not m:
            continue
        n, w, name = m.groups()
        n = int(n)
        assert n == start + len(data) and w == '五六日一二三四'[(n-1)%7], (start, n, w)
        pieces = re.findall(r'^\*\*(.+?)\*\* (.+)$', section, re.M)
        keys = [k for k, _ in pieces]
        assert len(pieces) == len(section.strip().split('\n\n'))-1 == len(set(keys)), n
        clips = cutaways(n, pieces) if start == 1 and n in CUTS else {}
        keys = [k for k, _ in pieces]
        assert [k for k in keys if k in PERIODS] == list(PERIODS), n
        allowed = set(PERIODS)
        if start == 1:
            if n in CUTS:
                allowed.add('寄信回场' if n == 14 else '回场')
            if n == 12:
                allowed.update(('留价回场','卖房回场'))
            if n == 18:
                assert '群聊路上' in keys, n
                allowed.add('群聊路上')
            if n in LETTER:
                assert '寄信路上' in keys, n
                allowed.add('寄信路上')
            if n == 1:
                allowed.add('睡前')
            if n >= 8:
                allowed.update('卖房'+slot for slot in PERIODS)
            if 8<=n<21:
                allowed.update('留价'+slot for slot in PERIODS)
            if n == 21:
                allowed.update(('独占夜晚', '独占分支'))
                assert {'独占夜晚', '独占分支'} <= set(keys)
            for key, dates in [('两人', PRIVATE), ('群发', BROADCAST), ('同行', TOGETHER)]:
                assert (key in keys) == (n in dates), (n, key)
                allowed.add(key)
            if n in TOGETHER:
                assert keys.index(TOGETHER[n]) < keys.index('同行') < keys.index('分支')
            if n in BROADCAST:
                assert keys.index('群发') > keys.index('夜晚'), n
        assert not set(keys)-allowed, (n, set(keys)-allowed)
        data[n] = dict(w=w, title=name, sections=dict(pieces), clips=clips)
        track(section)
    assert list(data) == list(range(start,31)), start
    return data


def together():
    text=(PLANS/'13-romance-paths.md').read_text(encoding='utf-8')
    table=text.split('| 重点对象 |',1)[1].split('\n\n',1)[0].splitlines()
    assert [int(n) for n in re.findall(r'第 (\d+)',table[0])] == list(TOGETHER)
    result={}
    for line in table[2:]:
        name,*actions=[cell.strip() for cell in line.strip('|').split('|')]
        assert name not in result and len(actions)==len(TOGETHER) and all(actions)
        result[name]=dict(zip(TOGETHER,actions))
    assert list(result)==[NAMES[k] for k in CAST]
    return result


def portrait(entry):
    img = (root/entry['webp']).read_bytes()
    x, y = entry['eyes']
    return dict(x=x, y=y, portrait=base64.b64encode(img).decode('ascii'))


def arcs():
    # Portraits belong to the romance selector only. Cutaways are text storyboards.
    art = {e['key']:e for e in json.loads((root/'studio/cast/catalog.json').read_text())['entries']}
    data = {}
    sections = personal.split('\n## ')
    assert len(sections) == len(CAST)+1
    windows = {}
    for line in sections[0].splitlines():
        if line.startswith('| 第 '):
            tag, name, reason, later = [v.strip() for v in line.strip('|').split('|')]
            assert name not in windows and reason and later
            windows[name] = dict(confirm=int(tag.split()[1]), reason=reason, later=later)
    assert set(windows) == {NAMES[s] for s in CAST}
    for section, slug in zip(sections[1:], CAST):
        name, title = section.splitlines()[0].split(' · ',1)
        assert name == NAMES[slug] and windows[name]['confirm'] == WINDOWS[slug], name
        rows = {}
        for row in section.splitlines():
            if not row.startswith(('| 首周','| D')):
                continue
            tag, keys, story, branch = [v.strip() for v in row.strip('|').split('|')]
            n = int(re.search(r'第 (\d+) 天',story)[1] if tag=='首周' else tag[1:3])
            assert n not in rows and story and branch and code.search(keys), (name,tag)
            branch, _, friend = branch.partition('未交往则')
            if n >= 24:
                assert friend, (name,tag)
            track(keys+story+branch+friend)
            rows[n] = dict(tag=tag,keys=keys,story=story,branch=branch,friend=friend)
        assert 1 <= min(rows) <= 7 and tuple(rows)[1:] == PRIVATE, name
        assert [n for n,x in rows.items() if '· 确认' in x['keys']] == [WINDOWS[slug]], name
        data[name] = dict(**windows[name],title=title,rows=rows,**portrait(art[slug.lower()+'_base']))
    return data


def paragraphs(header):
    s = main.split('## '+header+'\n')[1].split('\n## ')[0]
    track(s)
    return [re.sub(r'^(?:- |\d+\. )','',p) for p in s.splitlines() if p]


def check_routes(base, other, cast):
    assert [n for n,d in base.items() if 'N03' in str(d)] == [3]
    assert 'N03' in base[3]['sections']['夜晚'] and 'R09' in base[4]['sections']['早上']
    assert all(word not in str(base[n]) for n in (1,2) for word in ('封号','复核','D01','R09'))
    assert 'D04' in base[6]['sections']['夜晚'] and '沙盒' in base[6]['sections']['夜晚']
    assert 'B01' in str([base[21]['sections'][k] for k in ('独占夜晚','独占分支')])
    for n, key in [(8,'B12'), (22,'B15'), (29,'B16'), (29,'B17')]:
        assert any(key in value for slot,value in base[n]['sections'].items()
                   if slot.startswith('卖房')), (n,key)
    for n,d in base.items():
        for label, content in d['sections'].items():
            cards=set(code.findall(content))
            if label.startswith('卖房'):
                assert not cards & {f'B{j:02}' for j in (*range(1,12),*range(18,24))},(n,label)
            elif not label.startswith('独占'):
                assert not cards & {f'B{j:02}' for j in range(1,18)},(n,label)
    for n in PRIVATE:
        slots = list(base[n]['sections'])
        for person,a in cast.items():
            tag = a['rows'][n]['tag'][-1]
            when = {'早':'早上','日':'白天','路':'路上','夜':'夜晚'}[tag]
            assert slots.index('两人') > slots.index(when), (n,person)
        if n in (21,22):
            assert slots.index('两人') > slots.index('分支'), n
    c1 = re.search(r'^\*\*第 21 晚 · C1 · .+$', alternate, re.M)
    assert c1, '独占线缺少成交当夜'
    for block in (c1[0], base[21]['sections']['独占夜晚'], base[21]['sections']['独占分支']):
        check_isolation(block)
        track(block)
        for k in code.findall(block):
            assert not ABSENT.intersection(bank[k]['people']), (21,k)
    # C1 is the transaction in the main calendar. Interlude dates are still navigable.
    scenes = {}
    for n,info in other.items():
        tag = info['title'].split(' · ',1)[0]
        if tag != '过渡':
            scenes[n] = tag
    assert scenes == {d:k for k,(d,_,_) in SPECIAL.items() if d>21}, scenes
    for date, info in other.items():
        check_isolation(info['title'])
        for block in info['sections'].values():
            check_isolation(block)
            for k in code.findall(block):
                assert not ABSENT.intersection(bank[k]['people']), (date,k)
    for tag,(date,_,keys) in SPECIAL.items():
        record = (c1[0] if tag=='C1' else ' '.join(other[date]['sections'].values()))
        assert set(keys.split()) <= set(code.findall(record)), (tag,keys)
    assert '回音室' in str(other[30]), '缺少独占线末端分支'
    return [21, *scenes]


def assemble():
    mentioned.clear()
    base, other, cast = days(main,1), days(alternate,22), arcs()
    scene_days = check_routes(base, other, cast)
    preface, body = main.split('## 四幕故事\n',1)
    intro = preface.strip().split('\n\n')[2:]
    acts = [line.strip('|').strip().split(' | ') for line in body.split('\n## ')[0].splitlines()
            if re.match(r'^\| \d',line)]
    assert len(intro) >= 2
    assert len(acts) == len(ACTS) and all(len(a) == 3 for a in acts), acts
    assert tuple(int(re.match(r'\d+',a[0])[0]) for a in acts) == ACTS, acts
    data = dict(base=base, other=other, cast=cast, together=together(), periods=TOGETHER, intro=intro, acts=acts, starts=ACTS, broadcast=BROADCAST, sceneDays=scene_days,
                names={s:NAMES[s] for s in CAST}, endings=paragraphs('峰值过后的最后一顿饭'), questions=paragraphs('这轮调整'),
                guide=paragraphs('怎么读这一个月'))
    data['events'] = {k:{col:bank[k][col] for col in ('title','story','choices','scene','cue')} for k in sorted(mentioned)}
    js = json.dumps(data, ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
    print(f'30 x 4 main, {len(acts)} acts, {len(other)} x 4 after B01, {sum(len(a["rows"]) for a in cast.values())} romance slots, {len(CUTS)} cutaways ({sum(len(d["clips"]) for d in base.values())} versions), {len(mentioned)} candidate IDs.')
    return Path(__file__).with_name('outline.html').read_text(encoding='utf-8').replace('%%DATA%%',js)


if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--check',action='store_true')
    args=ap.parse_args()
    content=assemble()
    if args.check:
        assert out.read_text(encoding='utf-8')==content,'Rebuild with python3 -B tools/story-events/outline.py'
    else:
        out.write_text(content,encoding='utf-8')
