// Drive Studio's reader. Playtest receipts always describe the original Studio session.
import { createHash, randomBytes } from 'node:crypto';
import { bundle, html, open } from './play-reader.mjs';

const digest = value => createHash('sha256').update(value).digest();
export const revision = digest(html).toString('hex').slice(0, 12);
const version = bundle.manifest.version;
export const versionLine = `**试玩版本号** \`${version}\` · **预览号** \`${revision}\``;

function parseCode(code) {
  const match = /^([a-f0-9]{12})-([123]*)(?:-([a-f0-9]{16}))?$/.exec(code);
  if (!match) throw new Error('复盘码格式错误，请复制完整的路径指纹、选择序列和可选的随机种子。');
  return { picks: match[2], seed: match[3] };
}

// Draw from the clickable buttons only. Rejection avoids favouring the first of three.
export function draw(seed, step, available) {
  const count = available.length;
  if (!count || count > 3) throw new Error('需要一至三个可选项');
  for (let attempt = 0; ; attempt++) {
    const byte = digest(`${seed}/${step}/${attempt}`)[0];
    if (byte < 256 - 256 % count) return available[byte % count];
  }
}

function menu(page, node) {
  const buttons = page.choices().filter(b => b.className?.split(' ').includes('choice-btn'));
  const tags = node.promptChallenge?.tags;
  if (buttons.length !== (tags || node.choices).length) throw new Error(`${node.id} 按钮与选项数不符`);
  const options = buttons.map((button, i) => ({
    index: i + 1,
    label: tags ? tags[i].label : button.children[0].textContent,
    hint: tags ? tags[i].preview : button.children[1]?.textContent,
    locked: Boolean(button.disabled || !button.onclick)
  }));
  return { options, buttons };
}

// A turn includes all dialogue since the last choice, including an immediate reply.
export async function session({ code, random = false, choose, stopOnScreen } = {}) {
  const saved = code ? parseCode(code) : { picks: '' };
  if (random && code && !saved.seed) throw new Error('随机续玩需要带种子的进度码');
  const seed = saved.seed ?? (random ? randomBytes(8).toString('hex') : undefined);
  const page = await open('file:', new Map());
  if (page.empty()) throw new Error('当前预览无可试玩章节');
  const turns = [], seen = new Set();
  let picks = '', reply, ending, blocked;
  let turn = { lines: [] };
  turns.push(turn);
  // An edit on another branch must not invalidate this player's evidence.
  const history = createHash('sha256').update(version);
  function token() {
    const state = JSON.stringify({ turn, ending, blocked });
    const hash = history.copy().update(state).digest('hex').slice(0, 12);
    const current = hash + '-' + picks + (seed ? '-' + seed : '');
    if (code && picks.length === saved.picks.length && current !== code) {
      throw new Error('本局显示内容已变更或复盘码有误，请用原稿与原码复盘。');
    }
    return current;
  }

  for (;;) {
    const node = page.current();
    const id = reply ? node.id + '#' + reply : node.id;
    if (seen.has(id)) {
      blocked = '重复到达 ' + id;
      break;
    }
    seen.add(id);
    const text = key => page.byId(key).textContent;
    const click = page.byId('dialogue-text').onclick;
    click(); // Finish typing without advancing.
    turn.lines.push({
      id, when: text('scene-countdown'), place: text('scene-location'),
      speaker: text('speaker-name'), text: text('dialogue-text')
    });
    const selection = !reply && (node.choices || node.promptChallenge) ? menu(page, node) : null;
    if (selection) {
      turn.options = selection.options;
      turn.intent = node.promptChallenge?.baseIntent;
      turn.meters = page.values().slice(0, 3).join(' / ');
    }
    if (stopOnScreen?.(page, turn, seen.size)) break;
    if (node.endingId) {
      ending = bundle.manifest.endings[node.endingId];
      break;
    }
    if (!selection) {
      reply = undefined;
      click();
      continue;
    }
    const { buttons } = selection;
    const available = turn.options.filter(o => !o.locked).map(o => o.index);
    if (!available.length) {
      blocked = '无可用选项';
      break;
    }
    const step = turns.length;
    const rolled = seed && draw(seed, step, available);
    let pick = Number(saved.picks[step - 1]);
    if (step > saved.picks.length) {
      if (!choose) break;
      pick = await choose(turn, step, token(), rolled);
      if (pick === undefined) break;
    }
    if (!available.includes(pick)) {
      const where = stopOnScreen ? `第 ${seen.size} 拍` : id;
      throw new Error(`第 ${step} 选 ${where} 的 #${pick} 不可点`);
    }
    if (seed && rolled !== pick) throw new Error(`第 ${step} 选与种子不符`);
    turn.pick = pick;
    picks += pick;
    history.update(JSON.stringify(turn));
    reply = node.promptChallenge?.tags[pick - 1].tagId;
    buttons[pick - 1].onclick();
    turn = { lines: [] };
    turns.push(turn);
  }
  if (picks.length < saved.picks.length) throw new Error('停点后仍有多余选择');
  const last = turns.at(-1).lines.at(-1) ?? turns.at(-2).lines.at(-1);
  const result = ending ? `${ending.id}《${ending.title}》` : blocked ? '卡住 · ' + blocked : '中止';
  const progress = token();
  const receipt = `> ${version} · ${picks.length} 次选择 · ${seen.size} 拍 · ${result} · 停在 \`${last.id}\`\n` +
    `> 复盘 \`node tools/players.mjs replay ${progress}\``;
  return { turns, seen, picks, ending, blocked, result, receipt, code: progress, seed };
}

// Editorial reads use actual screen numbers, never a node jump or fabricated flags.
async function readTo(picks, target, includeTarget) {
  const match = /^(\d+|[\w-]+(?:#[\w-]+)?)(?:@(thought|ending))?$/.exec(target ?? '');
  if (!/^[123]*$/.test(picks) || !match) throw new Error('请给出到达目标前的选择序号和目标节点或拍号');
  const [, stop, detail] = match;
  const numbered = /^\d+$/.test(stop);
  let found = false;
  const run = await session({
    choose: (_, step) => step <= picks.length ? Number(picks[step - 1]) : undefined,
    stopOnScreen(page, turn, count) {
      const key = numbered ? String(count) : turn.lines.at(-1).id;
      if (key !== stop) return false;
      found = true;
      if (detail === 'thought') {
        const slot = page.byId('think-slot');
        const toggle = slot.children[0]?.children[0];
        if (!toggle?.onclick) throw new Error('当屏没有可展开的心声');
        if (includeTarget) {
          toggle.onclick();
          turn.extra = '展开心声（仅玩家可见）｜' + slot.children[0].children[1].children[0].textContent;
        }
      } else if (detail === 'ending') {
        const ending = bundle.manifest.endings[page.current().endingId];
        if (!ending) throw new Error('当屏未到结局卡');
        if (includeTarget) turn.extra = '结局卡｜《' + ending.title + '》' + ending.tagline;
      }
      return true;
    }
  });
  if (!found) throw new Error('这串选择未到达指定节点，请核对已选路径');
  return { run, numbered, detail };
}

// Only the coordinator has the complete route. Never pass on a future pick or a node name.
export async function handoff(picks, target) {
  const { run, detail } = await readTo(picks, target, false);
  return (run.picks || '-') + ' ' + run.seen.size + (detail ? '@' + detail : '');
}

export async function screenHistory(picks, target, includeTarget = false) {
  const { run, numbered, detail } = await readTo(picks, target, includeTarget);
  if (run.picks !== picks) throw new Error('请去掉到达目标后才会做的选择');
  const history = run.turns;
  if (!includeTarget && !detail) {
    const lines = history.pop().lines.slice(0, -1);
    if (lines.length) history.push({ lines });
  }
  // Only editorial reads need the shipped screen's visibility and wording.
  const { webReading } = await import('./web/editorial.mjs');
  webReading(history, includeTarget ? detail : undefined);
  if (numbered) {
    let count = 0;
    for (const turn of history) for (const line of turn.lines) line.id = '第' + (++count) + '拍';
  }
  return history;
}

export async function checkReport(markdown) {
  const doc = markdown.replaceAll('\r\n', '\n');
  const header = doc.match(/^\*\*试玩版本号\*\* `([^`]+)` · \*\*预览号\*\* `([a-f0-9]{12})`$/m);
  if (!header) throw new Error('请在标题下保留开局时显示的试玩版本号和预览号');
  const codes = [...doc.matchAll(/`node tools\/players\.mjs replay ([0-9a-f-]+)`/g)];
  if (codes.length !== 1) throw new Error('需提供一份完整试玩记录');
  if (!doc.includes('> ' + header[1] + ' · ')) throw new Error('试玩版本号与记录不符');
  const run = await session({ code: codes[0][1] });
  if (!doc.includes(run.receipt)) throw new Error('停点、结局、版本或拍数有误');
  const body = doc.replace(run.receipt, '');
  const refs = new Set([...body.matchAll(/`(c\d+_[\w-]+(?:#[\w-]+)?)`/g)].map(m => m[1]));
  if (!refs.size) throw new Error('缺少行内代码标记的节点证据');
  for (const id of refs) if (!run.seen.has(id)) throw new Error('本局未读到 ' + id);
  return { run, refs, preview: header[2] };
}

// A receipt can be replayed before the player has written their reflections.
// Enforce the review format only when a finished report is submitted to verify.
export function checkFeedback(markdown, run) {
  const sections = new Map();
  let active, subheading;
  let hasPace = false;
  for (const line of markdown.split(/\r?\n/)) {
    const heading = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (heading) {
      if (heading[1] === '##') {
        active = heading[2];
        subheading = undefined;
        if (!sections.has(active)) sections.set(active, []);
      } else {
        subheading = heading[2];
      }
    } else if (active && line.trim() && !line.startsWith('> ')) {
      sections.get(active).push(line);
      if (active === '叙事自然度' && subheading === '节奏体验') hasPace = true;
    }
  }
  for (const title of ['首读感受', '选择与回报', '觉醒与人物', '叙事自然度', '反馈与范围']) {
    if (!sections.get(title)?.length) throw new Error('缺少内容或标题「' + title + '」，请按 agents/players.md 交稿');
  }
  if (!hasPace) throw new Error('请在「叙事自然度」内填写「### 节奏体验」');

  const picked = new Map(run.turns.filter(t => t.pick).map(t => [t.lines.at(-1).id, t.pick]));
  const samples = new Set();
  const verb = run.seed ? '抽' : '选';
  for (const line of sections.get('选择与回报')) {
    const mark = /^\s*(?:[-*+]|\d+[.)、])\s*\x60(c\d+_[\w-]+(?:#[\w-]+)?)\x60\s*(选|抽)\s*(\d+)/.exec(line);
    if (!mark) continue;
    const [, id, action, index] = mark;
    if (!picked.has(id)) throw new Error(id + ' 不在本局已做决定的菜单中');
    if (action !== verb || Number(index) !== picked.get(id)) {
      throw new Error(id + ' 与本局记录不符，请核对' + (run.seed ? '抽中的' : '选中的') + '原屏幕序号');
    }
    samples.add(id);
  }
  const needed = Math.min(2, picked.size);
  if (samples.size < needed) {
    throw new Error('选择与回报需列出至少 ' + needed + ' 个不同菜单的实选记录，每行以 - `菜单节点` ' + verb + ' 序号 开头');
  }
  return samples;
}

// An unchanged path can be replayed across previews. Count it in its own preview.
export function summarizeReports(reports) {
  const groups = new Map();
  for (const { preview, run } of reports) {
    if (!groups.has(preview)) groups.set(preview, {
      reports: 0, clicks: 0, single: 0, nodes: new Set(), endings: new Set(), choices: new Map()
    });
    const group = groups.get(preview);
    group.reports++;
    if (run.ending) group.endings.add(run.ending.id);
    for (const id of run.seen) if (!id.includes('#')) group.nodes.add(id);
    for (const t of run.turns) {
      if (!t.pick) continue;
      group.clicks++;
      if (t.options.filter(o => !o.locked).length === 1) group.single++;
      const id = t.lines.at(-1).id;
      if (!group.choices.has(id)) group.choices.set(id, new Set());
      group.choices.get(id).add(t.pick);
    }
  }
  return Array.from(groups, ([preview, group]) => {
    const counts = Array.from(group.choices.values(), picks => picks.size);
    return {
      preview, reports: group.reports, clicks: group.clicks, single: group.single,
      nodes: group.nodes.size, endings: group.endings.size, menus: counts.length,
      selected: counts.reduce((sum, n) => sum + n, 0), varied: counts.filter(n => n > 1).length
    };
  });
}
