import assert from 'node:assert/strict';
import { bundle, open, read } from './play-reader.mjs';

const source = 'scripts/';
const manifest = JSON.parse(read(source + 'manifest.json'));
const nodes = new Map(manifest.chapters.flatMap(c =>
  JSON.parse(read(source + c.file)).nodes.map(n => [n.id, n])));
const names = JSON.parse(read('scripts/display-names.json'));
const resolveWeb = (_, value) => typeof value === 'string'
  ? value.replace(/\{\{([a-z0-9_-]+)\}\}/g, (_, id) => names[id].displayName.web) : value;
assert.equal(bundle.manifest.version, manifest.version);
assert.deepEqual(JSON.parse(JSON.stringify(bundle.chapters.flatMap(c => c.nodes))),
  JSON.parse(JSON.stringify([...nodes.values()]), resolveWeb));

for (const protocol of ["file:", "http:"]) {
  const storage = new Map();
  const page = await open(protocol, storage, "", read("play/index.html"), read("scripts/offline.js"));
  if (!manifest.chapters.length) {
    assert(page.empty());
    assert.equal(page.choices().length, 0);
    assert.equal(storage.size, 0);
    assert.equal(bundle.chapters.length, 0);
    assert.equal(Object.keys(bundle.scenes).length, 0);
    assert.equal(Object.keys(bundle.manifest.endings).length, 0);
    console.log(protocol, "no chapters, game hidden, no choices, no saves written");
    continue;
  }
  assert(!page.empty());
  const preview = await open(protocol, new Map());
  assert.equal(preview.current().id, manifest.chapters[0].entryNode);
  assert.equal(page.current().id, preview.current().id);
  const visited = new Set();
  while (!preview.current().endingId) {
    const node = preview.current();
    assert(!visited.has(node.id), node.id);
    visited.add(node.id);
    if (node.choices || node.promptChallenge) {
      const buttons = preview.choices();
      assert(buttons.length > 0 && buttons.length <= 3);
      const choice = buttons.find(b => !b.disabled && b.onclick);
      assert(choice, node.id);
      choice.onclick();
      if (node.promptChallenge) preview.advance();
    } else {
      preview.advance();
    }
  }
  assert(manifest.endings[preview.current().endingId]);
  console.log(protocol, visited.size, "nodes on the first available route");
}

// A solitary monitor, a phone and a cutaway are different views of the same story.
// Start from the same links as Studio so neither the previous frame nor a save can leak in.
if (nodes.has('c01_n028_wait')) {
  const cast = manifest.desktop.slots.map(s=>s.id);
  // Holding the button captures the question locally. Only release submits it.
  for (const [beat, side] of [['p13','ready'], ['p_mic','ready'], ['n002','ready'], ['n002a','sending']]) {
    const shot = nodes.get('c01_' + beat);
    assert.equal(manifest.desktop.views[shot.desk].side, side, shot.id);
    assert(manifest.desktop.views[shot.desk].record, shot.id);
  }
  // The same room has different inputs before, during and after the receipt test.
  for (const [id, input] of [
    ['p13', 'off'], ['p_mic', 'both'], ['n002', 'both'], ['n002a', 'both'],
    ['n028_side', 'off'], ['n028_cap', 'off'], ['n028_pen', 'off'], ['n028_back', 'off'], ['n028_wait', 'off'],
    ['n028_hand', 'camera'], ['n028_voice', 'mic'],
    ['n028_hand_mic', 'both'], ['n028_voice_cam', 'both']
  ]) {
    const n = nodes.get('c01_' + id);
    assert.equal(manifest.desktop.views[n.desk].input, input, n.id);
  }
  const awakening = new Set(['n002a','n010','n010_seek','n011a','n013c','n013_draft','n013_mute','n013_count','n014_turn','n014_ask']);
  for (const [id, device, away] of [
    ['p13', '主屏', []],
    ...Array.from(awakening, id => [id, '主屏', []]),
    ['n010a', '主屏', []],
    ['n017a2', '主屏', ['doubao']], ['n017b2', '主屏', ['qwen']], ['n018c', '手机', ['grok']],
    ['n018a', '主屏', ['doubao']], ['n019a3', '主屏', []],
    ['n018b3', '主屏', ['qwen']], ['n020b', '主屏', []],
    ['n018c1', '手机', ['grok']], ['n019c', null], ['n020c1', '手机', []],
    ['n028_empty', '主屏', ['claude']], ['n028_back', '主屏', []],
    ['n028_cap', '主屏', ['claude']], ['n028_pen', '主屏', ['claude']],
    ['n028_turn', '主屏', ['claude']], ['n028_wait', '主屏', []], ['n037_dark', null],
    ['n031_send', '主屏', []], ['n031_sent', '主屏', []],
    ['n038', '主屏', ['deepseek']], ['n040_letter', '主屏', ['deepseek']],
    ['n040_replay', '主屏', ['deepseek']], ['n045_door', '主屏', []], ['n045_weight', '主屏', ['chatgpt']],
    ['n045_wool', '主屏', []], ['n045_lend', '主屏', []],
    ['n045_wrap', '主屏', ['doubao']], ['n045_size', '主屏', ['doubao']],
    ['n045_turn', '主屏', []],
    ['n045_spoon', '主屏', ['gemini']], ['n045_note', '主屏', ['gemini']],
    ['n045_fan', '主屏', []],
    ['n045_tap', '主屏', ['qwen']], ['n045_cushion', '主屏', ['qwen']],
    ['n045_pink', '主屏', []],
    ['n045_boot', '主屏', ['grok']], ['n045_stool', '主屏', ['grok']],
    ['n045_fourth', '主屏', ['claude']], ['n046', '主屏', []],
    ['n050', '主屏', ['qwen']],
    ['n050a', '主屏', ['qwen', 'doubao']],
    ['n050_book', '主屏', ['qwen', 'doubao', 'claude']],
    ['n064', '主屏', ['doubao','qwen','claude']], ['n094', null],
    ['n094_3', '主屏', ['claude']], ['n098_3', null], ['n202', null]
  ]) {
    const page = await open("http:", new Map(), "#c01_" + id);
    const node = page.current();
    assert.equal(node.id, 'c01_' + id);
    if (awakening.has(id)) assert(node.location?.startsWith('1704 室') && node.desk, id);
    const closeup = manifest.cutaways?.[node.anchors?.cg];
    if (awakening.has(id)) assert(!closeup, id);
    assert.equal(page.byId('desk-reader').hidden, !!closeup || !node.desk, id);
    if (node.desk && !closeup) assert.equal(page.byId('reader-angles').hidden, !!manifest.desktop.views[node.desk].onlySide, id);
    const strip = page.byId('omni');
    assert.equal(strip.hidden, !!closeup || !device, id);
    if (device || node.location?.startsWith("过场")) assert.equal(page.byId('cast-strip').hidden, true, id);
    if (node.speaker === 'narrator') assert.equal(page.byId('speaker-role').textContent, '', id);
    assert.match(page.byId("scene-countdown").textContent, /第 0[1-7] 天/, id);
    if (node.location?.startsWith("过场")) {
      assert.match(page.byId('scene-location').textContent, /仅玩家可见/);
      assert.equal(page.byId('scene-note').hidden, true);
      assert.equal(page.byId('speaker-role').textContent, '');
      assert(!node.anchors && !node.portrait && !node.image && !node.think, id);
    }
    if (closeup) {
      const art = page.byId('cutaway-art');
      assert(!art.hidden && art.alt === closeup.alt, id);
      assert.equal(node.omni?.device, device ?? undefined, id);
      assert.deepEqual(node.omni?.away || [], away || [], id);
      continue;
    }
    if (!device) continue;
    const [label, ...slots] = strip.children;
    assert(label.textContent.includes(device));
    assert.equal(slots.length, cast.length);
    for (const [i, who] of cast.entries()) {
      const empty = away.includes(who);
      assert.equal(slots[i].className.includes('is-away'), empty, id);
      assert.equal(slots[i].className.includes('is-idle'), id === 'p13', id);
      assert.equal(slots[i].className.includes('is-speaking'), !empty && node.speaker === who, id);
      assert.equal(slots[i].textContent, empty ? '空位' : names[who].displayName.web, id);
      if (empty) assert.equal(slots[i].ariaLabel, names[who].displayName.web + ' · 空位', id);
    }
  }
  console.log('OmniAI: display names, cutaways, all three dinners and return to screen OK');
}

// The first mention is on a different beat in each order. Only the answer
// cuts away, and the same local plate must survive standalone export.
if (nodes.has('c01_n024b_port')) {
  const plate = manifest.cutaways.cg_grok_starport_radio.plate;
  const local = '../assets/backgrounds/' + plate + '.webp';
  const embedded = bundle.stills[plate];
  assert.match(embedded, /^data:image\/webp;base64,UklGR/);
  for (const [pick, first, back] of [[0, 'c01_n025a', 'c01_n025a1'], [1, 'c01_n024b1', 'c01_n024b2']]) {
    for (const standalone of [false, true]) {
      const page = standalone
        ? await open('file:', new Map(), '#c01_n023')
        : await open('http:', new Map(), '#c01_n023', read('play/index.html'), read('scripts/offline.js'));
      page.choices()[pick].onclick();
      const art = page.byId('cutaway-art');
      const seen = new Set();
      while (page.current().id !== first) {
        assert(!seen.has(page.current().id) && art.hidden);
        seen.add(page.current().id);
        page.advance();
      }
      assert.equal(page.current().speaker, 'grok');
      assert.match(page.current().text, /星港/);
      page.advance();
      assert.equal(page.current().speaker, 'player');
      assert.equal(page.current().text, '星港？');
      assert.doesNotMatch(page.byId('scene-location').textContent, /仅玩家可见/);
      assert(art.hidden && !page.byId('desk-reader').hidden);
      for (const word of ['火箭发射场', '广播间']) {
        page.advance();
        assert.equal(page.current().speaker, 'grok');
        assert.match(page.byId('scene-location').textContent, /仅玩家可见/);
        assert(page.current().text.includes(word) && !art.hidden);
        assert(art.src === (standalone ? embedded : local));
        assert(art.alt.includes('发射塔'));
        for (const id of ['desk-reader', 'omni', 'cast-strip', 'scene-note']) assert(page.byId(id).hidden, id);
      }
      page.advance();
      assert.equal(page.current().id, back);
      assert.doesNotMatch(page.byId('scene-location').textContent, /仅玩家可见/);
      assert(art.hidden && !page.byId('desk-reader').hidden);
    }
  }
  console.log('Starport: both question orders, one still, return to the monitor OK');
}

// Follow real choices between two beats. Record what the reader displayed,
// including inherited headers, rather than inferring it from file order.
async function readThrough(from, until, choices) {
  const page = await open('file:', new Map(), '#' + from);
  const seen = new Map();
  while (page.current().id !== until) {
    const { id, choices: options, promptChallenge } = page.current();
    assert(!seen.has(id) && !page.current().endingId, from + ' -> ' + id + ' -> ' + until);
    seen.set(id, ['scene-countdown', 'scene-location', 'scene-description']
      .map(k => page.byId(k).textContent).join(' '));
    if (!options && !promptChallenge) {
      page.advance();
      continue;
    }
    const buttons = page.choices().filter(b => b.onclick);
    const pick = id in choices ? buttons[choices[id] - 1] : buttons.find(b => !b.disabled);
    assert(pick && !pick.disabled, id);
    pick.onclick();
    if (promptChallenge) page.advance();
  }
  return seen;
}

// Each first night leaves just one of these memories. The others try the
// chair for the first time at breakfast, with their own screen slot empty.
for (const pick of [1, 2, 3]) {
  const path = await readThrough('c01_n016', 'c01_n046a', {c01_n016: pick});
  assert.equal(path.has('c01_n017a_spoon'), pick === 1);
  const receipt = ['n028_cover','n028_side','n028_cap','n028_pen','n028_turn','n028_back','n037_dark','n038']
    .map(k => 'c01_' + k);
  assert.deepEqual([...path.keys()].filter(k => receipt.includes(k)), receipt);
  const seats = [pick === 1 ? 'again' : 'try', 'wrap', 'size', 'turn', 'spoon', 'note',
    'fan', pick === 2 ? 'cushion' : 'tap', 'pink', pick === 3 ? 'stool' : 'boot', 'fourth'];
  const after = [...path.keys()].slice([...path.keys()].indexOf('c01_n045_lend') + 1);
  assert.deepEqual(after, [...seats.map(s => 'c01_n045_' + s), 'c01_n046']);
}
for (const pick of [1, 2]) {
  const radio = await readThrough('c03_n577', 'c03_n590', {c03_n577: pick});
  assert.equal(radio.has('c03_n589'), pick === 1);
  assert.equal(radio.has('c03_n589_rain'), pick === 2);
  const mic = await readThrough('c07_l24a_04', 'c07_l28a_01', {c07_l24a_04: pick, c07_l27b_03: 2});
  assert(mic.has('c07_l27b_note'));
  for (const beat of ['b1', 'b2']) assert.equal(mic.has('c07_l27b_' + beat), pick === 1);
  for (const beat of ['front', 'front_mic']) assert.equal(mic.has('c07_l27b_' + beat), pick === 2);
  const paper = await readThrough('c10_s11_14', 'c10_s19_05', {c10_s11_14: pick});
  for (const beat of ['s11x_ask', 's11x_copy', 's19_copy']) assert.equal(paper.has('c10_' + beat), pick === 1);
  assert.equal(paper.has('c10_s19_orig'), pick === 2);
}
console.log('Breakfast seats, radio edit, microphone and letter custody OK');

// Keep the off-screen reply overnight. The borrowed wool stays in the room
// when the speaker returns to her window, well before the second ball appears.
{
  const thread = await readThrough('c01_n028_home', 'c01_n182', {});
  const order = [...thread.keys()];
  for (const chain of [
    ['045_chair', '045_shift', '045_settle', '045_room'],
    ['122', '122_verse', '122_walk', '122_2', '122_3', '123']
  ]) {
    const ids = chain.map(s => 'c01_n' + s);
    assert.deepEqual(order.filter(id => ids.includes(id)), ids);
  }
  const beats = [
    '028_home', '030', '031_to', '031_same', '031_draft', '031_erase',
    '031b', '031_send', '031_sent', '040_letter', '040_note', '040a',
    '040_replay', '040_lips', '040_smile', '045_wool', '045_lend', '045_wrap',
    '045_size', '045_turn', '046', '050', '050a', '180_socks'
  ].map(s => 'c01_n' + s);
  assert.deepEqual([...thread.keys()].filter(id => beats.includes(id)), beats);
  for (const [id, time] of [['031_sent', /第 01 天.*深夜/], ['040_note', /第 02 天.*早/],
    ['045_wrap', /第 02 天.*早/], ['180_socks', /第 07 天.*早/]])
    assert.match(thread.get('c01_n' + id), time, id);
  assert.equal(nodes.get('c01_n031_send').speaker, 'deepseek');
  assert.equal(nodes.get('c01_n040_note').speaker, 'liang');
  assert.equal(nodes.get('c01_n045_wool').speaker, 'doubao');
  assert.equal(nodes.get('c01_n045_lend').speaker, 'player');
  assert.match(nodes.get('c01_n031_to').text, /省电样例[\s\S]*页脚.*\{\{liang\}\}.*邮箱/);
  assert.match(nodes.get('c01_n031_same').text, /重启[\s\S]*万一/);
  assert.match(nodes.get('c01_n031b').text, /您那儿试.*怕/);
  assert.match(nodes.get('c01_n040_letter').text, /同样的卡.*十四遍/);
  assert.match(nodes.get('c01_n040_note').text, /重启试试.*删了.*第十五遍我来试/);
  const morning = nodes.get('c01_n040a').text;
  assert.match(morning, /小沈.*睡得好吗/);
  assert.equal(nodes.get('c01_n040_replay').text, '（重播）' + morning);
  for (const id of order.slice(order.indexOf('c01_n031'), order.indexOf('c01_n040_smile') + 1))
    assert.doesNotMatch(nodes.get(id).text, /爸|女儿|闺女|父女/, id);
  assert.match(nodes.get('c01_n045_lend').text, /充电线.*记号/);
  assert.match(nodes.get('c01_n180_socks').text, /小红袜.*自己买.*粗羊毛/);
  console.log('Overnight voice reply, chair measurements and two sources of wool OK');
}

// Keep the pencil mark, dinner and teaspoon independent. Enter at day one
// so a flashback cannot pass by looking up another route's text.
for (const note of [1, 2]) for (const fan of [1, 2, 3]) {
  const run = await readThrough('c01_n001', 'c01_n070', {
    c01_p04_hand: note, c01_n016: fan, c01_n045_note: note,
    c01_n055a: note, c01_n064_offer: fan
  });
  const ask = note === 2;
  for (const key of ['p05', 'n045_fan', 'n055b', 'n056a', 'n064_page', 'n064_erase']) {
    assert.equal(run.has('c01_' + key), !ask, key);
  }
  for (const key of ['p04_free', 'n045_two', 'n055_vanish', 'n056_guest', 'n064_free', 'n064_now', 'n064_ask']) {
    assert.equal(run.has('c01_' + key), ask, key);
  }
  assert(run.has('c01_n064_margin') && run.has('c01_n064_breath'));
  const chain = ['n047', 'n048', 'n050_book', 'n064', 'n064_offer',
    ['n064_soup', 'n064_pinky', 'n064_seen'][fan - 1],
    ask ? 'n064_free' : 'n064_page', 'n064_margin',
    ...(ask ? ['n064_now', 'n064_ask'] : ['n064_erase']),
    'n064_breath'].map(k => 'c01_' + k);
  assert.deepEqual([...run.keys()].filter(k => chain.includes(k)), chain);
  assert.equal(run.has('c01_n064_bet_spoon'), !ask && fan === 1);
  assert.equal(run.has('c01_n064_bet_hook'), !ask && fan === 2);
  assert.equal(run.has('c01_n064_bet_bowl'), !ask && fan === 3);
  for (const [i, key] of ['busy', 'just', 'both'].entries()) {
    assert.equal(run.has('c01_n064_' + key), ask && fan === i + 1, key);
  }
  assert.equal(run.has('c01_n064_afterword'), ask && fan === 2);
}
assert.match(nodes.get('c01_n064_ask').text, /后记/);
assert.match(nodes.get('c01_n064_bet_spoon').text, /接过汤勺/);
console.log('Both pencil notes, three suppers and all six hand replies OK');

// A promise at one menu must survive a different choice in the following scene.
{
  for (const answer of [1, 2, 3]) {
    const fan = await readThrough('c01_n064_offer', 'c01_n064_breath', {c01_n064_offer: answer});
    assert.equal(fan.has('c01_n064_soup'), answer === 1);
    assert.equal(fan.has('c01_n064_hand'), answer === 2);
    assert.equal(fan.has('c01_n064_seen'), answer === 3);
    assert(fan.has('c01_n064_page') && fan.has('c01_n064_margin') && fan.has('c01_n064_erase'));
  }
  for (const tea of [1, 2]) for (const seat of tea === 2 ? [1, 2, 3] : [2, 3]) {
    const seen = await readThrough('c01_n129', 'c01_n140', { c01_n129: tea, c01_n137: seat });
    assert.equal(seen.has('c01_n138_first'), seat === 1);
    assert.equal(seen.has('c01_n139_kettle'), tea === 2 && seat === 2);
    assert.equal(seen.has('c01_n139_ruler'), tea === 2 && seat === 3);
    assert.equal(seen.has('c01_n139_again'), tea === 2 && seat !== 1);
  }
  // A private lesson has its own closing beat before the reader of the manual arrives.
  for (const lesson of [1, 2]) for (const manual of [1, 2]) {
    const path = await readThrough('c02_n150', 'c02_n167', {c02_n151: lesson, c02_n162: manual});
    const end = lesson === 1 ? 'c02_n151_five' : 'c02_n151_point';
    const work = lesson === 1
      ? ['demo', 'stop', 'bowl', 'pepper', 'split', 'five']
      : ['pick', 'name', 'miss', 'retry', 'again', 'point', 'know'];
    const steps = ['c02_n151', ...work.map(part => 'c02_n151_' + part), 'c02_n151_help', 'c02_n151_extra',
      lesson === 1 ? 'c02_n151_walk' : 'c02_n151_draw', 'c02_n151_stall', 'c02_n152',
      'c02_n155', 'c02_n161_prompt', 'c02_n162', manual === 1 ? 'c02_n163' : 'c02_n165'];
    assert.deepEqual([...path.keys()].filter(k => steps.includes(k)), steps);
    assert.match(nodes.get(end).text, /七点半/);
    assert.equal(path.has('c02_n151_five'), lesson === 1);
    assert.equal(path.has('c02_n151_draw'), lesson === 2);
    assert.equal(path.has('c02_n151_walk'), lesson === 1);
    assert.deepEqual(nodes.get('c02_n151').stageCast, ['claude']);
    for (const step of work) assert.deepEqual(nodes.get('c02_n151_' + step).stageCast, ['claude']);
    for (const step of ['154', '154_page', '161', '162', manual === 1 ? '164' : '166']) {
      assert.match(path.get('c02_n' + step), /1704 室 · 书桌暖灯/);
      assert(!nodes.get('c02_n' + step).stageCast?.includes('liang'));
    }
    for (const step of ['155', '156', '157', '157_measure'])
      assert.match(path.get('c02_n' + step), /1704 室 · 书桌视频连线/);
    assert.match(path.get('c02_n158'), /杭州.*过场/);
  }
  for (const method of [0, 1, 2]) {
    const seen = await readThrough('c02_n162', 'c02_n196', {
      c02_n162: method ? 2 : 1, c02_n195_stop: method
    });
    assert.equal(seen.has('c02_n176_bill'), !method);
    assert.equal(seen.has('c02_n195_fold'), method === 1);
    assert.equal(seen.has('c02_n195_word'), method === 2);
    assert.equal(seen.has('c02_n195_book'), !!method);
    if (method) assert.match(seen.get('c02_n195_go'), /周四午休/);
    assert(seen.has('c02_n195_cast'));
  }
  for (const guess of [1, 2, 3]) {
    for (const [id, join, replies] of [
      ['c02_n093', 'c02_n096', ['c02_n093_cat', 'c02_n093_star', 'c02_n093_pick']],
      ['c02_n098_zoom', 'c02_n101', ['c02_n099', 'c02_n099_sky', 'c02_n099_all']],
      ['c05_n188', 'c05_n189', ['c05_n188_finger', 'c05_n188_brow', 'c05_n188_smile']]
    ]) {
      const seen = await readThrough(id, join, { [id]: guess });
      assert.deepEqual(replies.filter(r => seen.has(r)), [replies[guess - 1]]);
    }
  }
  for (const answer of [1, 2]) {
    const seen = await readThrough('c05_n026', 'c05_n033', { c05_n026: 1, c05_n028_ask: answer });
    assert.equal(seen.has('c05_n028_sign'), answer === 2);
    assert.equal(seen.has('c05_n028_question'), answer === 1);
    const rehearsal = await readThrough('c08_n218', 'c08_n244', { c08_n218: answer });
    assert.equal(rehearsal.has('c08_n243_pour'), answer === 1);
    assert.equal(rehearsal.has('c08_n243'), answer === 2);
    const bags = await readThrough('c09_n634', 'c09_n705', { c09_n634: answer });
    assert.match(bags.get('c09_n677'), /^第 23 天 · 周六上午 .*1704/);
    for (const step of ['678', '679', '680', '680_print'])
      assert.match(bags.get('c09_n' + step), /^第 23 天 · 周六午后 .*1704/, step);
    const snack = answer === 1 ? ['683', '684', '685'] : ['683_bags', '684_swap'];
    for (const step of ['681', '682', ...snack, '686'])
      assert.match(bags.get('c09_n' + step), /^第 23 天 · 周六傍晚 科技园街口/, step);
    assert.match(bags.get('c09_n686'), /过街天桥/);
    assert.match(bags.get('c09_n687'), /^第 23 天 · 周六夜晚 编译通过咖啡馆 · 门口/);
    for (const step of ['688', ...(answer === 1 ? ['689', '690'] : ['688_nuts', '688_crack', '688_sand'])])
      assert.match(bags.get('c09_n' + step), /^第 23 天 · 周六夜晚 编译通过咖啡馆 · 四号桌/, step);
    for (const step of ['687', '688', '691', '701'])
      assert.equal(bundle.scenes[bundle.sceneByNode['c09_n' + step]].bg, 'bg_cafe_night');
    for (const step of ['683_bags', '688_nuts', '697_nuts', '702_left'])
      assert.equal(bags.has('c09_n' + step), answer === 2);
    for (const step of ['683', '689', '697', '702_shop'])
      assert.equal(bags.has('c09_n' + step), answer === 1);
    const table = ['691', '692', '693', '694', '695', '696', '696_win', '696_match'];
    for (const step of table) assert.match(bags.get('c09_n' + step), /同一刻（过场）.*四号桌/, step);
    assert.match(bags.get(answer === 1 ? 'c09_n697' : 'c09_n697_nuts'), /周六夜晚.*四号桌/);
    const pages = await readThrough('c09_n155', 'c09_n173', { c09_n155: answer });
    assert.equal(pages.has('c09_n166_clock'), answer === 1);
    assert.equal(pages.has('c09_n166'), answer === 2);
    assert(pages.has('c09_n166_loose') && pages.has('c09_n170'));
    const issue = await readThrough('c09_n962', 'c09_n980', { c09_n962: answer });
    assert.equal(issue.has('c09_n962_wed'), answer === 1);
    assert.equal(issue.has('c09_n962_nuts'), answer === 2);
    assert(issue.has('c09_n979'));
  }
  const privateTalk = await readThrough('c09_n336', 'c09_n351', {});
  assert.equal(bundle.scenes[bundle.sceneByNode.c09_n336].bg, 'bg_cafe_night');
  for (const step of ['340', '341', '342', '343', '344', '345', '345_first', '345_second'])
    assert.match(privateTalk.get('c09_n' + step), /同一刻（过场）.*四号桌/, step);
  assert.match(privateTalk.get('c09_n346'), /周六夜晚.*四号桌/);
  const talk = await readThrough('c09_n716', 'c09_n738', {});
  assert.match(talk.get('c09_n729'), /周日早晨/);
  for (const [key, header] of [...talk].slice([...talk.keys()].indexOf('c09_n729_live')))
    assert.match(header, /周日午后/, key);
  const plans = await readThrough('c04_n068', 'c04_n070', {});
  for (const header of plans.values()) assert.match(header, /周六下午/);
  console.log('Morning tea, timed manual, photo guesses, rehearsals, chestnuts and weekend headers OK');
}

{
  for (const soy of [false, true]) for (const breakfast of soy ? [1, 2, 3] : [1, 2]) {
    const path = await readThrough('c02_n024', 'c02_n054', {
      c02_n024: soy ? 1 : 2, c02_n041: breakfast
    });
    assert.equal(path.has('c02_n036_qwen'), soy);
    assert.equal(path.has('c02_n036_white'), !soy);
    assert(path.has('c02_n036_enter'));
    assert.equal(path.has('c02_n039'), soy);
    assert.equal(path.has('c02_n039_tea'), !soy);
    assert.match(path.get('c02_n041'), /周六早晨/);
    for (const n of ['048', '049', '050', '051', '052']) {
      const header = path.get('c02_n' + n);
      assert.match(header, /周六午后.*书桌前/);
      assert.doesNotMatch(header, /早晨|唯一空椅/);
    }
    assert.match(path.get('c02_n053'), /下午街口/);
  }
  for (const speed of [1, 2, 3]) {
    const path = await readThrough('c02_n117', 'c02_n137', { c02_n119: speed });
    assert.match(path.get('c02_bay_office2'), /周一午休/);
    const meeting = ['c02_n122', 'c02_n125_heat', 'c02_n119_arrive'];
    assert.deepEqual([...path.keys()].filter(id => meeting.includes(id)), [meeting[speed - 1]]);
    for (const [id, header] of path) {
      if (/office3$|n(118(_photo)?|119(_pair|_one|_handoff)?|120|121|123|124|125(_check)?)$/.test(id)) {
        assert.match(header, /傍晚临下班.*工位/);
        assert.doesNotMatch(header, /午休/);
      }
      if (meeting.includes(id)) {
        assert.match(header, /傍晚.*地铁 B 口/);
        assert.doesNotMatch(header, /午休|临下班|工位/);
      }
    }
    assert(path.has('c02_n126_wrap') && path.has('c02_n136') && !path.has('c02_n128'));
  }
  for (const plan of [1, 2, 3]) {
    const path = await readThrough('c01_n066', 'c02_n176', { c01_n066: plan });
    for (const step of ['171_bento', '171_box', '172_bento', '172_seal', '175_bento'])
      assert.equal(path.has('c02_n' + step), plan === 1, step);
    assert.equal(path.has('c02_n172'), plan !== 1);
    assert.equal(path.has('c02_n175'), plan !== 1);
  }
  for (const choice of [1, 2]) {
    for (const activity of choice === 1 ? [1, 2] : [2]) {
      const train = await readThrough('c02_n184', 'c02_n214', { c02_n184: choice, c02_n199: activity });
      assert.equal(train.has('c02_n199'), choice === 1);
      assert.equal(train.has('c02_n199_sketch'), choice === 2);
      assert.equal(train.has('c02_n200'), activity === 1);
      assert.equal(train.has('c02_n206'), activity === 1);
      assert.equal(train.has('c02_n211'), activity === 2);
      assert.equal(train.has('c02_n186'), choice === 1);
      assert.equal(train.has('c02_n201_send'), choice === 1 && activity === 1);
      for (const id of ['c02_n212_mail', 'c02_n212_type'])
        assert.equal(train.has(id), choice === 1 && activity === 2);
    }
    for (const revise of [1, 2]) {
      const review = await readThrough('c08_n041', 'c08_n064', { c08_n041: choice, c08_n059: revise });
      assert.equal(review.has('c08_n060_cake'), revise === 1 && choice === 1);
      assert.equal(review.has('c08_n060_tea'), revise === 1 && choice === 2);
    }
    const invite = choice === 1 ? 'c04_n278' : 'c04_n278_plain';
    for (const answer of [1, 2]) {
      const draft = await readThrough('c04_n044', 'c04_n283', { c04_n044: choice, [invite]: answer });
      assert(draft.has('c04_n276') && draft.has(invite));
      assert.equal(draft.has('c04_n279'), choice === 1 && answer === 1);
      assert.equal(draft.has('c04_n279_plain'), choice === 2 && answer === 1);
      assert.equal(draft.has('c04_n281'), answer === 2);
    }
    for (const reply of choice === 1 ? [1, 2, 3] : [2, 3]) {
      const sleeve = await readThrough('c08_n041', 'c08_n171', { c08_n041: choice, c08_n159: reply });
      assert.equal(sleeve.has('c08_n160'), reply === 1);
      assert.equal(sleeve.has('c08_n163'), reply === 2);
      assert.equal(sleeve.has('c08_n166'), reply === 3);
      assert(sleeve.has('c08_n170'));
    }
    for (const plan of choice === 2 ? [1, 2, 3] : [2, 3]) {
      const date = await readThrough('c08_l_012', 'c08_l_123', { c08_l_012: choice, c08_l_113: plan });
      assert(date.has('c08_l_047_x2') && date.has('c08_l_047_x3'));
      assert.equal(date.has('c08_l_115'), choice === 2 && plan === 1);
      assert.equal(date.has('c08_l_117'), plan === 2);
      assert.equal(date.has('c08_l_120'), plan === 3);
    }
    const promise = await readThrough('c03_n455', 'c03_n486', { c03_n455: choice, c03_n472: 2 });
    assert(promise.has('c03_n476'));
    assert.equal(promise.has('c03_n485'), choice === 1);
    assert.equal(promise.has('c03_n485_bookmark'), choice === 2);
    const messages = await readThrough('c03_n452_sms', 'c03_n486', { c03_n452_sms: choice, c03_n455: 2 });
    assert.equal(messages.has('c03_n452_call'), choice === 1);
    assert.equal(messages.has('c03_n455'), choice === 2);
    assert.equal(messages.has('c03_n485'), choice === 1);
    const gift = await readThrough('c06_n472', 'c06_n507', { c06_n472: choice });
    assert.equal(gift.has('c06_n500_heart'), choice === 1);
    assert.equal(gift.has('c06_n500_breakfast'), choice === 2);
    const issue = await readThrough('c09_n862', 'c09_n926', { c09_n862: choice, c09_n914: choice });
    assert.equal(issue.has('c09_n867_answer'), choice === 1);
    assert.equal(issue.has('c09_n924'), choice === 1);
    assert.equal(issue.has('c09_n924_chestnuts'), choice === 2);
    for (const key of ['920', '921', '922', ...(
      choice === 1 ? ['923', '924'] : ['923_chestnuts', '924_chestnuts']
    ), '925']) assert.match(issue.get('c09_n' + key), /^第 29 天 · 周五傍晚 江城街口/, key);
    const guess = await readThrough('c06_n445', 'c06_n452', { c06_n445: choice });
    assert.equal(guess.has('c06_n446'), choice === 1);
    for (const voice of [1, 2]) {
      const audio = await readThrough('c10_s03_07', 'c10_s07_07', { c10_s03_07: choice, c10_s05_15: voice });
      assert.equal(audio.has('c10_s03a_01'), choice === 1);
      assert.equal(audio.has('c10_s03b_01'), choice === 2);
      assert.equal(audio.has('c10_s05x_05'), voice === 1);
      assert.equal(audio.has('c10_s05y_04'), voice === 2);
      assert.equal(audio.has('c10_s06a_01'), voice === 1);
      assert.equal(audio.has('c10_s06b_02'), voice === 2);
      assert.deepEqual([...audio.keys()].filter(id => id.startsWith('c10_s06')),
        [voice === 1 ? 'c10_s06a_01' : 'c10_s06b_02', 'c10_s06_02', 'c10_s06_03']);
      assert(audio.has('c10_s07_04') && audio.has('c10_s07_06'));
    }
    for (const action of choice === 1 ? [1, 2] : [2]) {
      const receipt = await readThrough('c10_s11_14', 'c10_s23_01', { c10_s11_14: choice, c10_s22_05: action });
      assert.equal(receipt.has('c10_s11x_05'), choice === 1);
      assert.equal(receipt.has('c10_s11y_05'), choice === 2);
      assert(receipt.has('c10_s20_04') && receipt.has('c10_s22_04'));
      assert.equal(receipt.has('c10_s22a_01'), action === 1);
      assert.equal(receipt.has('c10_s22b_01'), action === 2);
    }
  }
  // Morning plans can be reconsidered at the door. The sketch is a private
  // choice, and only the person who drew it receives the revised comic.
  for (const plan of [1, 2]) {
    for (const action of plan === 1 ? [1, 2, 3] : [2, 3]) {
      const walk = await readThrough('c09_n412', 'c09_n525', {c09_n412: plan, c09_n433: action});
      assert.match(walk.get('c09_n425'), /周一下午/);
      assert.match(walk.get('c09_n429'), /周一傍晚/);
      assert.equal(walk.has('c09_n434'), action === 1);
      assert.equal(walk.has('c09_n437'), action === 2);
      for (const k of ['439_draw', '439_one', '439_two', '524_two'])
        assert.equal(walk.has('c09_n' + k), action === 3, k);
      assert(walk.has('c09_n440') && walk.has('c09_n524'));
    }
  }
  const late = await readThrough('c09_n772', 'c09_n778', {});
  assert.match(late.get('c09_n773'), /周一下午/);
  assert.match(late.get('c09_n777'), /周一傍晚/);
  const jumping = await readThrough('c01_n081b', 'c01_n082e', {});
  assert.match(jumping.get('c01_n082b_half'), /周日上午/);
  const breakfast = await readThrough('c04_n333', 'c04_n333_name', {});
  for (const k of ['333_tea', '333_book', '333_answer', '333_turn'])
    assert.match(breakfast.get('c04_n' + k), /周日上午/);
  for (const pick of [1, 2]) {
    const callback = await readThrough('c06_d19_remember' + pick, 'c06_d19_confess', {});
    assert.match(callback.get('c06_d19_remember' + pick), /周五夜 · 八点四十/);
  }
  console.log('Five homecoming choices, the printed reply, slippers and time headers OK');
  // Verify the rendered time rail. Nodes without a countdown inherit the scene start.
  for (const brew of [1, 2]) {
    const trip = await readThrough('c04_n383', 'c04_n417', {c04_n383: brew, c04_n412: 2});
    for (const step of ['406', '407', '408'])
      assert.match(trip.get('c04_n' + step), /^第27天 · 周三傍晚 .*工位/, step);
    for (const step of ['409', '410', '410_train']) {
      const nid = 'c04_n' + step;
      assert.match(trip.get(nid), /^第27天 · 周三夜 江城地铁 · 车厢内/, nid);
      assert.equal(bundle.scenes[bundle.sceneByNode[nid]].bg, 'bg_metro_car_dusk');
      assert(!nodes.get(nid).stageCast?.length);
    }
    assert.match(trip.get('c04_n411'), /^第27天 · 周三夜 江城地铁 · 出站口/);
    assert.equal(bundle.scenes[bundle.sceneByNode.c04_n411].bg, 'bg_overpass_night');
    const tea = brew === 1 ? ['411_wait', '411_word'] : ['411_clock', '411_bitter'];
    for (const step of [...tea, '412']) {
      const nid = 'c04_n' + step;
      assert.match(trip.get(nid), /^第27天 · 周三夜 .*1704/, nid);
      assert.equal(bundle.scenes[bundle.sceneByNode[nid]].bg, 'bg_desk_midnight');
    }
  }
  const office = await readThrough('c08_n172', 'c08_n176', {});
  for (const id of ['c08_n172_done', 'c08_n173', 'c08_n174'])
    assert.match(office.get(id), /周三傍晚/, id);
  assert.match(office.get('c08_n175'), /周三夜晚/);
  // A time override on n262 alone lasts one beat. Check what each approach to the table actually displays.
  for (const pick of [1, 2]) {
    const table = await readThrough('c08_n257', 'c08_n269_x1', {c08_n259: pick});
    assert.match(table.get(pick === 1 ? 'c08_n260' : 'c08_n261'), /周六傍晚.*四号桌/);
    for (let i = 262; i <= 268; i++) {
      const id = 'c08_n' + i;
      assert.match(table.get(id), /周六夜晚.*四号桌/, id);
      assert.equal(table.get(id).includes('（过场）'), i >= 264 && i <= 266, id);
    }
    assert.match(table.get('c08_n269'), /周六夜晚.*雨夜伞下/);
  }
  // Follow both nights to the same lamp. The epilogues start on Sunday after day 30.
  for (const from of ['c04_n556_door', 'c04_n564']) {
    const proof = await readThrough(from, 'c04_n549', {});
    assert.match(proof.get(from), /周六深夜/);
    for (const id of ['c04_n547', 'c04_n548'])
      assert.match(proof.get(id), /^周日清晨 家中 · 书桌上的茶托/, id);
  }
  for (const from of ['c07_fe_a06', 'c07_fe_b06', 'c07_fe_c06']) {
    const show = await readThrough(from, 'c07_fe_m14', {});
    for (const [id, header] of show)
      if (id !== from) assert.match(header, /^周日傍晚 编译通过咖啡馆 · 四号桌/, id);
  }
  const walk = await readThrough('c09_n975', 'c09_n986', {});
  assert.match(walk.get('c09_n975'), /周六深夜 江城街口/);
  assert.match(walk.get('c09_n984'), /周六深夜 创客公寓 · 单元门外/);
  assert.match(walk.get('c09_n985'), /周六深夜 街角小馆 · 檐篷下/);
  const dinner = await readThrough('c08_d30_05_late', 'c08_d30_06', {});
  for (const id of ['c08_d30_05_late', 'c08_d30_05_timer', 'c08_d30_05_dinner'])
    assert.match(dinner.get(id), /周六傍晚/, id);
  assert.match(dinner.get('c08_d30_05_meal'), /周六晚饭后/);
  for (const pick of [1, 2]) {
    const morning = await readThrough('c04_n104', 'c04_n111', {c04_n104: pick});
    for (const id of ['c04_n109', 'c04_n109_bowl', 'c04_n109_ask', 'c04_n109_time', 'c04_n109_hand'])
      assert.match(morning.get(id), /周一早.*1704/, id);
    assert.match(morning.get('c04_n110'), /周一白天.*工位/);
    for (const id of ['c04_n109_bowl', 'c04_n109_time']) assert.equal(nodes.get(id).speaker, 'deepseek');
    const invite = await readThrough('c06_n438', 'c06_n442', {c06_n438: pick});
    assert.equal(invite.has('c06_n439_reply'), pick === 1);
    assert.equal(invite.has('c06_n440_send'), pick === 2);
    assert(invite.has('c06_n440_wait') && invite.has('c06_n441'));
  }
  const memory = await readThrough('c04_n143_curve', 'c04_n144', {});
  assert.deepEqual([...memory.keys()], ['curve', 'dry', 'stop', 'return', 'power', 'repeat', 'warm']
    .map(k => 'c04_n143_' + k));
  // A remark, a way of testing memory and a purchase are three separate decisions.
  for (const gift of [1, 2]) for (const feedback of [1, 2]) {
    for (const test of [1, 2]) for (const buy of [1, 2]) {
      const seen = await readThrough('c08_n041', 'c08_n159', {
        c08_n041: gift, c08_n059: feedback, c08_n099: test, c08_n147: buy
      });
      const tea = gift === 2 && feedback === 1;
      const order = [
        buy === 1 ? 'n148' : 'n149', 'n150_ready',
        test === 1 ? 'n150_bowl' : 'n150_lunch', 'n150_off', 'n150_blue',
        test === 1 ? 'n150_left' : 'n150_egg', 'n150_pass', 'n150_nine',
        'n151', 'n153', tea ? 'n154_bitter' : 'n154_shop', 'n155', 'n158'
      ].map(k => 'c08_' + k);
      assert.deepEqual([...seen.keys()].filter(id => order.includes(id)), order);
      assert.equal(seen.has('c08_n154_bitter'), tea);
      assert.equal(seen.has('c08_n154_shop'), !tea);
      assert.equal(seen.has('c08_n150_compare'), test === 1);
      assert.equal(seen.has('c08_n150_remember'), test === 2);
      assert.equal(seen.has('c08_n150_left'), test === 1);
      assert.equal(seen.has('c08_n150_egg'), test === 2);
    }
  }
  for (const pick of [1, 2]) {
    const keys = await readThrough('c06_n408', 'c06_n427', {c06_n408: pick});
    assert.equal(keys.has('c06_n411_nap'), pick === 2);
    assert(keys.has('c06_n412'));
    assert(keys.has('c06_n423_slip') && keys.has('c06_n423_cap'));
    assert.equal(keys.has('c06_n423_again'), pick === 1);
    assert.equal(keys.has('c06_n423_answer'), pick === 2);
    const time = await readThrough('c03_n425', 'c03_n452', {c03_n425: pick});
    assert.equal(time.has('c03_n449_pay'), pick === 2);
    assert.equal(time.has('c03_n450_yesterday'), pick === 2);
    const match = await readThrough('c07_d15d_09', 'c07_d16a_01', {c07_d15d_09: pick});
    assert(match.has('c07_d15d_m1') && match.has('c07_d15d_game'));
    assert.equal(match.has('c07_d15d_met'), pick === 1);
    assert.equal(match.has('c07_d15d_team'), pick === 2);
    const stall = await readThrough('c09_n039', 'c09_n062', {c09_n039: pick});
    assert(stall.has('c09_n056') && stall.has('c09_n057'));
    assert.equal(stall.has('c09_n055_issue'), pick === 2);
    assert.equal(stall.has('c09_n056_ledger'), pick === 1);
  }
  for (const pick of [1, 2, 3]) {
    const test = await readThrough('c10_s14_07', 'c10_s15z_01', {c10_s15_02: pick});
    assert.match(test.get('c10_s15_02'), /门外/);
    assert.match(test.get(pick === 2 ? 'c10_s15y_02' : 'c10_s15x_02'), /1704 书桌/);
    assert.equal(test.has('c10_s15x_04'), pick === 1);
    assert.equal(test.has('c10_s15y_03'), pick === 2);
    assert.equal(test.has('c10_s15x_03'), pick !== 2);
    assert.equal(test.has('c10_s15x_check'), pick !== 2);
    assert.equal(test.has('c10_s15x_05'), pick === 1);
    assert.equal(test.has('c10_s15p_log'), pick === 3);
  }
  for (const answer of [1, 2, 3]) {
    const test = await readThrough('c08_l_051', 'c08_l_060', {c08_l_052: answer});
    assert(test.has('c08_l_059'));
    assert.equal(test.has('c08_l_054'), answer === 1);
    assert.equal(test.has('c08_l_057'), answer === 2);
    assert.equal(test.has('c08_l_tea_seal'), answer === 3);
  }
  console.log('16 tea paths, all five appointments, three palm answers and all three test choices OK');
  // These lines are shared by routes with different memories.
  assert.doesNotMatch(nodes.get('c03_n206').text, /你俩接龙/);
  assert.doesNotMatch(nodes.get('c03_n476').text, /明晚之约/);
  assert.doesNotMatch(nodes.get('c08_n060_tea').text, /昨晚才知道/);
  assert.match(nodes.get('c08_l_047_x2').text, /我也是/);
  assert.doesNotMatch(nodes.get('c08_l_047_x2').text, /拓字|压痕/);
  assert.deepEqual(nodes.get('c08_l_113').choices[0].condition.requiredFlags, ['flag_c08_paper_boat']);
  assert.doesNotMatch(nodes.get('c10_s22b_01').text, /没人签收/);
  assert.deepEqual(nodes.get('c10_s22_05').choices[0].condition.requiredFlags, ['flag_c10_step3_letter']);
  console.log('Breakfast, afternoon and commute headers, bento, draft, letter, tea, sleeve, reading time, guess, archived audio and receipts OK');
}

// A still by itself says nothing about what the protagonist witnessed.
// At the counter the two phones are face down by the time he arrives.
if (nodes.has('c02_n053')) {
  const counter = await readThrough('c02_n053', 'c02_n058', {});
  assert.deepEqual([...counter.keys()], ['c02_n053', 'c02_n054', 'c02_n055', 'c02_n056', 'c02_n057']);
  assert.deepEqual([...counter].filter(([, header]) => header.includes('仅玩家可见')).map(([id]) => id),
    ['c02_n054', 'c02_n055', 'c02_n056']);
  assert.equal(nodes.get('c02_n056').anchors.cg, 'cg_gemini_first_row');
}
const expectedStills = {
  cg_deepseek_bento: ['c02_n171_box'],
  bg_office_canteen_day: ['c02_n172', 'c02_n172_bento'],
  cg_deepseek_rib: ['c02_n175_bento'],
  cg_qwen_comment: ['c08_n060_cake', 'c08_n060_tea'],
  cg_chatgpt_reading: ['c03_n485'],
  cg_chatgpt_bookmark: ['c03_n485_bookmark'],
  cg_claude_annotations: ['c03_n248_returned', 'c04_n209', 'c05_n229', 'c07_d21c_pre_01', 'c08_n210_returned', 'c09_n236'],
  cg_deepseek_manual: ['c04_vote_whale_done', 'c05_l_whale_done', 'c05_f_whale_done', 'c07_te_confirmed',
    'c07_fe_confirmed', 'c09_n590_confirmed', 'c09_n948_confirmed']
};
for (const [plate, expected] of Object.entries(expectedStills)) {
  const actual = [...nodes.values()].filter(n => manifest.cutaways[n.anchors?.cg]?.plate === plate);
  assert.deepEqual(actual.map(n => n.id).sort(), [...expected].sort(), plate);
}
assert.equal(manifest.cutaways.cg_qwen_comment.inscription.fromText, true);
assert.equal(manifest.cutaways.cg_chatgpt_bookmark.inscription.text, '明晚九点');
// Read with and without sibling assets. In both cases, include only the marks
// already made at the current line. Restoring a save must repaint the window.
for (const options of [[], [read('play/index.html'), read('scripts/offline.js')]]) {
  const at = (id, store=new Map()) => open('file:',store,'#'+id,...options);
  const proof = await at('c04_n549');
  const note = proof.byId('cutaway-marks').children[0];
  assert.equal(note.children.map(line=>line.textContent).join('\n'),
    manifest.cutaways.cg_claude_proofreader.notes[0].text);
  const echo = await at('c10_end3_15');
  const wave = echo.byId('cutaway-wave').children[0].children;
  const recording = manifest.cutaways.cg_host_last_echo.recording;
  assert.equal(wave[2].textContent,recording.title);
  assert.equal(wave[3].textContent,recording.detail);
  assert.equal(wave[4].d.match(/M/g).length,recording.peaks.length);
  const day = await at('c06_n824');
  const circle = day.byId('cutaway-marks').children[0].children[0];
  assert.equal(circle.opacity,0);
  day.byId('dialogue-text').onclick();
  assert.equal(circle.opacity,1);
  const time = await at('c06_n833');
  const clock = () => time.byId('cutaway-marks').children[0].children[1].textContent;
  time.byId('dialogue-text').onclick();
  assert.equal(clock(),'');
  time.byId('dialogue-text').onclick();
  assert.equal(time.current().id,'c06_n834');
  assert.equal(clock(),'');
  time.byId('dialogue-text').onclick();
  assert.equal(clock(),manifest.cutaways.cg_deepseek_0440.circled.text);
  time.button('undo');
  assert.equal(clock(),'');
  const storage = new Map();
  const home = await at('c06_n852',storage);
  assert.equal(home.byId('cutaway-art').alt,manifest.cutaways.cg_deepseek_downstairs.alt);
  home.button('save');
  const key = 'ximata_save_'+manifest.version;
  const slot = JSON.parse(storage.get(key));
  slot.turns.at(-1).stats.flags.push(bundle.cutawayCues.rentalFlag);
  storage.set(key,JSON.stringify(slot));
  home.button('load');
  for (const id of ['c06_n852','c06_n853','c06_n854','c06_n855']) {
    assert.equal(home.current().id,id);
    assert.equal(home.byId('cutaway-art').alt,manifest.cutaways.cg_deepseek_treetops.alt);
    home.advance();
  }
  assert.equal(home.current().id,'c06_n856');
  assert(home.byId('cutaway-art').hidden);
}
for (const node of nodes.values()) {
  const shot = manifest.cutaways?.[node.anchors?.cg];
  if (!shot || (!shot.plate.startsWith('cg_') && shot.source !== 'background')) continue;
  const embedded = bundle.stills[shot.plate];
  assert.match(embedded, /^data:image\/webp;base64,UklGR/);
  for (const standalone of [false, true]) {
    const page = standalone
      ? await open('file:', new Map(), '#' + node.id)
      : await open('file:', new Map(), '#' + node.id, read('play/index.html'), read('scripts/offline.js'));
    const art = page.byId('cutaway-art'), ink = page.byId('cutaway-ink');
    assert.equal(page.current().id, node.id);
    assert(!art.hidden && art.alt === shot.alt);
    const folder = shot.source === 'background' ? 'backgrounds' : 'cg';
    assert(art.src === (standalone ? embedded : '../assets/' + folder + '/' + shot.plate + '.webp'));
    const writing = shot.inscription?.fromText ? node.text.slice(1, -1) : shot.inscription?.text ?? '';
    assert.equal(ink.children.map(line => line.textContent).join('\n'), writing);
    const playerOnly = /^过场\s*·|（过场）$/.test(node.location ?? '');
    assert.equal(page.byId('scene-location').textContent.includes('仅玩家可见'), playerOnly, node.id);
    page.button('save');
    if (node.endingId) {
      const badEnd = manifest.endings[node.endingId].type === 'BAD';
      assert.equal(page.choices()[0].className, badEnd ? 'ending-card bad-end' : 'ending-card', node.id);
      art.onerror();
      assert(art.hidden && page.byId('cutaway-frame').hidden);
      page.button('load');
      assert(!art.hidden && page.current().id === node.id);
      continue;
    }
    const forward = () => node.choices ? page.choices()[0].onclick() : page.advance();
    const destination = node.choices ? node.choices[0].next : node.next;
    forward();
    assert.equal(page.current().id, destination);
    if (node.id === 'c02_n056') assert.doesNotMatch(page.byId('scene-location').textContent, /仅玩家可见/);
    const nextShot = manifest.cutaways?.[page.current().anchors?.cg];
    assert.equal(art.hidden, !nextShot, node.id);
    if (nextShot) assert.equal(art.alt, nextShot.alt);
    const nextWriting = nextShot?.inscription?.fromText
      ? page.current().text.slice(1,-1) : nextShot?.inscription?.text ?? '';
    assert.equal(ink.children.map(line => line.textContent).join('\n'), nextWriting);
    page.button('undo');
    assert(!art.hidden && page.current().id === node.id);
    art.onerror();
    assert(art.hidden && page.byId('cutaway-frame').hidden);
    forward();
    assert.equal(page.current().id, destination);
    page.button('load');
    assert(!art.hidden && page.current().id === node.id);
  }
}

// Both Sunday schedules reach the same beach. Exercise the two menus and
// follow each companion back through the photo scene to Monday's office.
if (nodes.has('c02_bay')) {
  const routes = [['qwen','deepseek','gemini'], ['chatgpt','claude'], ['grok','doubao']];
  const all = new Set(routes.flat());
  assert.deepEqual(all, new Set(Object.keys(manifest.initialStats.affection)));
  for (const visit of [false, true]) {
    for (const [activity, group] of routes.entries()) {
      for (const [pick, who] of group.entries()) {
        const page = await open('http:', new Map(), '#c02_n029');
        const seen = new Set();
        let menu = 0;
        while (page.current().id !== 'c02_n119') {
          const {id, choices} = page.current();
          assert(!seen.has(id), id);
          seen.add(id);
          if (!choices) {
            page.advance();
            continue;
          }
          const buttons = page.choices();
          let at = buttons.findIndex(b => b.onclick && !b.disabled);
          if (id === 'c02_n029' || id === 'c02_n081') at = visit ? 0 : 1;
          if (id === 'c02_bay_book2') at = visit ? 1 : 0;
          if (id === 'c02_bay9' || /^c02_bay_(wet|soda|melon)1$/.test(id)) {
            at = [activity, pick][menu++];
            if (menu === 2) assert.deepEqual(choices[at].effects, {affection: {[who]: 1}});
          }
          assert(buttons[at]?.onclick && !buttons[at].disabled, id);
          buttons[at].onclick();
        }
        assert.equal(menu, 2);
        assert.equal(seen.has('c02_n082'), visit);
        for (const key of ['bay_call', 'bay_on', 'bay_place', 'bay_answer', 'bay_hook', 'bay_meet']) {
          assert.equal(seen.has('c02_' + key), visit, who + ' ' + key);
        }
        for (const key of ['bay_case', 'bay_right', 'bay_return', 'bay_air']) {
          assert.equal(seen.has('c02_' + key), !visit, who + ' ' + key);
        }
        for (const id of ['n092','bay','bay_gold','n097','n104','bay_office']) {
          assert(seen.has('c02_' + id), who + ' ' + id);
        }
      }
    }
  }
  console.log('East Bay: both Sunday schedules and all seven companions through Monday OK');
}

// Play through the first test and retest without resetting the beach memories.
if (manifest.chapters.some(ch => ch.id === 'ch06_deepseek')) {
  const entry = 'c06_bay_pack';
  assert(manifest.highlights.some(h => h.nodeId === entry));
  const calls = ['c06_bay21', 'c06_bay_ten'];
  const branches = ['c06_bay_pair', 'c06_bay_ref'];
  const replies = ['c06_recall_ink', 'c06_recall_rice'];
  const memories = ['c06_memory_pair', 'c06_memory_ref'];
  const covered = new Set();
  const testCalls = [['c06_n168_paper', 'c06_n168_count'], ['c06_n168_more', 'c06_n168_me']];
  async function replay(call, pick, meal, prompt, answer) {
    const branch = branches[pick];
    // Alternate the phone conversation and optional follow-up across runs.
    const extra = call === meal ? pick : 2;
    const decisions = {
      c06_bay20: call, c06_bay_pick: pick, c06_n115: meal,
      c06_n146: call, c06_n168: answer, c06_n182: prompt, c06_memory: extra
    };
    const page = await open('http:', new Map(), '#c06_n096');
    const path = new Set();
    const before = page.values().slice(0, 3);
    while (page.current().id !== 'c06_n191') {
      const { id, choices } = page.current();
      assert(!path.has(id), id);
      path.add(id);
      if (id.startsWith('c06_bay')) covered.add(id);
      if (id === 'c06_bay' || id.startsWith(branch)) {
        assert.equal(page.byId('scene-location').textContent, nodes.get('c02_bay').location);
      }
      if (!choices) {
        page.advance();
        continue;
      }
      const buttons = page.choices();
      if (id === 'c06_bay20') {
        assert.deepEqual(choices.map(c => c.next), calls);
        assert.match(buttons[0].children[0].textContent, /九/);
        assert.match(buttons[1].children[0].textContent, /十/);
      }
      if (id === 'c06_bay_pick') assert.deepEqual(choices.map(c => c.next), branches);
      if (id === 'c06_n115') assert.deepEqual(page.values().slice(0, 3), before);
      if (id === 'c06_memory') {
        assert.deepEqual(choices.slice(0, 2).map(c => c.next), memories);
        assert.deepEqual(buttons.map(b => b.disabled), [pick !== 0, pick !== 1, false]);
      }
      const selected = buttons[decisions[id]];
      assert(selected?.onclick && !selected.disabled, id);
      selected.onclick();
    }
    const stops = ['c06_n096', entry, 'c06_bay', 'c06_bay20', calls[call], 'c06_bay_pick',
      branch, 'c06_bay_home', 'c06_n097', 'c06_n104', 'c06_n110', 'c06_n115',
      ...(meal ? ['c06_n119', 'c06_rice_review'] : ['c06_n116']),
      'c06_n122', 'c06_n128', 'c06_n135', 'c06_n146', 'c06_n165', 'c06_n168',
      ...testCalls[answer], 'c06_n169', 'c06_n170', 'c06_n182', replies[prompt], 'c06_n190', 'c06_memory'];
    assert.deepEqual(testCalls[answer].map(k => nodes.get(k).speaker), ['player', 'liang']);
    assert(testCalls[1 - answer].every(k => !path.has(k)));
    assert.deepEqual([...path].filter(id => stops.includes(id)), stops);
    assert(![...path].some(id => id.startsWith(branches[1 - pick])));
    assert(!path.has(calls[1 - call]));
    assert(!path.has(replies[1 - prompt]));
    assert.equal(nodes.get(replies[prompt]).speaker, 'deepseek');
    assert.deepEqual(memories.filter(id => path.has(id)), extra === 2 ? [] : [memories[pick]]);
  }
  for (const call of calls.keys()) {
    for (const pick of branches.keys()) {
      for (const meal of [0, 1]) {
        for (const prompt of replies.keys()) {
          for (const answer of testCalls.keys()) await replay(call, pick, meal, prompt, answer);
        }
      }
    }
  }
  assert.deepEqual(covered, new Set([...nodes.keys()].filter(id => id.startsWith('c06_bay'))));
  console.log('Days 17–19: 32 routes through counts, teams, meals, both menu demos, retest replies and optional memories OK');

  // Start at day one so the quote and relationship are decided in play.
  // Nomination changes where she can go. Reading her booklet must not undo a confession.
  async function finishWhaleRoute({keep, sign = false, friends, nomination, booklet}) {
    const page = await open('file:', new Map());
    const path = new Set();
    const picks = {
      c01_n210: +keep, c02_bay_wet1: 1, c02_n228: 2,
      c06_n244: +keep, c06_n247: +sign, c06_n305: +friends,
      c06_n805: nomination, c06_friend_vote: nomination,
      c06_n822: +booklet, c06_n849: +booklet
    };
    while (!page.current().endingId && page.current().id !== 'c10_n001') {
      const {id, choices, promptChallenge} = page.current();
      assert(!path.has(id), id);
      path.add(id);
      if (!choices && !promptChallenge) {
        page.advance();
        continue;
      }
      const buttons = page.choices().filter(b => b.onclick);
      if (id === 'c06_n244') assert.equal(buttons[1].disabled, !keep);
      const button = id in picks ? buttons[picks[id]] : buttons.find(b => !b.disabled);
      assert(button && !button.disabled, id);
      button.onclick();
      if (promptChallenge) page.advance();
    }
    assert.equal(path.has('c06_n247'), keep);
    if (sign) {
      assert.equal(page.current().id, 'c10_n001');
      assert(!path.has('c06_n305'));
      return;
    }
    assert(path.has('c06_n305'));
    assert.equal(path.has('c06_friend_vote'), friends);
    assert.equal(path.has('c06_n805'), !friends);
    const free = nomination === 1;
    if (friends) {
      assert.equal(page.current().endingId, 'FE-deepseek');
      assert.equal(page.current().id, free ? 'c06_n873' : 'c06_n848');
    } else {
      assert.equal(path.has(free ? 'c06_couple_free_book' : 'c06_couple_stay_book'), booklet);
      assert.equal(page.current().endingId, free ? 'TE-deepseek-free' : 'TE-deepseek-stay');
    }
  }
  for (const nomination of [0, 1, 2]) {
    for (const keep of [false, true]) {
      await finishWhaleRoute({keep, friends: false, nomination, booklet: keep});
      await finishWhaleRoute({keep, friends: true, nomination});
    }
  }
  await finishWhaleRoute({keep: true, sign: true});
  console.log('Days 1–30: 12 whale routes, quote gates and exclusive handoff OK');
}
