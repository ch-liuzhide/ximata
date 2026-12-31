// Drive the reader's real buttons and saves. All storage is local to this test.
import assert from 'node:assert/strict';
import { bundle, open } from './play-reader.mjs';

// Choice numbers below are one-based, like the local playtest reports.
const routes = [
  ['chatgpt',  1, 1, 'c03_n077',     'c03_n245',        'c03_n332'],
  ['claude',   1, 2, 'c04_n077',     'c04_n200',        'c04_n306'],
  ['gemini',   2, 1, 'c05_n094',     'c05_n227',        'c05_n316'],
  ['deepseek', 1, 3, 'c06_n081',     'c06_n247',        'c06_n305'],
  ['grok',     2, 2, 'c07_d16f_06',  'c07_d21c_pre_02', 'c07_d21d_confess'],
  ['qwen',     3, 1, 'c08_n072',     'c08_n212',        'c08_n282'],
  ['doubao',   2, 3, 'c09_n086',     'c09_n241',        'c09_n262']
];
const storage = new Map();
const page = await open('file:', storage);
const nodes = new Map(bundle.chapters.flatMap(c => c.nodes.map(n => [n.id, n])));
const key = 'ximata_save_' + bundle.manifest.version;
const buttons = () => page.choices().filter(b => b.onclick);
const id = () => page.current().id;
function save() {
  page.button('save');
  return storage.get(key);
}
function load(slot) {
  storage.set(key, slot);
  page.button('load');
}
function pick(number) {
  const node = page.current(), button = buttons()[number - 1];
  assert(button && !button.disabled, node.id + ' #' + number);
  button.onclick();
  if (node.promptChallenge) page.advance();
}
function walk(picks, stops = [], prefer) {
  const path = new Set();
  let moved = false;
  while (!stops.includes(id()) && !page.current().endingId) {
    const node = page.current();
    assert(!path.has(node.id), node.id);
    path.add(node.id);
    if (node.id === 'c11_b16_socket' || node.id === 'c04_n462') moved = true;
    if (moved && node.anchors?.bg) {
      const location = page.byId('scene-location').textContent;
      const shot = bundle.scenes[bundle.sceneByNode[node.id]];
      assert(location && page.byId('scene-countdown').textContent !== '第 15–30 天', node.id);
      assert.doesNotMatch(location + shot.prompt, /1704|17 ?楼|28 ?平方米|沿江高架/, node.id);
    }
    const options = node.choices ?? node.promptChallenge?.tags;
    if (!options) {
      page.advance();
      continue;
    }
    const choices = buttons();
    const active = choices.map((b, i) => i).filter(i => !choices[i].disabled);
    assert(active.length && options.length <= 3, node.id);
    if (node.id === 'c04_n537' || node.id === 'c04_vote_two') {
      assert.equal(node.id === 'c04_n537', path.has('c04_n519'));
      assert.equal(active.length, options.length);
    }
    const score = i => options[i].effects?.affection?.[prefer] ?? 0;
    const best = active.reduce((i, j) => score(j) > score(i) ? j : i);
    pick(picks[node.id] ?? best + 1);
  }
  return path;
}
function routePicks([who, menu, member, plan, quote, relation], withdraw, kept, sign = false) {
  return {
    c02_n227: menu, ['c02_n' + (227 + menu)]: member,
    [plan]: who === 'grok' ? (withdraw ? 2 : 1) : (withdraw ? 1 : 2),
    c04_n191: kept ? 1 : 2, c06_n244: kept ? 2 : 1,
    [quote]: sign ? 2 : 1, [relation]: 2
  };
}
const first = save();
const lastStats = slot => JSON.parse(slot).turns.findLast(turn => turn.stats).stats;
// Without an application the reminder is automatic. A reload must not pay it twice.
for (const sent of [true, false]) {
  load(first);
  const at = sent ? 'c01_n108_sent' : 'c01_n108';
  walk({c01_n102: sent ? 1 : 2}, [at]);
  assert.equal(id(), at);
  const before = save();
  const expected = lastStats(before);
  assert.deepEqual(buttons().map(b => b.disabled), sent ? [false, false] : []);
  if (sent) {
    pick(1);
    assert.equal(id(), 'c01_n109a');
    load(before);
    pick(2);
  } else {
    page.advance();
    assert.match(page.current().text, /没递申请.*回执/);
    assert.match(page.current().text, /转给沈浔看.*镜头/);
  }
  assert.equal(id(), sent ? 'c01_n109b_sent' : 'c01_n109b');
  assert.match(page.current().text, /18:25/);
  expected.affection.claude++;
  expected.affection.deepseek++;
  const shown = save();
  assert.deepEqual(lastStats(shown), expected);
  page.button('undo');
  assert.equal(id(), at);
  assert.deepEqual(lastStats(save()), lastStats(before));
  load(shown);
  page.advance();
  assert.equal(id(), 'c01_n110b');
  assert.deepEqual(lastStats(save()), expected);
}
for (const switched of [true, false]) {
  load(first);
  walk({c02_n024: switched ? 1 : 2}, ['c02_n041']);
  assert.equal(id(), 'c02_n041');
  assert.deepEqual(buttons().map(b => b.disabled), [false, false, !switched]);
  if (!switched) assert.match(buttons()[2].children[1].textContent, /没换苏千问接早班/);
  const slot = save();
  for (const choice of switched ? [1, 2, 3] : [1, 2]) {
    load(slot);
    pick(choice);
    const path = walk({}, ['c02_n048']);
    assert.equal(path.has('c02_n047_sip'), choice === 3);
    assert.equal(path.has('c02_n042_seat'), choice === 1);
    assert.equal(path.has('c02_n045_window'), choice === 2);
  }
}
const decision = who => who === 'claude' ? 'c04_n261' : 'c11_b15_decide';
const gates = ['c11_b15_hold', 'c04_n261', 'c11_b15_decide'];
function common(d2, d7, d9, steps = 3) {
  load(first);
  const seen = walk({
    c01_n066: d2, c01_n210: d7, c02_n067: d9,
    c02_n029: steps >= 1 ? 1 : 2, c02_n081: steps >= 2 ? 1 : 2,
    c02_n128: steps >= 3 ? 1 : 2, c02_n222: 1
  }, ['c02_n227']);
  assert.equal(seen.has('c02_n081'), steps >= 1);
  assert.equal(seen.has('c02_n035_call'), steps === 0);
  assert.equal(seen.has('c02_n081_pass'), steps === 1);
  assert.equal(seen.has('c02_n087'), steps < 2);
  assert.equal(seen.has('c02_n086_cups'), steps >= 2);
  assert.equal(seen.has('c02_n128'), steps >= 2);
  assert.equal(seen.has('c02_n128_decline'), steps === 2);
  assert.equal(seen.has('c02_n128_after'), steps === 2);
  assert.equal(seen.has('c02_n101_later'), seen.has('c02_n101_tenth'));
  assert.equal(seen.has('c02_n103_ten'), seen.has('c02_n101_tenth'));
  assert.equal(seen.has('c02_n132_hold'), steps === 3);
  assert.equal(seen.has('c02_n129'), steps === 3);
  assert.equal(seen.has('c02_n133'), steps < 3);
  for (const id of ['c02_n074_mics', 'c02_n074_check', 'c02_n075', 'c02_n076_ticket'])
    assert.equal(seen.has(id), d9 === 3);
  assert.equal(seen.has('c02_n139_double'), d9 === 3);
  assert.equal(seen.has('c02_n139_blank'), d9 !== 3);
  assert(seen.has('c02_n140_yes') && seen.has('c02_n180_crunch'));
  assert.equal(seen.has('c02_n089'), steps < 2);
  assert(seen.has('c02_n092') && seen.has('c02_n095_turn'));
  assert.equal(id(), 'c02_n227');
  return save();
}

// The seventh night's decision controls the available actions, not just the wording.
const closedQuote = {
  chatgpt: 'c03_n245_returned', claude: 'c04_n205', gemini: 'c05_quote_gone',
  grok: 'c07_d21c_reminder', qwen: 'c08_n213_returned', doubao: 'c09_n236_draw'
};
for (const [original, option, closed, alt] of [
  ['c03_n245', 0, 'c03_n245_returned', 0], ['c03_n245', 2, 'c03_n245_returned', 1],
  ['c04_n191', 1, 'c04_quote_gone'], ['c05_n227', 0, 'c05_quote_gone'],
  ['c07_d21c_pre_02', 0, 'c07_d21c_reminder'], ['c08_n212', 0, 'c08_n213_returned'],
  ['c09_n241', 0, 'c09_n236_draw']
]) {
  const reply = nodes.get(closed);
  const effect = alt === undefined ? reply.effects : reply.choices[alt].effects;
  assert.deepEqual(effect, nodes.get(original).choices[option].effects, closed);
}
// The star chart is an attachment. The reply only discloses a time zone.
const starChart = {
  chatgpt: ['c03_n071', 'c03_n104'],
  claude: ['c04_n074', 'c04_n093'],
  gemini: ['c05_n081', 'c05_n083', 'c05_n110'],
  deepseek: ['c06_n078', 'c06_n097'],
  grok: ['c07_d16d_05', 'c07_d17c_01'],
  qwen: ['c08_n069', 'c08_n091']
};
for (const thread of Object.values(starChart)) {
  assert.match(nodes.get(thread[0]).text, /颗星/);
  assert.match(nodes.get(thread.at(-1)).text, /星图/);
  for (const id of thread) assert.doesNotMatch(nodes.get(id).text, /原件|寄信封|收件地址/, id);
}
// Test both considerate ways of handling invitations as well as both mass messages.
let checked = 0;
for (const d2 of [1, 2, 3]) for (const d7 of [1, 2]) for (const d9 of [1, 2, 3]) {
  const beforeRoute = common(d2, d7, d9);
  for (const route of routes) for (const withdraw of [true, false]) {
    load(beforeRoute);
    const [who] = route;
    const count = [d2 !== 3, d7 === 1, d9 !== 3, withdraw].filter(Boolean).length;
    const path = walk(routePicks(route, withdraw, d7 === 2), gates);
    const mail = starChart[who];
    if (mail) assert.deepEqual([...path].filter(k => mail.includes(k)), mail);
    assert.equal(path.has(route[4]), d7 === 2, who + ' / signature');
    if (closedQuote[who]) assert.equal(path.has(closedQuote[who]), d7 === 1, who + ' / already destroyed');
    const canSell = who === 'claude' || count >= 3;
    assert.equal(id(), canSell ? decision(who) : 'c11_b15_hold', [who, d2, d7, d9, withdraw].join('/'));
    for (const step of ['bus', 'sleep', 'consent', 'power', 'hands', 'cost', 'terms', 'check', 'risk', 'fallback'])
      assert.equal(path.has('c11_b15_' + step), canSell, who + '/' + step);
    assert.equal(path.has('c04_n260_rent'), who === 'claude');
    assert.equal(path.has('c11_b15_hesitate'), !canSell);
    if (!canSell) {
      const reason = d9 === 3 ? 'radio' : d2 === 3 ? 'lunch' : 'plan';
      assert(path.has('c11_b15_' + reason), who);
    } else {
      assert.deepEqual(buttons().map(b => b.disabled), [false, false]);
    }
    checked++;
  }
}
// Bai Li's test is shared. Signing skips the deferral's desk cleanup, never the test.
function checkStoryTest(path, sold) {
  const before = sold ? 'c04_n267_near' : 'c04_n274';
  const steps = [before, ...(sold ? ['c04_n267_list'] : []),
    'c04_n274_test', 'c04_n275', 'c04_n275_tail', 'c04_n275_first', 'c04_n275_chat'];
  const order = [...path];
  assert(order.includes(before));
  assert.deepEqual(order.slice(order.indexOf(before), order.indexOf(before) + steps.length), steps);
  assert.equal(path.has('c04_n268'), !sold);
  assert.equal(path.has('c04_n267_near'), sold);
  assert.equal(path.has('c04_n267_list'), sold);
}
for (const [steps, reason] of ['no_list', 'no_visit', 'no_price'].entries()) {
  const slot = common(1, 1, 1, steps);
  for (const route of routes) {
    load(slot);
    const path = walk(routePicks(route, true, false), gates);
    assert.equal(id(), 'c11_b15_hold');
    assert(path.has('c11_b15_' + reason));
    const withdrawal = ['c11_b15_no_visit', 'c11_b15_withdraw', 'c11_b15_send'];
    assert.deepEqual([...path].filter(k => withdrawal.includes(k)), steps === 1 ? withdrawal : []);
    if (route[0] === 'qwen') {
      assert.equal(path.has('c08_n213_pending'), steps === 1);
      assert.equal(path.has('c08_n213_move'), steps === 2);
      const next = walk({c11_b15_pages: steps === 1 ? 2 : 1}, ['c08_n255_radio']);
      assert.equal(next.has('c11_b15_two'), steps === 1);
      assert.equal(next.has('c11_b15_book'), steps !== 1);
      assert(next.has('c11_b15_toast') && next.has('c08_n255_toast'));
    }
    assert(!path.has('c11_b15_map'));
    assert(!path.has('c11_b15_hands') && !path.has('c04_n260_rent'));
    assert(!path.has('c11_b15_sleep') && !path.has('c11_b15_consent'));
    assert(!path.has('c11_b15_risk'));
    if (route[0] === 'claude') {
      const test = walk({}, ['c04_n276']);
      assert.equal(id(), 'c04_n276');
      checkStoryTest(test, false);
    }
    if (route[0] === 'doubao') assert(path.has('c09_n639_work') && !path.has('c09_n639_move'));
  }
}
for (const response of [1, 2]) {
  load(first);
  const path = walk({ c01_n066: 3, c02_n067: 3, c02_n075: response, c02_n222: 2 });
  assert.equal(path.has('c02_n075_reply'), response === 1);
  assert.equal(path.has('c02_n075_cancel'), response === 2);
  assert(path.has('c02_n076_ticket') && path.has('c02_bay_reask') && path.has('c02_be01_macro'));
  assert.equal(page.current().endingId, 'BE-01');
}
const kept = common(1, 2, 1);
const expired = walk({ ...routePicks(routes[1], true, true), c04_n191: 2 }, gates);
assert(expired.has('c04_quote_expired') && !expired.has('c04_n205') && !expired.has('c04_n200'));
assert.deepEqual([...expired].filter(k => ['c04_quote_expired', 'c04_n214', 'c04_n244', 'c04_n244_expired', 'c04_n245'].includes(k)),
  ['c04_quote_expired', 'c04_n214', 'c04_n244', 'c04_n244_expired', 'c04_n245']);
load(kept);
const refused = walk({ ...routePicks(routes[1], true, true), c04_n191: 1, c04_n200: 1 }, gates);
assert(refused.has('c04_n201') && refused.has('c04_n244') && !refused.has('c04_n244_expired'));
for (const route of routes) {
  load(kept);
  const path = walk(routePicks(route, true, true, true), ['c10_n001', 'c11_b15_table']);
  assert(path.has(route[4]));
  assert.equal(id(), 'c10_n001');
  const signing = walk({}, ['c10_s01_09']);
  const order = ['c10_s01_hand', 'c10_s01_04', 'c10_s01_05', 'c10_s01_copy'];
  assert.deepEqual([...signing].filter(k => order.includes(k)), order);
}
console.log(checked, 'trust paths, 21 incomplete sales, 7 exclusive decisions and BE-01 OK');

// The decision about the house must not purchase permission to ask her out.
// This particular route reaches the two options exactly two points short.
load(first);
walk({ c01_n210: 2, c02_n227: 2, c05_d19_menu: 2, c05_d19_think: 2 }, ['c04_n261']);
assert.equal(id(), 'c04_n261');
const beforeSale = save();
assert.equal(lastStats(beforeSale).affection.claude, 44);
for (const sale of [1, 2]) for (const invitation of [1, 2]) {
  load(beforeSale);
  pick(sale);
  assert.equal(lastStats(save()).affection.claude, 44);
  const path = walk({}, ['c04_n278_plain']);
  assert.equal(id(), 'c04_n278_plain');
  assert.equal(path.has('c04_n261_hold'), sale === 2);
  assert.equal(lastStats(save()).affection.claude, 44);
  pick(invitation);
  const after = walk({}, ['c04_n306']);
  assert.equal(id(), 'c04_n306');
  assert.equal(lastStats(save()).affection.claude, 46);
  assert.equal(after.has('c04_n283_split'), sale === 2);
  assert.deepEqual(buttons().map(b => b.disabled), [false, false]);
}

// Applause belongs to the live call or exactly one listen to the video reply.
load(first);
walk({}, ['c01_n151']);
const beforeWhaleCall = save();
for (const [video, together] of [[false, false], [true, true], [true, false]]) {
  load(beforeWhaleCall);
  const contact = walk({c01_n151: video ? 2 : 1}, ['c01_n176']);
  assert.equal(contact.has('c01_n154a'), !video);
  assert.equal(contact.has('c01_n154b_1'), video);
  assert.equal(buttons()[0].disabled, !video);
  const night = walk({c01_n176: together ? 1 : 2}, ['c01_n180']);
  assert.equal(night.has('c01_n177a'), together);
  assert.equal(night.has('c01_n179_video'), video && !together);
}
// Both margin notes and all signal probes lead to the same question. Each follow-up has its own
// later exchange, regardless of dinner, playback order or how the receipt
// was answered. A save before the question must not carry a previous reply.
{
  const probes = ['013_read', '013_mic', '013_count'];
  const replies = ['014_hello', '014_keep', '014_hands'];
  const callbacks = ['021_together', '029_keep', '031_once'];
  const topics = ['028_add', '028_admit', '028_remind'];
  const reactions = [['019a_read', '019a_edge', '019a_return'],
    ['018b_bead', '018b_voice', '018b_both'], ['018c_read', '018c_guess', '018c_three']];
  const keyOf = beat => 'c01_n' + beat;
  let tested = 0;
  const sameCosts = new Map();
  for (const margin of [1, 2]) for (const [i, probe] of probes.entries()) {
    load(first);
    const start = walk({c01_p04_hand: margin, c01_n013c: i+1}, ['c01_n014_ask']);
    const sequence = ['010_seek', '011a', probe, '014_stop', '014_tick', '014_turn', '014_self', '014_wait', '014_if'].map(keyOf);
    assert.deepEqual([...start].filter(k => sequence.includes(k)), sequence);
    assert.equal(id(), 'c01_n014_ask');
    const question = save();
    for (const [j, answer] of replies.entries()) {
      load(question);
      const reply = walk({c01_n014_ask: j+1}, ['c01_n016']);
      assert.deepEqual([...reply].filter(k => replies.map(keyOf).includes(k)), [keyOf(answer)]);
      assert(reply.has('c01_n014_cancel'));
      const atDinner = save();
      for (const [k, [action, a, b]] of reactions.entries()) {
        for (const react of [1, 2]) for (const replay of [1, 2])
        for (const topic of [1, 2, 3]) for (const receipt of [1, 2]) {
          load(atDinner);
          const path = walk({c01_n016: k+1, [keyOf(action)]: react, c01_n023: replay,
            c01_n028_pick: topic, c01_n028_wait: receipt}, ['c01_n039a']);
          assert.equal(id(), 'c01_n039a');
          const order = [action, react === 1 ? a : b, '021', '028_at_once', '028_pardon',
            '028_upgrade', '028_better', '028_pick', topics[topic-1], '028_human', '028_memory', '028_note',
            '028_empty', '028_back', '028_wait', receipt === 1 ? '028_voice' : '028_hand',
            '028_answer', '028_my_answer', '028_yes', '028_home', '030',
            '031_copy', '031_risk', '032_world', '032_one', '038_find'].map(keyOf);
          assert.deepEqual([...path].filter(k => order.includes(k)), order);
          assert(!path.has(keyOf(react === 1 ? b : a)));
          assert.deepEqual(callbacks.filter(beat => path.has(keyOf(beat))), [callbacks[j]]);
          assert.deepEqual(topics.filter(beat => path.has(keyOf(beat))), [topics[topic-1]]);
          const {flags, ...costs} = lastStats(save());
          assert.equal(flags.includes('flag_c01_hand_free'), margin === 2);
          assert.equal(flags.includes('flag_c01_second_place'), topic === 3);
          // Dinner and case/port order still give their original affection.
          // Curiosity and the way the protagonist reacts carry no extra price.
          const basis = [k, replay].join('/');
          if (!sameCosts.has(basis)) sameCosts.set(basis, costs);
          assert.deepEqual(costs, sameCosts.get(basis));
          tested++;
        }
      }
    }
  }
  assert.equal(tested, 1296);
  assert.equal(sameCosts.size, 6);
  // Return to the same question for each selection. Only the code question
  // plants the reminder that can pay off when he compares the lunch orders.
  load(first);
  walk({}, ['c01_n028_pick']);
  const beforeTopic = save();
  for (const topic of [3, 2, 1]) {
    load(beforeTopic);
    const path = walk({c01_n028_pick: topic}, ['c01_n118']);
    assert.equal(id(), 'c01_n118');
    const follows = [topics[topic-1], '046_obey', '046_no', '046_sir', '046_yes', '117',
      ...(topic === 3 ? ['117_board', '117_own'] : [])].map(keyOf);
    assert.deepEqual([...path].filter(k => follows.includes(k)), follows);
    for (const beat of ['117_board', '117_own']) assert.equal(path.has(keyOf(beat)), topic === 3);
  }
  console.log(tested, 'awakening, dinner, questions, receipt and morning paths OK');
}
// Day 1's fear and meal become specific memories only after a real restart.
const food = ['noodle', 'takeout', 'powder'];
for (const [i, meal] of food.entries()) {
  load(first);
  const openings = walk({ c01_n016: i + 1, c01_n045_note: i === 1 ? 2 : 1 }, ['c02_n227']);
  assert.equal(openings.has('c01_n159_spoon'), i === 1);
  const beats = ['c01_n031_same', 'c01_n031b', 'c01_n031_sent', 'c01_n040_note',
    'c01_n040a', 'c01_n040_replay', 'c01_n144', 'c01_n148', 'c01_n151',
    'c01_n185_after', 'c02_n157_call', 'c02_n157_rice', 'c02_n157_dinner'];
  assert.deepEqual([...openings].filter(key => beats.includes(key)), beats);
  const invited = save();
  for (const route of [routes[1], routes[3]]) {
    const prefix = route[0] === 'claude' ? 'c04_reboot_' : 'c11_b16_reboot_';
    load(invited);
    walk(routePicks(route, true, false), [decision(route[0])]);
    assert.equal(id(), decision(route[0]));
    const contract = save();
    for (const answer of [1, 2]) {
      load(contract);
      pick(answer);
      const path = walk({[route[5]]: 2}, [prefix+'ask']);
      if (answer === 2) {
        assert(page.current().endingId);
        assert(![...path].some(k => k.includes('_reboot_')));
        continue;
      }
      assert.equal(id(), prefix+'ask');
      const ready = save();
      page.advance();
      assert.equal(id(), prefix+meal);
      page.button('undo');
      assert.equal(save(), ready);
      load(ready);
      const heard = walk({}, [prefix+'votes']);
      assert.equal(id(), prefix+'votes');
      assert.deepEqual([...heard].filter(k => food.some(dish => k === prefix+dish)), [prefix+meal]);
      assert(heard.has(prefix+'askme'));
    }
  }
}
console.log('Both invitations at the housing boundary and three dinner memories on both restart paths OK');

// Test the actual menu after returning from the additional letter, including the
// cases where the lead did not take the test or tested but did not apply.
const ballots = {
  claude:   { two: 'c04_vote_two', three: 'c04_n537', list: 'c04_vote_names', yes: 'c04_vote_whale_done' },
  gemini:   { three: 'c05_l194', list: 'c05_l_pick', yes: 'c05_l_whale_done' },
  geminiF:  { three: 'c05_f230', list: 'c05_f_pick', yes: 'c05_f_whale_done' },
  grok:     { two: 'c07_lm18_sty08', three: 'c07_lm18_app08', list: 'c07_lm18_pick', yes: 'c07_te_confirmed' },
  grokF:    { two: 'c07_fm18_sty08', three: 'c07_fm18_app08', list: 'c07_fm18_pick', yes: 'c07_fe_confirmed' },
  doubao:   { two: 'c09_n590_two', three: 'c09_n590_three', list: 'c09_n590_pick', yes: 'c09_n590_confirmed' },
  doubaoF:  { two: 'c09_n948_two', three: 'c09_n948_three', list: 'c09_n948_pick', yes: 'c09_n948_confirmed' }
};
let menus = 0, outcomes = 0;
function checkBallot(who, friends, slot, sold, application, picks) {
  const ballot = ballots[who + (friends ? 'F' : '')] ?? ballots[who];
  const prefix = friends ? 'c07_f' : 'c07_l';
  const tested = application !== 'skip';
  const applied = application === 'apply';
  const three = who === 'claude' ? sold : applied;
  const entry = three ? ballot.three : ballot.two;
  load(slot);
  const path = walk({
    ...picks,
    [friends ? 'c07_f25b_ret_03' : 'c07_l25b_ret_04']: tested ? 1 : 2,
    [prefix + '28_mk_01']: tested ? 1 : 3, [prefix + '30a_02']: applied ? 1 : 2,
    [friends ? 'c09_n794' : 'c09_n451']: tested ? 1 : 2,
    [friends ? 'c09_n935' : 'c09_n578']: applied ? 1 : 2,
    c11_d30_vote: 1
  }, [entry]);
  const context = [who, friends, sold, application].join('/');
  assert.equal(id(), entry, context);
  const extra = sold && who !== 'claude';
  assert.equal(path.has('c11_d30_other'), extra, context);
  assert.equal(path.has('c11_d30_three'), extra && three, context);
  assert.equal(path.has('c11_d30_two'), extra && !three, context);
  assert.equal(buttons().length, three ? 2 : 3);
  assert(buttons().every(b => !b.disabled));
  assert.match(page.current().choices.at(-1).label, /不提名/);
  const menu = save();
  if (three) {
    assert(!page.current().choices[0].effects);
    pick(1);
    assert.equal(id(), ballot.list);
    page.button('undo');
    assert.equal(save(), menu);
    pick(1);
  }
  menus++;
  const list = save();
  const candidates = ['deepseek', 'qwen'];
  if (three) candidates.push(who);
  const slots = candidates.map(person => page.current().choices.findIndex(c =>
    c.label.includes(bundle.manifest.characters[person].displayName)));
  assert.deepEqual([...slots].sort(), three ? [0, 1, 2] : [0, 1], context);
  assert(buttons().every(b => !b.disabled));
  for (const person of [...candidates, null]) {
    const index = person ? slots[candidates.indexOf(person)] + 1 : three ? 2 : 3;
    const canWithdraw = person === who && (who === 'grok' || (who === 'gemini' && !friends));
    for (const response of canWithdraw ? [1, 2] : [1]) {
      load(person ? list : menu);
      if (person === 'deepseek') assert(!page.current().choices[index - 1].effects);
      pick(index);
      const sequence = walk({ c05_l_reply: response, [prefix + 'm18_ask']: response });
      assert.equal(sequence.has(ballot.yes), person === 'deepseek', context);
      if (person === 'deepseek') {
        const ids = [...sequence];
        const reply = ids[ids.indexOf(ballot.yes) - 1];
        assert.equal(nodes.get(reply).speaker, 'deepseek');
        assert(!sequence.has('c05_fe_b002') && !sequence.has('c09_n953'));
      }
      if (canWithdraw) {
        const withdrew = who === 'gemini' ? 'c05_te_b001' : friends ? 'c07_fe_withdraw' : 'c07_te_sty01';
        assert.equal(sequence.has(withdrew), response === 2, context);
        if (who === 'gemini' && response === 2) {
          assert(sequence.has('c05_te_b002_chair') && sequence.has('c05_te_b002_wait'));
          assert.equal(sequence.has('c05_te_b002_poem'), sold, context);
        }
        if (who === 'grok' && !friends && response === 1) {
          assert.equal(sequence.has('c07_te_ind06_poem'), sold, context);
        }
      }
      if (who === 'claude') {
        assert.equal(sequence.has('c04_vote_whale_tea'), person === 'deepseek', context);
        assert.equal(sequence.has('c04_n542_book'), person === 'qwen', context);
        assert.equal(sequence.has('c04_vote_whale_next_poem'), sold && person === 'deepseek', context);
        assert.equal(sequence.has('c04_n542_reply_poem'), sold && person === 'qwen', context);
        assert.equal(sequence.has('c04_n544_breath'), !person, context);
      }
      if (friends && who === 'doubao') assert.equal(sequence.has('c09_n951_manual'), person === who, context);
      assert(page.current().endingId.startsWith((friends ? 'FE-' : 'TE-') + who), [context, person, page.current().endingId].join('/'));
      outcomes++;
    }
  }
}

// The batch, manual and shared checks all leave a piece for later.
for (const speed of [1, 2, 3]) for (const friends of [true, false]) {
  load(first);
  const doubao = routes.find(r => r[0] === 'doubao');
  const path = walk({
    ...routePicks(doubao, true, false), c01_n210: 1, c02_n119: speed,
    c02_n222: 1, c09_n262: friends ? 2 : 1
  }, [friends ? 'c09_n648' : 'c09_n301'], 'doubao');
  assert.equal(path.has('c02_n121'), speed === 1);
  assert.equal(path.has('c02_n124'), speed === 2);
  assert.equal(path.has('c02_n119_clone'), speed === 3);
  assert(path.has('c02_n118') && path.has('c02_n137'));
  for (const n of friends ? ['c09_n646', 'c09_n647'] : ['c09_n299', 'c09_n300']) {
    assert(path.has(n), n);
    assert.doesNotMatch(nodes.get(n).text, /迟到|晚到|十分钟/);
  }
}

// The two ways of folding the note survive a save, including on the lover route.
{
  load(first);
  const claude = routes.find(r => r[0] === 'claude');
  walk({ ...routePicks(claude, true, false), c04_n261: 2, c04_n306: 1 }, ['c04_n345'], 'claude');
  assert.equal(id(), 'c04_n345');
  const sleeve = save();
  for (const fold of [1, 2]) {
    load(sleeve);
    pick(fold);
    walk({}, ['c04_n441'], 'claude');
    assert.equal(id(), 'c04_n441');
    const tea = save();
    for (const action of [1, 2]) {
      load(tea);
      pick(action);
      const path = walk({}, ['c04_n448']);
      assert.equal(path.has('c04_n443_tea'), action === 1 && fold === 1);
      assert.equal(path.has('c04_n443_line'), action === 1 && fold === 2);
      assert.equal(path.has('c04_n445'), action === 2);
    }
  }
}

// All seven actions work after choosing friendship. A private couple can play
// the calendar game too, without a retroactive public announcement.
for (const friends of [true, false]) {
  load(first);
  walk({ ...routePicks(routes[1], true, false), c04_n261: 2, c04_n306: friends ? 2 : 1 },
    ['c04_n323'], 'claude');
  assert.equal(id(), 'c04_n323');
  const beforePoem = save();
  for (const fold of [1, 2]) {
    load(beforePoem);
    const path = walk({
      c04_n323: 1, c04_n331_proof: 1, c04_n331: 2, c04_n345: fold,
      c04_n412: 1, c04_n431_quiet: 1, c04_n441: 1, c04_n450: 1
    }, ['c04_n455'], 'claude');
    assert.equal(id(), 'c04_n455');
    for (const step of ['324_read', '324_mark', '331_proof', '331_toast', '452_reader'])
      assert.equal(path.has('c04_n' + step), friends, step);
    for (const step of ['413', '416', '431_quiet', '431_check', '442', '451'])
      assert(path.has('c04_n' + step), step);
    assert.equal(path.has('c04_n347_reader'), friends && fold === 1);
    assert.equal(path.has('c04_n443_tea'), fold === 1);
    assert.equal(path.has('c04_n443_line'), fold === 2);
    assert.equal(path.has('c04_n452'), !friends);
    assert(!path.has('c04_n431') && !path.has('c04_n332'));
    const { flags } = lastStats(save());
    assert.equal(flags.includes('flag_c04_lover'), !friends);
    assert(!flags.includes('flag_c04_public_couple'));
  }
}

// Publishing a photograph and announcing a relationship are separate choices.
{
  load(first);
  const gemini = routes.find(r => r[0] === 'gemini');
  walk({ ...routePicks(gemini, true, false), c11_b15_decide: 2, c05_n316: 1 }, ['c05_l051'], 'gemini');
  assert.equal(id(), 'c05_l051');
  const together = save();
  for (const visibility of [1, 2]) for (const photo of [1, 2]) {
    load(together);
    pick(visibility);
    const at = visibility === 1 ? 'c05_l147' : 'c05_l147_secret';
    const path = walk({ c05_l059: photo, c05_l065: photo }, [at], 'gemini');
    assert.equal(id(), at);
    assert.equal(path.has('c05_l064_secret'), visibility === 2);
    assert.equal(path.has('c05_l068_secret'), visibility === 2 && photo === 2);
    assert.equal(path.has('c05_lc011'), photo === 1);
    assert.equal(path.has('c05_ls011'), photo === 2);
    for (const beat of ['c05_l138', 'c05_l139', 'c05_l146']) {
      assert.equal(path.has(beat), visibility === 1);
      assert.equal(path.has(beat + '_secret'), visibility === 2);
    }
    assert.deepEqual(buttons().map(b => b.disabled), [false, false]);
    const dinner = save();
    for (const action of [1, 2]) {
      load(dinner);
      pick(action);
      const reply = walk({}, ['c05_l152']);
      assert.equal(id(), 'c05_l152');
      assert.equal(reply.has('c05_l149'), action === 1 && visibility === 1);
      assert.equal(reply.has('c05_l151'), action === 2);
      const privateReply = ['note', 'reply', 'tap', 'after', 'ask', 'agree'].map(k => 'c05_l147_' + k);
      assert.deepEqual([...reply].filter(k => privateReply.includes(k)),
        action === 1 && visibility === 2 ? privateReply : []);
      assert.deepEqual(lastStats(save()).flags, lastStats(dinner).flags);
    }
  }
}
console.log('Folded notes and private or public dinner callbacks with reload OK');

// The private question comes only after the table clears. Neither answer makes it public.
for (const visibility of [1, 2]) for (const reply of [1, 2]) {
  load(first);
  const path = walk({
    ...routePicks(routes[0], true, false), c03_n332: 1, c03_n345: visibility,
    c11_b15_decide: 2, c03_n503: reply, c03_n508_ask: reply
  }, ['c03_n508_listen'], 'chatgpt');
  assert.equal(id(), 'c03_n508_listen');
  assert.equal(path.has('c03_n503'), visibility === 1);
  assert.equal(path.has('c03_n504'), visibility === 1 && reply === 1);
  assert.equal(path.has('c03_n506'), visibility === 2 || reply === 2);
  assert.equal(path.has('c03_n508_ask'), visibility === 2);
  assert.equal(path.has('c03_n508_together'), visibility === 2 && reply === 1);
  assert.equal(path.has('c03_n508_secret'), visibility === 2 && reply === 2);
  assert.equal(lastStats(save()).flags.includes('flag_c03_public'), visibility === 1);
  const tomorrow = walk({}, ['c03_n532'], 'chatgpt');
  assert.equal(id(), 'c03_n532');
  assert.equal(tomorrow.has('c03_n532_glance'), visibility === 2 && reply === 1);
  assert.equal(lastStats(save()).flags.includes('flag_c03_public'), visibility === 1);
}
// Going public on day 22 unlocks the stamp but does not award it.
load(first);
const grok = routes.find(r => r[0] === 'grok');
walk({ ...routePicks(grok, true, false), c07_d21d_confess: 1 }, ['c07_l22a_04'], 'grok');
assert.equal(id(), 'c07_l22a_04');
const breakfast = save();
for (const visibility of [1, 2]) for (const tested of [true, false]) {
  load(breakfast);
  pick(visibility);
  const days = walk({ c11_b15_decide: 2, c07_l25b_ret_04: tested ? 1 : 2 }, ['c07_l28b_03'], 'grok');
  for (const beat of ['l22b_x_03', 'l22b_x_04', 'l27b_p2_02', 'l27b_p2_03'])
    assert.equal(days.has('c07_' + beat), visibility === 1);
  for (const beat of ['l22b_stars', 'l22b_sky', 'l27b_sauce', 'l27b_oyster'])
    assert.equal(days.has('c07_' + beat), visibility === 2);
  assert(days.has('c07_l22b_story') && days.has('c07_l22b_return'));
  assert.equal(id(), 'c07_l28b_03');
  assert.equal(buttons()[0].disabled, visibility === 2);
  const calendar = save();
  if (visibility === 1) {
    pick(1);
    assert.equal(id(), 'c07_l28b_a1');
    page.button('undo');
    assert.equal(save(), calendar);
  }
  for (const choice of visibility === 1 ? [1, 2] : [2]) {
    load(calendar);
    pick(choice);
    const night = walk({}, ['c07_l28_mk_01']);
    assert.equal(id(), 'c07_l28_mk_01');
    const stamped = choice === 1;
    assert.equal(night.has('c07_l28b_a1'), stamped);
    assert.equal(night.has('c07_l28b_b1'), !stamped);
    const afterDinner = save();
    for (const test of tested ? [1, 2, 3] : [2, 3]) {
      load(afterDinner);
      pick(test);
      const morning = walk({}, ['c07_l29a_06']);
      assert.equal(morning.has('c07_l29a_03'), stamped);
      assert.equal(morning.has('c07_l29a_03_private'), !stamped);
      assert(morning.has('c07_l29a_04'));
      assert.equal(id(), 'c07_l29a_06');
    }
  }
}

console.log('Grok: public and private callbacks across 15 calendar and retest paths with undo and reload OK');

// The date remembers the actual visit, even if the player did not make
// a promise about the blanket. Both phone replies meet before going home.
for (const visit of [1, 2]) {
  load(kept);
  const path = walk({
    ...routePicks(grok, true, true), c07_d17c_04: visit, c07_d18d_01: visit, c07_d20b_07: 2,
    c07_d21d_confess: 1, c11_b15_decide: 2
  }, ['c07_l24a_04']);
  assert.equal(id(), 'c07_l24a_04');
  const scenes = ['c07_d18e_x_01', 'c07_d18e_01', 'c07_d18e_02'];
  assert.deepEqual([...path].filter(k => scenes.includes(k)), scenes);
  assert.equal(path.has('c07_l23b_x_02'), visit === 1);
  assert.equal(path.has('c07_l23b_saved'), visit === 2);
}
// A pass in either session permits a tour. Skipping both keeps the shoot local.
for (const monday of [1, 2]) {
  load(kept);
  walk({...routePicks(grok, true, true), c11_b15_decide: 2, c07_f25b_ret_03: monday}, ['c07_f28_mk_01']);
  assert.equal(id(), 'c07_f28_mk_01');
  const before = save();
  assert.equal(buttons()[0].disabled, monday === 2);
  for (const thursday of monday === 1 ? [1, 2, 3] : [2, 3]) {
    load(before);
    pick(thursday);
    const path = walk({}, ['c07_f29a_03']);
    const passed = monday === 1 || thursday === 2;
    assert.equal(path.has('c07_f28_mkb_back'), thursday === 2);
    assert.equal(path.has('c07_f29a_x_04'), passed);
    assert.equal(path.has('c07_f29a_local'), !passed);
  }
}
console.log('Grok: both street meetings, both blanket memories and five tour eligibility paths OK');

// Replay the same decision across both relationships. Neither the move nor the nomination
// may change which personal story resumes. Rewind must remove the contract itself.
for (const route of routes) for (const friends of [true, false]) {
  const [who, , , , , relation] = route;
  const wenhu = who === 'claude';
  load(first);
  const picks = {
    c01_p04_hand: friends ? 1 : 2, c05_n268: friends ? 2 : 1,
    c06_n280: friends ? 1 : 2, c07_d16a_04: friends ? 1 : 2, c08_n025: friends ? 1 : 2,
    ...routePicks(route, true, false), c01_n066: 1, c01_n210: 1, c02_n029: 1,
    c02_n067: 1, c02_n081: 1, c02_n128: 1, c02_n222: 1, [relation]: friends ? 2 : 1
  };
  const before = walk(picks, gates, who);
  if (who === 'grok') {
    assert.equal(before.has('c07_d16a_echo'), friends);
    assert.equal(before.has('c07_d16a_fingers'), !friends);
  }
  if (who === 'qwen') {
    assert.equal(before.has('c08_n036_card'), friends);
    assert.equal(before.has('c08_n047_more'), !friends);
  }
  assert.equal(id(), decision(who));
  pick(1);
  const signed = save();
  page.button('undo');
  assert.equal(id(), decision(who));
  pick(2);
  const deferred = save();
  for (const outcome of ['defer', 'other', 'wenhu']) {
    const sold = outcome !== 'defer', nominate = outcome === 'wenhu';
    load(sold ? signed : deferred);
    const gift = nominate ? 2 : 1;
    const poem = friends ? 3 - gift : gift;
    const finish = {
      c11_b16_count: gift, c11_b17_book: poem, c04_n464: gift, c03_n712: gift,
      c05_l019: gift, c05_f019: gift, c05_l174: 2, c05_f209: 2,
      c06_n780: gift, c08_d30_05_x3: gift, c08_fd30_05_x3: gift,
      c09_n335_sign: gift, c09_n686_sign: gift, c09_n634: sold ? 2 : 1,
      ...picks, c11_d30_vote: nominate ? 2 : 1, c04_n537: nominate ? 1 : 2,
      c04_vote_names: 3, c04_vote_two: 3,
      c07_l30a_02: 1, c07_f30a_02: 2
    };
    const path = walk(finish);
    const reached = (key, expected) =>
      assert.equal(path.has(key), expected, [who, friends, outcome, key].join('/'));
    reached('c04_n464_wall', wenhu && sold && gift === 1);
    reached('c11_b17_window', !wenhu && sold && gift === 1);
    reached('c11_b17_pad', !wenhu && sold && gift === 2);
    reached('c11_d30_break', !wenhu && sold && poem === 1);
    reached('c11_d30_lights', !wenhu && sold && poem === 2);
    if (who === 'chatgpt' && friends) {
      reached('c03_n722', gift === 1);
      reached('c03_n722_bump', gift === 2);
    }
    if (who === 'gemini') {
      reached('c05_n303_crisp', !friends);
      reached(friends ? 'c05_f177_echo' : 'c05_l177_echo', gift === 2);
    }
    if (who === 'deepseek') {
      reached('c06_n296_pocket', !friends);
      reached('c06_n787_blue', !friends && gift === 1);
      reached('c06_n787', !friends && gift === 2);
    }
    if (who === 'doubao') {
      const sign = friends ? 'c09_n696_' : 'c09_n345_';
      reached(sign + 'see', gift === 1);
      reached(sign + 'toast', gift === 2);
    }
    if (who === 'qwen') {
      const letter = friends ? 'c08_fd30_' : 'c08_d30_';
      reached(letter + '08_fix', gift === 1);
      reached(letter + '09_tea', gift === 2);
      reached('c08_l_008_free', !friends);
      assert(!path.has('c11_b15_toast') && !path.has('c08_n255_toast'));
      assert(path.has('c08_n255_record'));
      const dinner = ['c08_d30_05_timer', 'c08_d30_05_dinner', 'c08_d30_05_meal', 'c08_d30_06'];
      assert.deepEqual([...path].filter(k => dinner.includes(k)), friends ? [] : dinner);
      assert.equal(path.has('c08_fe_01_letter'), friends && path.has('c08_fe_01'));
    }
    for (const step of (wenhu
      ? ['c04_n264_key', 'c04_n267_near', 'c04_n457', 'c04_n458_ink', 'c04_n463',
        'c04_n464_keys', 'c04_n471', 'c04_n474', 'c04_n519']
      : ['c11_b15_near', 'c11_b16_keys', 'c11_b16_seven', 'c11_b16_fit',
        'c11_b17_first', 'c11_b17_verse', 'c11_b17_back', 'c11_b17_line',
        'c11_b17_pass', 'c11_d30_letter'])) {
      assert.equal(path.has(step), sold, who + '/' + outcome + '/' + step);
    }
    if (who === 'doubao') {
      const prefix = friends ? 'c09_n640_' : 'c09_n293_';
      assert.equal(path.has(prefix + 'boxes'), sold);
      assert.equal(path.has(prefix + 'pages'), !sold);
    }
    if (wenhu) {
      checkStoryTest(path, sold);
      assert.equal(path.has('c04_n264_sit'), sold);
      assert.equal(path.has('c04_n265_count'), sold);
      assert.equal(path.has('c04_n492_pair'), !sold);
      assert.equal(path.has('c04_n492_group'), !sold);
      assert(path.has('c04_n517_notes') && path.has('c04_n517_board'));
      const drawing = ['c04_n408_street', 'c04_n517_street', 'c04_n517_board'];
      assert.deepEqual([...path].filter(id => drawing.includes(id)), drawing);
      assert.equal(path.has('c04_n561'), !friends && !nominate);
    }
    if (who === 'gemini') {
      const names = friends ? 'c05_f214_' : 'c05_l179_';
      assert.equal(path.has(names + 'four'), sold);
      assert.equal(path.has(names + 'three'), !sold);
      assert.equal(path.has('c11_d30_three'), sold);
    }
    assert.equal(path.has(wenhu ? 'c04_n540' : 'c11_d30_free'), nominate);
    assert.equal(path.has('c11_d30_close'), !wenhu && nominate);
    assert.equal(path.has('c11_d30_home'), !wenhu && nominate);
    assert.equal(path.has('c10_n001'), false);
    const ending = page.current().endingId;
    assert(ending.startsWith((friends ? 'FE-' : 'TE-') + who), [who, friends, outcome, ending].join('/'));
    if (who === 'qwen' && !friends && !nominate) {
      for (const choice of [2, 3]) {
        load(sold ? signed : deferred);
        const branch = walk({ ...finish, c08_d30_sel: choice });
        assert(branch.has('c08_d30_sel'));
        assert.equal(branch.has('c08_lds_envy'), choice === 2);
        assert.equal(branch.has('c08_lds_hold'), choice === 2);
        assert(branch.has('c08_tes_02'));
      }
    }
    if (who === 'chatgpt' || wenhu) {
      const menu = !wenhu ? 'c03_n801' : nominate ? 'c04_n540_together' : 'c04_n557_together';
      const firstScene = !wenhu ? 'c03_n802' : nominate ? 'c04_n550' : 'c04_n558';
      const secondScene = !wenhu ? 'c03_n803_hosts' : nominate ? 'c04_n551_both' : 'c04_n560_warm';
      const friendScene = !wenhu ? 'c03_n816' : nominate ? 'c04_n555' : 'c04_n563';
      const promise = wenhu ? 'c04_n331' : 'c03_n345';
      assert.equal(path.has(menu), !friends);
      assert.equal(path.has(friendScene), friends);
      assert.equal(path.has(firstScene), !friends);
      assert(!path.has(secondScene));
      if (friends) {
        assert.deepEqual(nodes.get(friendScene).effects, {sanity: 2});
      } else {
        for (const visibility of [1, 2]) {
          load(sold ? signed : deferred);
          const later = walk({...finish, [promise]: visibility, [menu]: 2});
          assert(later.has(promise) && later.has(menu) && later.has(secondScene));
          assert(!later.has(friendScene) && !later.has(firstScene));
          if (wenhu && !nominate) assert(later.has('c04_n560_palm') && !later.has('c04_n561'));
          assert.equal(later.has(wenhu ? 'c04_n332' : 'c03_n346'), visibility === 1);
          if (wenhu) assert.equal(later.has('c04_n333_name'), visibility === 1);
          else {
            assert.equal(later.has('c03_n402'), visibility === 1);
            assert.equal(later.has('c03_n402_private'), visibility === 2);
          }
          assert.equal(page.current().endingId, ending);
          if (wenhu && nominate) assert(later.has('c04_n552_cost') && later.has('c04_n552_tea'));
        }
      }
    }
  }
  if (ballots[who]) {
    const modes = ['grok', 'doubao'].includes(who) ? ['skip', 'hold', 'apply'] : ['apply'];
    for (const mode of modes) {
      checkBallot(who, friends, signed, true, mode, picks);
      checkBallot(who, friends, deferred, false, mode, picks);
    }
  }
}
console.log('42 end-to-end sale, deferral and nomination outcomes with save/load and undo OK');
console.log(menus, 'application menus and', outcomes, 'nomination outcomes OK');

// Day 11 has two open actions below 68. The exact threshold is tested
// using an in-memory save because ordinary paths skip from 67 to 70.
for (const compute of [62, 67, 68, 72]) {
  load(first);
  walk({}, ['c02_n119']);
  const slot = JSON.parse(save());
  slot.turns.findLast(turn => turn.stats).stats.compute = compute;
  const start = JSON.stringify(slot);
  for (const action of [1, 2, 3]) {
    load(start);
    assert.deepEqual(buttons().map(b => b.disabled), [compute < 68, false, false]);
    if (action === 1 && compute < 68) continue;
    const expected = lastStats(start);
    expected.affection.doubao += action === 1 ? 3 : 2;
    if (action === 1) {
      expected.affection.claude++;
      expected.sanity = Math.min(100, expected.sanity + 1);
      expected.compute++;
    }
    pick(action);
    walk({}, ['c02_n126']);
    assert.equal(id(), 'c02_n126');
    assert.deepEqual(lastStats(save()), expected);
  }
}
// Friday's assistant has two ways in. A private reply must follow each name.
const invitation = common(1, 1, 1);
for (const [i, group] of [
  ['book', 'light', 'ds'], ['photo', 'radio', 'comic'], ['tea', 'project']
].entries()) for (const [j, kind] of group.entries()) {
  load(invitation);
  pick(i + 1);
  const chapter = ['book', 'light', 'photo', 'ds', 'radio', 'tea', 'comic'].indexOf(kind);
  const route = routes[kind === 'project' ? 1 : chapter];
  const recipient = bundle.manifest.characters[route[0]].displayName;
  assert(page.current().choices[j].label.includes(recipient));
  pick(j + 1);
  const end = bundle.manifest.chapters.find(c => c.id.endsWith('_' + route[0])).entryNode;
  const reply = [...walk({}, [end])];
  assert.equal(id(), end);
  assert.deepEqual(reply.slice(0, 3), ['name', 'room', '1'].map(s => 'c02_invite_' + kind + '_' + s));
  assert.equal(nodes.get(reply[2]).speaker, route[0]);
  if (kind === 'light' || kind === 'project') {
    const date = walk({}, ['c04_n035'], 'claude');
    assert.equal(id(), 'c04_n035');
    assert.equal(date.has('c04_n034_project'), kind === 'project');
  }
}
console.log('Four compute boundaries and all eight private invitations OK');
for (const d2 of [1, 3]) for (const d7 of [1, 2]) for (const d9 of [1, 2, 3]) {
  load(first);
  const path = walk({ c01_n066: d2, c01_n210: d7, c02_n024: d7, c02_n067: d9 }, ['c02_n221']);
  assert.equal(path.has('c02_n028_bean'), d7 === 2);
  assert.equal(path.has('c02_bay_reask'), d9 === 3);
  assert.equal(path.has('c02_bay_tune_yes'), d9 === 3);
  assert.equal(path.has('c02_bay_book'), d9 !== 3);
  assert.equal(path.has('c02_bay_together'), d9 !== 3);
  assert.equal(path.has('c02_bay_right'), d9 !== 3);
  assert.equal(path.has('c02_bay_eight') && path.has('c02_bay_nine'), d9 === 1);
  assert.equal(path.has('c02_bay_half') && path.has('c02_bay_late'), d9 === 2);
  const before = save(), quote = d7 === 2, spam = d2 === 3 && d9 === 3;
  page.advance();
  if (spam) {
    assert.equal(id(), 'c02_n222');
    assert.deepEqual(buttons().map(b => b.disabled), [false, false]);
    assert.match(page.current().choices[1].tag, /选定即提前结束/);
    const warning = save();
    pick(2);
    assert.deepEqual([...walk({})], [
      'send', 'door', 'count', 'show', 'three', 'old', 'macro', 'stove', 'table', 'tea'
    ].map(s => 'c02_be01_' + s));
    assert.equal(id(), 'c02_be01_noodles');
    assert.equal(page.current().endingId, 'BE-01');
    assert.equal(page.current().metaEffect, 'doubao_spam');
    load(warning);
    pick(1);
    assert.equal(id(), 'c02_n223');
    page.advance();
  }
  if (quote) {
    assert.equal(id(), 'c02_n225');
    page.advance();
  }
  assert.equal(id(), 'c02_n221_single');
  const after = save();
  page.button('undo');
  assert.equal(id(), quote ? 'c02_n225' : spam ? 'c02_n223' : 'c02_n221');
  assert.deepEqual(lastStats(save()), lastStats(before));
  load(after);
  assert.equal(id(), 'c02_n221_single');
  page.advance();
  assert.equal(id(), 'c02_n227');
  const expected = lastStats(before);
  expected.sanity = Math.min(100, expected.sanity + 1);
  assert.deepEqual(lastStats(save()), expected);
}

// Check both ordinary options and prompt replies after restoring the later scene.
for (const [route, choice, fork, yes, no, join] of [
  [routes[1], 'c04_n383', 'c04_n411', 'c04_n411_wait', 'c04_n411_clock', 'c04_n412'],
  [routes[6], 'c09_n015', 'c09_n036_bag', 'c09_n036_hire', 'c09_n036_seat', 'c09_n039']
]) {
  const start = common(1, 1, 1);
  walk({ ...routePicks(route, true, false), [route[5]]: 1 }, [choice], route[0]);
  assert.equal(id(), choice);
  const option = save();
  for (const number of [1, 2]) {
    load(option);
    pick(number);
    const lead = walk({}, [fork]);
    if (route[0] === 'doubao') assert(lead.has('c09_n036_read'));
    assert.equal(id(), fork);
    const atFork = save();
    load(start);
    load(atFork);
    const path = walk({}, [join]);
    assert.equal(id(), join);
    assert.equal(path.has(yes), number === 1);
    assert.equal(path.has(no), number === 2);
  }
}
console.log('12 invitation states, three radio paths, tea and shift memories after save/load OK');

// The picture is the same. What the player saw, and the last line in the book,
// depend on where they stood, independently of the relationship and the critique.
for (const friends of [true, false]) for (const card of [true, false]) {
  load(invitation);
  const suffix = card ? '' : '_shield';
  const menu = (friends ? 'c05_f134' : 'c05_l103') + suffix;
  const picks = {
    ...routePicks(routes[2], true, false), c05_n177: card ? 1 : 2,
    c05_n316: friends ? 2 : 1, c11_b15_decide: 2
  };
  walk(picks, [menu], 'gemini');
  assert.equal(id(), menu);
  assert.deepEqual(buttons().map(b => b.disabled), [false, false]);
  const photo = save();
  for (const critique of [1, 2]) {
    load(photo);
    const stats = lastStats(photo);
    const reward = critique === 1 ? 'compute' : 'sanity';
    stats[reward] = Math.min(100, stats[reward] + 1);
    pick(critique);
    assert.deepEqual(lastStats(save()), stats);
    const path = walk(picks);
    assert.equal(path.has((friends ? 'c05_f135' : 'c05_l104') + suffix), critique === 1);
    assert(path.has(friends ? 'c05_f156' : 'c05_l124'));
    assert.equal(path.has('c05_fe_end007'), friends && card);
    assert.equal(path.has('c05_fe_end007_shield'), friends && !card);
    assert.equal(page.current().endingId, friends ? 'FE-gemini' : 'TE-gemini');
  }
}

// Written attribution and the recording are distinct. Only the recording
// determines what the player hears in the morning, without another choice.
load(kept);
walk(routePicks(routes[1], true, true, true), ['c10_n001']);
assert.equal(id(), 'c10_n001');
const exclusive = save();
for (const wording of [1, 2]) for (const audio of [1, 2]) {
  load(exclusive);
  const path = walk({ c10_s03_07: wording, c10_s05_15: audio }, ['c10_s07_01']);
  assert.equal(id(), 'c10_s07_01');
  assert.equal(path.has('c10_s03a_01'), wording === 1);
  assert.equal(path.has('c10_s03b_01'), wording === 2);
  const line = ['s05x_named', 's05x_we', 's05y_i', 's05y_together'][(audio-1)*2+wording-1];
  assert(path.has('c10_'+line), line);
  assert.equal(path.has('c10_s06a_01'), audio === 1);
  assert.equal(path.has('c10_s06b_02'), audio === 2);
  assert(!path.has('c10_s06_06'));
}
load(exclusive);
walk({}, ['c10_s31_07']);
assert.equal(id(), 'c10_s31_07');
const vote = save();
for (const option of [1, 2, 3]) {
  load(vote);
  pick(option);
  const path = walk({});
  assert.equal(path.has('c10_end1_05'), option === 1);
  assert.equal(path.has('c10_end1_listen'), option === 2);
  for (const beat of ['06', '09', '12']) assert.equal(path.has('c10_end1_' + beat), option !== 3);
  assert.equal(page.current().endingId, option === 3 ? 'XE-stranger' : 'XE-ten-min');
}
load(exclusive);
walk({ c10_s15_02: 2, c10_s28_15: 2 }, ['c10_s31_06']);
assert.equal(id(), 'c10_s31_06');
const waiting = save();
page.advance();
assert.equal(id(), 'c10_end2_01');
const expected = lastStats(waiting);
expected.sanity--;
assert.deepEqual(lastStats(save()), expected);
page.button('undo');
assert.equal(save(), waiting);
walk({});
assert.equal(page.current().endingId, 'XE-stranger');
load(exclusive);
const rejected = walk({ c10_s01m_19: 2, c10_s15_02: 2, c10_s28_15: 3, c10_s28w_stop: 1 });
assert(rejected.has('c10_s15y_03') && rejected.has('c10_end3_01') && !rejected.has('c10_s31_07'));
assert.equal(page.current().endingId, 'XE-echo');
load(exclusive);
const backedOff = walk({ c10_s01m_19: 2, c10_s15_02: 2, c10_s28_15: 3, c10_s28w_stop: 2 });
assert(backedOff.has('c10_s28w_lower') && backedOff.has('c10_s31_off'));
assert(!backedOff.has('c10_s31_02') && !backedOff.has('c10_end3_01'));
assert.equal(page.current().endingId, 'XE-stranger');
for (const answer of [1, 2]) {
  load(vote);
  const reading = walk({c10_s31_07: 1, c10_end1_12: answer});
  assert.equal(reading.has('c10_end1_fold'), answer === 2);
  assert.equal(reading.has('c10_end1_answer'), answer === 1);
  assert.equal(page.current().endingId, 'XE-ten-min');
  load(exclusive);
  const distant = walk({c10_s22_05: 3, c10_s28_15_plain: 1, c10_s31_private: answer});
  assert(distant.has('c10_s28_mail') && distant.has('c10_s28_book'));
  assert.equal(distant.has('c10_end2_depart'), answer === 1);
  assert.equal(distant.has('c10_end2_thimble'), answer === 2);
  assert.equal(distant.has('c10_end1_07'), answer === 1);
  assert(!distant.has('c10_end1_12'));
  assert.equal(page.current().endingId, 'XE-stranger');
}
console.log('Eight photo memories, four receipt combinations and all three exclusive endings OK');

// The test result, respecting the closed door and forcing a stop are independent facts.
for (const demand of [1, 2]) {
  load(exclusive);
  walk({ c10_s01m_19: demand }, ['c10_s15_02']);
  assert.equal(id(), 'c10_s15_02');
  const previous = save();
  assert.deepEqual(buttons().map(b => b.disabled), [false, false, false]);
  pick(3);
  page.button('undo');
  assert.equal(save(), previous);
  pick(3);
  const record = save();
  load(exclusive);
  load(record);
  const after = walk({ c10_s25_06: demand }, ['c10_s28_15_peek']);
  assert.equal(id(), 'c10_s28_15_peek');
  assert.deepEqual(buttons().map(b => b.disabled), [false, false]);
  const peek = save();
  pick(1);
  const removed = walk({});
  assert(removed.has('c10_s28_cut') && removed.has('c10_s29_unlinked') && removed.has('c10_s31_noletter'));
  assert.equal(page.current().endingId, 'XE-stranger');
  load(peek);
  pick(2);
  for (const step of walk({})) after.add(step);
  for (const step of ['s15p_close', 's15x_03', 's15x_check', 's15p_log', 's28_peek', 's28y_peek', 's28y_why', 's30_02', 's31_noletter'])
    assert(after.has('c10_' + step), step);
  for (const step of ['s15x_04', 's15y_03', 's28x_01', 's28w_01', 's30_no_test', 's31_07'])
    assert(!after.has('c10_' + step), step);
  assert.equal(page.current().endingId, 'XE-stranger');
}
for (const [blanket, answer] of [[1, 1], [1, 2], [2, 2]]) for (const sign of [true, false]) {
  load(kept);
  const path = walk({
    ...routePicks(routes[4], true, true, sign), c07_d17c_04: blanket, c07_d20b_07: answer
  }, ['c11_b15_table', 'c10_s28_15']);
  assert.equal(id(), sign ? 'c10_s28_15' : 'c11_b15_table');
  assert.equal(path.has('c07_d21c_star'), answer === 1);
  assert.equal(path.has('c07_d21c_sky'), !sign && answer === 1);
  assert.equal(path.has('c10_s01_turn'), sign);
  for (const step of ['s01_star', 's16_two', 's28_paper'])
    assert.equal(path.has('c10_' + step), sign && answer === 1);
}
for (const read of [1, 2]) for (const relation of [1, 2]) {
  load(invitation);
  const path = walk({
    ...routePicks(routes[3], true, false), c06_n267: read, c06_n305: relation, c11_b15_decide: 2
  }, ['c06_n322', 'c06_n554'], 'deepseek');
  assert.equal(id(), relation === 1 ? 'c06_n322' : 'c06_n554');
  assert.equal(path.has('c06_n320_readback'), read === 2);
  assert.equal(path.has('c06_n320_share'), read === 1);
  assert.equal(path.has('c06_n540'), relation === 2);
  assert.equal(path.has('c06_n321'), relation === 1);
}
for (const photo of [1, 2]) {
  load(invitation);
  const path = walk({
    ...routePicks(routes[2], true, false), c05_n056: photo, c05_n316: 1, c11_b15_decide: 2
  }, ['c05_l154'], 'gemini');
  assert.equal(id(), 'c05_l154');
  assert.equal(path.has('c05_l153'), photo === 1);
  assert.equal(path.has('c05_l153_light'), photo === 2);
  assert.equal(buttons()[0].disabled, photo !== 1);
  assert(path.has('c05_l015_reply') && path.has('c05_l034_pair'));
}
console.log('Private test log, star promise, manual at supper, photo consent and post-vote replies OK');

// A promise, a correction and permission to share are separate decisions.
for (const [cut, draft] of [[1, 1], [2, 2], [2, 1]]) {
  load(invitation);
  const shared = cut === 2 && draft === 1;
  const invite = shared ? 'c04_n278' : 'c04_n278_plain';
  walk({...routePicks(routes[1], true, false), c04_n041: cut, c04_n044: draft,
    c04_n261: 2}, [invite], 'claude');
  assert.equal(id(), invite);
  assert.deepEqual(buttons().map(b => b.disabled), [false, false]);
  const slot = save();
  for (const action of [1, 2]) {
    load(slot);
    pick(action);
    const reply = walk({}, ['c04_n283']);
    assert.equal(id(), 'c04_n283');
    assert.equal(reply.has('c04_n279'), shared && action === 1);
    assert.equal(reply.has('c04_n280_plain'), !shared && action === 1);
    assert.equal(reply.has('c04_n281'), action === 2);
    const expected = lastStats(slot);
    expected.sanity = Math.min(100, expected.sanity + 1);
    expected.affection.claude = Math.min(100, expected.affection.claude + 2);
    assert.deepEqual(lastStats(save()), expected);
  }
}
for (const [mic, answer] of [[1, 1], [1, 2], [2, 2]]) {
  load(invitation);
  const radio = walk({...routePicks(routes[4], true, false), c07_d16f_06: mic, c07_d17a_02: answer},
    ['c07_d17b_01'], 'grok');
  assert.equal(id(), 'c07_d17b_01');
  assert.equal(radio.has('c07_d17a_b1_stool'), mic === 1 && answer === 2);
  assert.equal(radio.has('c07_d17a_b2'), answer === 2);
}
for (const cut of [1, 2]) for (const plan of [1, 2]) for (const keys of [1, 2]) {
  load(invitation);
  const path = walk({
    ...routePicks(routes[1], plan === 1, false), c04_n041: cut, c04_n044: keys,
    c04_n151: keys, c04_n261: 2, c04_n306: 1
  }, ['c04_n395'], 'claude');
  assert.equal(id(), 'c04_n395');
  assert.equal(path.has('c04_n041_invite'), cut === 1);
  assert.equal(path.has('c04_n053'), cut === 2);
  assert.equal(path.has('c04_n297_invite'), cut === 2);
  assert.equal(path.has('c04_n390_reader'), plan === 1);
  assert.equal(path.has('c04_n391'), plan === 2);
}
for (const replay of [1, 2]) for (const [take, keep, share] of [[2, 2, 2], [1, 2, 2], [1, 1, 2], [1, 1, 1]]) {
  load(invitation);
  const path = walk({
    ...routePicks(routes[2], true, false), c05_n123: replay, c05_n215_ask: take,
    c05_n215_keep: keep, c05_n215_show: share, c05_n316: take, c11_b15_decide: 2
  }, ['c05_l016', 'c05_f016'], 'gemini');
  assert.equal(path.has('c05_n169_align'), replay === 2);
  assert.equal(path.has('c05_n183_peak'), replay === 2);
  assert.equal(path.has('c05_n215_keep'), take === 1);
  assert.equal(path.has('c05_n215_show'), keep === 1);
  assert.equal(path.has('c05_n215_glance'), keep === 1 && share === 1);
  assert.equal(path.has('c05_n243'), keep === 1);
  assert.equal(path.has('c05_n243_draft'), keep !== 1);
  assert(path.has('c05_return_switch'));
  assert.equal(id(), take === 1 ? 'c05_l016' : 'c05_f016');
}
for (const chat of [1, 2, 3]) {
  load(invitation);
  walk({ ...routePicks(routes[6], true, false), c09_n039: chat === 1 ? 1 : 2, c09_n173: 3 },
    ['c09_n195'], 'doubao');
  assert.equal(id(), 'c09_n195');
  assert.equal(buttons()[0].disabled, chat !== 1);
  pick(chat);
  const path = walk({ c09_n262: 1, c11_b15_decide: 2 }, ['c09_n542'], 'doubao');
  assert.equal(path.has('c09_n220_reply'), chat === 3);
  assert.equal(id(), 'c09_n542');
  assert(buttons()[1].disabled);
}
console.log('Invitations, independent planning, private photos, the Thursday chat and the no-touch option OK');

for (const reveal of [1, 2]) {
  load(invitation);
  const stall = walk({...routePicks(routes[6], true, false), c09_n015: reveal, c09_n262: 2,
    c11_b15_decide: 2}, ['c09_n835'], 'doubao');
  assert.equal(id(), 'c09_n835');
  assert(stall.has('c09_n834'));
  assert.equal(stall.has('c09_n834_shift'), reveal === 1);
}

for (const quote of [1, 2]) for (const listed of [true, false]) {
  common(1, quote, 1, listed ? 3 : 0);
  const path = walk(routePicks(routes[5], true, quote === 2), ['c08_n214'], 'qwen');
  assert.equal(path.has('c08_n213_returned'), quote === 1);
  assert.equal(path.has('c08_n213_move'), listed);
  assert.equal(path.has('c08_n213_work'), !listed);
}
for (const relation of [1, 2]) for (const promise of [1, 2]) for (const card of [1, 2]) {
  load(first);
  const arm = relation === 1 ? 'c08_l_' : 'c08_f_';
  const path = walk({
    ...routePicks(routes[5], true, false), c01_n028_wait: card, c01_n210: 1, c02_n029: 2,
    c08_n099: promise, c08_n259: promise, c08_n282: relation, [arm + '061_keep']: card,
    c08_l_065_ask: card, c08_l_065_x2: 2, c08_l_067: card, c08_f_067: card, c08_l_087_kept: card,
    c08_l_087: card, c08_l_092: promise
  }, [arm + '098'], 'qwen');
  assert.equal(id(), arm + '098');
  assert.equal(path.has('c08_n150_compare'), promise === 1);
  assert.equal(path.has('c08_n150_guess'), promise === 2);
  assert.equal(path.has('c08_l_097_card'), relation === 1 && card === 1);
  assert.equal(path.has('c08_f_061_laugh'), relation === 2 && card === 2);
  const deadline = ['c08_n172', 'c08_n174_x1', 'c08_n174_x4', 'c08_n172_done', 'c08_n173', 'c08_n174', 'c08_n175'];
  assert.deepEqual([...path].filter(k => deadline.includes(k)), deadline);
  assert(path.has('c08_n245_voice') && path.has('c08_n255_radio'));
  assert.equal(path.has(arm + '050_fear'), card === 1);
  assert.equal(path.has(arm + '061_save'), card === 1);
  assert.equal(path.has(arm + '061_delete'), card === 2);
  assert(path.has(arm + '081_seat'));
  if (relation === 1) {
    assert.equal(path.has('c08_l_065_first'), promise === 1);
    assert.equal(path.has('c08_l_065_x2'), promise === 2);
    assert.equal(path.has('c08_l_067'), promise === 2);
    assert.equal(lastStats(save()).flags.includes('flag_c08_altered_menu'), promise === 2);
    assert.equal(path.has('c08_l_087_kept'), promise === 1);
    assert.equal(path.has('c08_l_089'), card === 1);
    assert.equal(path.has('c08_l_092_quote'), card === 2 && promise === 1);
    assert.equal(path.has('c08_l_092_own'), card === 2 && promise === 2);
  } else {
    assert.equal(path.has('c08_f_066_taste'), promise === 1);
    assert.equal(path.has('c08_f_068_after'), promise === 1 && card === 1);
    assert.equal(path.has('c08_f_072_after'), promise === 1 && card === 2);
  }
}
// Tasting without a promise never incurs a correction. Authorship still requires writing.
for (const comment of [1, 2]) for (const card of [1, 2]) {
  load(invitation);
  const path = walk({
    ...routePicks(routes[5], true, false), c11_b15_decide: 2, c08_n041: 2, c08_n059: comment,
    c08_n259: 2, c08_n282: 1, c08_l_065_x2: 1, c08_l_087: card
  }, ['c08_l_098'], 'qwen');
  assert.equal(id(), 'c08_l_098');
  assert.equal(path.has('c08_l_065_note'), comment === 1);
  assert(path.has('c08_l_065_recipe') && path.has('c08_l_085_space') && path.has('c08_l_086_x4'));
  assert(!path.has('c08_l_065_write') && !path.has('c08_l_067'));
  assert.equal(path.has('c08_l_097_card'), card === 1);
  assert(!lastStats(save()).flags.some(f => ['flag_c08_taste_promised', 'flag_c08_altered_menu'].includes(f)));
}
for (const duty of [1, 2]) {
  load(invitation);
  const path = walk({...routePicks(routes[6], true, false), c09_n039: duty, c11_b15_decide: 2},
    ['c09_n678'], 'doubao');
  assert.equal(id(), 'c09_n678');
  assert.equal(path.has('c09_n673'), duty === 2);
  assert.equal(path.has('c09_n675'), duty === 1);
  assert(path.has('c09_n670') && path.has('c09_n676'));
}
console.log('Quote and listing independence, tea tasting, card authorship and stall duty OK');

// A breakfast invitation follows the actual promise, including a failed trust check.
{
  common(3, 2, 1);
  const path = walk(routePicks(routes[5], false, true), ['c08_n255_radio'], 'qwen');
  assert.equal(id(), 'c08_n255_radio');
  assert(path.has('c11_b15_hesitate') && path.has('c11_b15_toast') && path.has('c08_n255_toast'));
  assert(!path.has('c11_b15_decide'));
}
