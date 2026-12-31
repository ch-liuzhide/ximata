// Regression cases drive the reader, without creating files or generating player opinions.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { bundle, read } from './play-reader.mjs';
import { checkFeedback, checkReport, draw, handoff, revision, screenHistory, session, summarizeReports, versionLine } from './player-session.mjs';

const first = turn => turn.options.find(o => !o.locked).index;
const last = turn => turn.options.filter(o => !o.locked).at(-1).index;
const current = turn => turn.lines.at(-1).id;
const manuscript = { skip: !bundle.chapters.length };
// Studio receipts and Web reading screens have different badges and hints.
// The text, its order and the actual decisions must still be identical.
const transcript = turns => turns.map(({ lines, options, intent, pick, extra }) => ({
  lines: lines.map(({ id, text }) => ({ id, text })),
  options: options?.map(({ index, label, locked }) => ({ index, label, locked })),
  intent, pick, extra
}));

test('first-pass instructions have no story references or links to the review materials', () => {
  const guide = read('agents/first-pass.md');
  for (const [role, mode] of [['draft', 'before'], ['read', 'through']]) {
    const entry = read(`.codex/agents/ximata_first_${role}.toml`);
    const path = `agents/first-${role}.toml`;
    const instructions = read(path);
    assert(entry.includes(path) && entry.includes('sandbox_mode = "read-only"'));
    assert(instructions.includes('agents/first-pass.md'));
    assert(instructions.includes('node tools/players.mjs ' + mode + ' '));
    assert(instructions.includes('--preview='));
    assert.doesNotMatch([entry, instructions, guide].join('\n'),
      /(?:docs|scripts|src)\/|(?:script-reading|player-review|README)\.md|\bc\d\d_[\w-]+/i);
  }
  const sections = read('agents/players.md').split(/^首读到此为止\r?$/m);
  assert.equal(sections.length, 2);
  assert(sections[0].includes('## 首读感受'));
  assert(sections[1].includes('## 每局必查的叙事自然度'));
});

test('a new player sees only the opening and present buttons', manuscript, async () => {
  const run = await session();
  assert.equal(run.turns.length, 1);
  assert.equal(run.turns[0].lines[0].id, bundle.manifest.chapters[0].entryNode);
  assert.equal(run.result, '中止');
  assert.equal(run.picks, '');
  for (const option of run.turns[0].options) {
    assert.deepEqual(Object.keys(option), ['index', 'label', 'hint', 'locked']);
  }
  assert.equal((await session({ code: run.code })).receipt, run.receipt);
  await assert.rejects(session({ code: run.code, random: true }), /带种子/);
  await assert.rejects(session({ code: 'x' }), /格式/);
});

test('writing stops before the line and review stops on it, without later buttons or receipts', manuscript, async () => {
  const opening = (await session()).turns[0];
  const [a, b] = opening.lines;
  assert.deepEqual(await screenHistory('', a.id), []);
  assert.deepEqual(transcript(await screenHistory('', b.id)), transcript([{ lines: [a] }]));
  assert.deepEqual(transcript(await screenHistory('', a.id, true)), transcript([{ lines: [a] }]));
  assert.deepEqual(transcript(await screenHistory('', current(opening), true)), transcript([opening]));
  const cli = fileURLToPath(new URL('./players.mjs', import.meta.url));
  const at = (...args) => execFileSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
  const before = at('before', '-', b.id);
  assert(before.includes(versionLine) && before.includes(a.text) && !before.includes(b.id));
  const through = at('through', '-', b.id);
  assert(through.includes(b.text) && !through.includes(opening.options[0].label));
  for (const out of [before, through]) {
    assert(!out.includes('复盘') && !out.includes('进度 ') && !out.includes('→ '));
    assert(!out.includes('stageCast') && !out.includes('requiredFlags') && !out.includes('算力 / 心态'));
  }
});

test('a screen history follows only legal picks, including gated choices and prompt replies', manuscript, async () => {
  const full = await session({ choose: first });
  const at = full.turns.findIndex(t => t.intent);
  assert(at >= 0);
  const prefix = full.picks.slice(0, at + 1);
  const reply = full.turns[at + 1].lines[0];
  assert(reply.id.includes('#'));
  const before = await screenHistory(prefix, reply.id);
  assert.deepEqual(transcript(before), transcript(full.turns.slice(0, at + 1)));
  const through = await screenHistory(prefix, reply.id, true);
  assert.deepEqual(transcript(through.slice(-1)), transcript([{ lines: [reply] }]));
  await assert.rejects(screenHistory(prefix, current(full.turns[at])), /去掉/);
  await assert.rejects(screenHistory('', reply.id), /未到达/);
  await assert.rejects(screenHistory('0', reply.id), /选择序号/);
  const other = await session({ choose: (t, step) => step === 1 ? last(t) : undefined });
  const foreign = [...other.seen].find(id => !full.seen.has(id));
  assert(foreign);
  await assert.rejects(screenHistory(full.picks.slice(0, 1), foreign), /未到达/);
  const lockedAt = full.turns.findIndex(t => t.options?.some(o => o.locked));
  const locked = full.turns[lockedAt].options.find(o => o.locked);
  await assert.rejects(screenHistory(full.picks.slice(0, lockedAt) + locked.index, current(full.turns.at(-1))), /不可点/);
  const end = await screenHistory(full.picks, current(full.turns.at(-1)), true);
  assert.deepEqual(transcript(end), transcript(full.turns));
});

test('an editorial handoff contains only previous picks and a neutral screen number', manuscript, async () => {
  const full = await session({ choose: first });
  const at = full.turns.findIndex(t => t.intent);
  const menu = full.turns[at];
  const number = full.turns.slice(0, at + 1).reduce((sum, t) => sum + t.lines.length, 0);
  assert.equal(await handoff(full.picks, full.turns[0].lines[0].id), '- 1');
  assert.equal(await handoff(full.picks, current(menu)), full.picks.slice(0, at) + ' ' + number);
  const reply = full.turns[at + 1].lines[0];
  const prefix = full.picks.slice(0, at + 1);
  assert.equal(await handoff(full.picks, reply.id), prefix + ' ' + (number + 1));
  const visible = await screenHistory(prefix, String(number + 1), true);
  assert.equal(visible.at(-1).lines.length, 1);
  assert.equal(visible.at(-1).lines[0].id, '第' + (number + 1) + '拍');
  assert.equal(visible.at(-1).lines[0].text, reply.text);
  assert.deepEqual(transcript(visible.slice(-2))[0].options, transcript([menu])[0].options);
  assert(visible.every(turn => turn.lines.every(l => /^第\d+拍$/.test(l.id))));
  await assert.rejects(screenHistory(prefix, String(number), true), /去掉/);
  await assert.rejects(handoff('', current(menu)), /未到达/);
});

test('editorial reading shows actual Web headings, names and locks without production notes', manuscript, async () => {
  const { engine } = await import('./web/paths.mjs');
  const { getContent } = await import('./web/content.mjs');
  const { game } = getContent({ dev: true });
  const full = await session({ choose: first });
  const visible = await screenHistory(full.picks, String(full.seen.size), true);
  const story = new engine.Story(game);
  let cutaways = 0, hidden = 0, locked = 0, count = 0;
  for (const turn of visible) {
    assert(!('meters' in turn));
    for (const line of turn.lines) {
      const frame = engine.currentFrame(story);
      assert.equal(line.id, '第' + (++count) + '拍');
      assert.equal(line.text, frame.text);
      assert.equal(line.speaker, frame.speaker === 'narrator' ? '' : engine.character({game, frame}).displayName);
      assert.deepEqual(Object.keys(line).sort(), ['id', 'place', 'speaker', 'text', 'when', ...(line.banner ? ['banner'] : [])].sort());
      if (frame.cutaway) {
        assert.equal(line.when, '仅玩家可见');
        cutaways++;
      } else if (frame.cg) {
        assert.equal(line.when + line.place, '');
        hidden++;
      } else assert.equal(line.when, frame.date);
      if (!frame.cg || frame.cutaway) assert.equal(line.place, engine.displayPlace(frame.location));
      assert.doesNotMatch(line.place, /（[A-Z]\d+续?）$|^过场\s*·/);
      const options = story.options;
      for (const [i, o] of options.entries()) {
        if (o.lock) locked++;
        assert.deepEqual(turn.options[i], {
          index: i + 1, label: o.label, hint: o.lock || o.preview || o.hint, locked: Boolean(o.lock)
        });
      }
      if (count < full.seen.size) assert(story.step(options.length ? turn.pick - 1 : undefined));
    }
  }
  assert(count === full.seen.size && cutaways && hidden && locked);
  assert.equal((await session({ code: full.code })).receipt, full.receipt);
});

test('the CLI handoff can be pasted directly and a stale preview exposes no story', manuscript, async () => {
  const cli = fileURLToPath(new URL('./players.mjs', import.meta.url));
  const at = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
  const [a, b] = (await session()).turns[0].lines;
  const task = at('handoff', '123', b.id);
  assert.equal(task.status, 0);
  assert.equal(task.stdout.trim(), versionLine + '\n- 2 --preview=' + revision);
  const args = task.stdout.trim().split('\n')[1].split(' ');
  for (const command of ['before', 'through']) {
    const valid = at(command, ...args);
    assert.equal(valid.status, 0);
    assert(valid.stdout.includes(a.text) && !valid.stdout.includes(a.id));
    assert.equal(valid.stdout.includes(b.text), command === 'through');
    const changed = (revision[0] === '0' ? '1' : '0') + revision.slice(1);
    const stale = at(command, '-', '2', '--preview=' + changed);
    assert.notEqual(stale.status, 0);
    assert.equal(stale.stdout, '');
    assert.match(stale.stderr, /预览号已变/);
  }
});

test('unopened thoughts and the separate ending card stay out of ordinary lines', manuscript, async () => {
  const full = await session({ choose: first });
  const node = bundle.chapters.flatMap(c => c.nodes).find(n => full.seen.has(n.id) && n.think?.deep);
  const marker = node.id + '@thought';
  const [picks, target] = (await handoff(full.picks, marker)).split(' ');
  const closed = await screenHistory(picks, target);
  assert.equal(closed.at(-1).lines.at(-1).text, node.text);
  assert(!JSON.stringify(closed).includes(node.think.deep));
  const opened = await screenHistory(picks, target, true);
  assert(opened.at(-1).extra.includes(node.think.deep));
  if (node.think.surface) assert(opened.at(-1).extra.includes(node.think.surface));
  const final = current(full.turns.at(-1)) + '@ending';
  assert.deepEqual(transcript(await screenHistory(full.picks, final)), transcript(full.turns));
  const card = await screenHistory(full.picks, final, true);
  assert(card.at(-1).extra.includes(full.ending.tagline));
  const firstId = full.turns[0].lines[0].id;
  await assert.rejects(screenHistory('', firstId + '@ending', true), /结局卡/);
  await assert.rejects(screenHistory('', firstId + '@thought', true), /心声/);
});

test('stop and resume preserve gates, tag replies and the ending', manuscript, async () => {
  const full = await session({ choose: first });
  assert(full.ending);
  const lockedAt = full.turns.findIndex(t => t.options?.some(o => o.locked));
  assert(lockedAt >= 0);
  const stopped = await session({ choose: (t, step) => step <= lockedAt ? first(t) : undefined });
  const locked = stopped.turns.at(-1).options.find(o => o.locked);
  await assert.rejects(session({ code: stopped.code, choose: () => locked.index }), /不可点/);
  const resumed = await session({ code: stopped.code, choose: first });
  assert.equal(resumed.receipt, full.receipt);
  assert.deepEqual(resumed.turns, full.turns);
  const tags = full.turns.filter(t => t.intent);
  assert(tags.length > 0);
  for (const t of tags) {
    const reply = full.turns[full.turns.indexOf(t) + 1].lines[0];
    assert(reply.id.startsWith(current(t) + '#'));
    assert(reply.text && reply.speaker);
  }
  assert.equal([...full.seen].filter(id => id.includes('#')).length, tags.length);
  await assert.rejects(session({ code: full.code + '1' }), /多余/);
});

test('an available early ending counts as a completed playthrough', manuscript, async () => {
  const run = await session({ choose: last });
  assert.equal(run.ending.id, 'BE-01');
  assert.equal((await session({ code: run.code })).receipt, run.receipt);
});

test('a replay excerpt includes the ending summary only when it shows the last line', manuscript, async () => {
  const run = await session({ choose: last });
  const cli = fileURLToPath(new URL('./players.mjs', import.meta.url));
  const replay = (...args) => execFileSync(process.execPath, [cli, 'replay', run.code, ...args], { encoding: 'utf8' });
  const final = String(run.turns.length);
  const { tagline } = run.ending;
  assert(tagline);
  assert(!replay('1', '1').includes(tagline));
  for (const output of [replay(final, final), replay(current(run.turns.at(-1)))]) {
    assert.equal(output.split(tagline).length, 2);
  }
});

test('random choices use screen indices, preserve the seed and reject changed draws', manuscript, async () => {
  assert.deepEqual(new Set(Array.from({ length: 32 }, (_, i) => draw('test', i, [1, 3]))), new Set([1, 3]));
  assert.equal(draw('test', 1, [2]), 2);
  assert.throws(() => draw('test', 1, []));
  const choose = (turn, step, token, rolled) => rolled;
  const run = await session({ random: true, choose });
  assert(run.ending && run.seed);
  for (const [i, turn] of run.turns.entries()) {
    if (turn.pick) {
      assert(!turn.options[turn.pick - 1].locked);
      const available = turn.options.filter(o => !o.locked).map(o => o.index);
      assert.equal(draw(run.seed, i + 1, available), turn.pick);
    }
  }
  assert.equal((await session({ code: run.code })).receipt, run.receipt);
  const tampered = run.code.replace(/-([123])/, (_, digit) => digit === '1' ? '-2' : '-1');
  await assert.rejects(session({ code: tampered }), /与种子不符/);
});

test('reject incorrect receipts, stale paths and references to another branch', manuscript, async () => {
  const run = await session({ choose: (t, step) => step === 1 ? first(t) : undefined });
  const other = await session({ choose: (t, step) => step === 1 ? last(t) : undefined });
  const foreign = [...other.seen].find(id => !run.seen.has(id));
  assert(foreign);
  const id = current(run.turns[0]);
  const doc = versionLine + '\n\n' + run.receipt + '\n\n我选了 `' + id + '`。';
  assert((await checkReport(doc)).refs.has(id));
  await assert.rejects(checkReport(doc.replace(versionLine, '')), /预览号/);
  await assert.rejects(checkReport(doc.replace(bundle.manifest.version, 'changed')), /试玩版本号与记录不符/);
  await assert.rejects(checkReport(doc.replace('1 次选择', '2 次选择')), /停点/);
  await assert.rejects(checkReport(doc + ' `' + foreign + '`'), /未读到/);
  await assert.rejects(checkReport(versionLine + '\n' + run.receipt), /证据/);
  await assert.rejects(checkReport(doc + doc), /一份/);
  const changed = (run.code[0] === '0' ? '1' : '0') + run.code.slice(1);
  await assert.rejects(session({ code: changed }), /变更/);
});

// Verify only factual markers. The content and assessment belong to the player.
function feedback(run, lines) {
  return [versionLine, run.receipt, '## 首读感受', '首读记录', '## 选择与回报', lines || '未作选择',
    '## 觉醒与人物', '本段未经历', '## 叙事自然度', '回看记录', '### 节奏体验', '仅首段',
    '## 反馈与范围', '本次停点'].join('\n');
}

const decision = (turn, word = '选') => '- `' + current(turn) + '` ' + word + ' ' + turn.pick + '　选后回应';

test('reflections keep the first impression, the rhythm section and the actual choices', manuscript, async () => {
  const run = await session({ choose: last });
  const [a, b] = run.turns;
  const sample = [decision(a), decision(b)].join('\n');
  const report = feedback(run, sample);
  assert.deepEqual(checkFeedback(report.replaceAll('\n', '\r\n'), run), new Set([current(a), current(b)]));
  assert.throws(() => checkFeedback(report.replace('首读记录', ''), run), /首读感受/);
  assert.throws(() => checkFeedback(report.replace('### 节奏体验', '### 随笔'), run), /节奏体验/);
  assert.throws(() => checkFeedback(report.replace('### 节奏体验', '## 节奏体验'), run), /节奏体验/);
  assert.throws(() => checkFeedback(report.replace('### 节奏体验', '## 附录\n### 节奏体验'), run), /节奏体验/);
  assert.throws(() => checkFeedback(report.replace('本段未经历', ''), run), /觉醒与人物/);
  assert.throws(() => checkFeedback(report.replace(decision(b), decision(a)), run), /不同菜单/);
  assert.throws(() => checkFeedback(report.replace(decision(a), decision(a, '抽')), run), /原屏幕序号/);
  assert.throws(() => checkFeedback(report.replace('选 ' + a.pick, '选 0'), run), /原屏幕序号/);
  const notMenu = run.turns[0].lines[0].id;
  assert.throws(() => checkFeedback(report.replace(current(a), notMenu), run), /已做决定/);
});

test('feedback uses the original button index for tags, a sole unlocked button, and a seeded run', manuscript, async () => {
  const full = await session({ choose: turn => turn.options.filter(o => !o.locked)[1]?.index ?? first(turn) });
  const tag = full.turns.find(t => t.intent && t.pick);
  const forced = full.turns.find(t => t.pick && t.options.length > 1 && t.options.filter(o => !o.locked).length === 1);
  assert(tag && forced);
  const report = feedback(full, [decision(tag), decision(forced)].join('\n'));
  assert.equal(checkFeedback(report, full).size, 2);
  const wrong = forced.options.find(o => o.locked).index;
  assert.throws(() => checkFeedback(report.replace(decision(forced), decision({ ...forced, pick: wrong })), full), /原屏幕序号/);
  const random = await session({ random: true, choose: (turn, step, code, rolled) => step < 3 ? rolled : undefined });
  const draws = random.turns.slice(0, 2).map(t => decision(t, '抽')).join('\n');
  assert.equal(checkFeedback(feedback(random, draws), random).size, 2);
  assert.throws(() => checkFeedback(feedback(random, draws.replace('抽', '选')), random), /抽中的/);
});

test('a stopped player can report only the decisions made before the stop', manuscript, async () => {
  const zero = await session();
  assert.equal(checkFeedback(feedback(zero, ''), zero).size, 0);
  const one = await session({ choose: (turn, step) => step === 1 ? last(turn) : undefined });
  const mark = decision(one.turns[0]);
  assert.equal(checkFeedback(feedback(one, mark), one).size, 1);
  assert.throws(() => checkFeedback(feedback(one, mark.replace(current(one.turns[0]), current(one.turns[1]))), one), /已做决定/);
});

test('coverage separates previews, stops and same-menu decisions without merging independent runs', manuscript, async () => {
  const pickOne = choose => session({ choose: (turn, step) => step === 1 ? choose(turn) : undefined });
  const a = await pickOne(first);
  const b = await pickOne(last);
  const zero = await session();
  const groups = summarizeReports([
    { preview: 'first', run: a }, { preview: 'later', run: zero },
    { preview: 'first', run: a }, { preview: 'first', run: b }
  ]);
  assert.equal(groups.length, 2);
  assert.deepEqual(groups[0], {
    preview: 'first', reports: 3, clicks: 3, single: 0,
    nodes: new Set([...a.seen, ...b.seen].filter(id => !id.includes('#'))).size,
    endings: 0, menus: 1, selected: 2, varied: 1
  });
  assert.equal(groups[1].preview, 'later');
  assert.equal(groups[1].reports, 1);
  assert.equal(groups[1].clicks, 0);
  assert.equal(groups[1].menus, 0);
});
