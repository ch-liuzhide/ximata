import { readFileSync, readdirSync, realpathSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { checkFeedback, checkReport, handoff, revision, screenHistory, session, summarizeReports, versionLine } from './player-session.mjs';

function show(turn, step) {
  const lines = [];
  let scene;
  for (const line of turn.lines) {
    const heading = [line.when, line.place].filter(Boolean).join(' · ');
    if (scene !== heading && heading) lines.push('\n' + heading);
    scene = heading;
    if (line.banner) lines.push(line.banner);
    lines.push(`${line.id} ${line.speaker ? line.speaker + '｜' : ''}${line.text}`);
  }
  if (turn.options) {
    lines.push(`第 ${step} 选` + (turn.meters ? ' · 算力 / 心态  ' + turn.meters : ''));
    if (turn.intent) lines.push(turn.intent);
    for (const o of turn.options) {
      const hint = o.hint && o.hint !== '点击选择' ? '  ' + o.hint : '';
      lines.push(`${o.index}. ${o.locked ? '[锁] ' : ''}${o.label}${hint}`);
    }
    if (turn.pick) lines.push('→ ' + turn.pick);
  }
  if (turn.extra) lines.push(turn.extra);
  console.log(lines.join('\n'));
}

function trace(run) {
  run.turns.forEach((turn, i) => {
    if (!turn.pick) return;
    const { id, when } = turn.lines.at(-1);
    const choice = turn.options[turn.pick - 1];
    const next = run.turns[i + 1].lines[0];
    const locks = turn.options.filter(x => x.locked).map(x => x.index);
    console.log(`${i + 1}. ${when} ${id} #${turn.pick} ${choice.label}` +
      (locks.length ? ` [锁 ${locks}]` : '') + (next ? ` → ${next.id} ${next.text}` : ''));
  });
}

async function play(random, code, move) {
  console.log(versionLine);
  const input = stdin.isTTY && createInterface({ input: stdin, output: stdout });
  try {
    const run = await session({ code, random, async choose(turn, step, token, rolled) {
      if (move !== undefined) {
        if (rolled || !/^[123]$/.test(move)) throw new Error('普通试玩请传一个屏幕序号，随机试玩不接受指定序号。');
        const picked = Number(move);
        move = undefined;
        return picked;
      }
      if (!input && rolled) return rolled;
      show(turn, step);
      console.log('进度 ' + token);
      if (!input) return;
      for (;;) {
        const answer = (await input.question(rolled ? '回车抽选，q 退出 > ' : '选序号，q 退出 > ')).trim();
        if (answer === 'q') return;
        if (rolled && !answer) {
          console.log('抽中 ' + rolled);
          return rolled;
        }
        if (!rolled && /^[123]$/.test(answer) && turn.options[answer - 1]?.locked === false) {
          return Number(answer);
        }
        console.log('请按提示操作，锁定项不可点。');
      }
    } });
    if (move !== undefined) throw new Error('已经到达停点，不能继续选择');
    if (run.ending || run.blocked) show(run.turns.at(-1), run.turns.length);
    if (run.ending) console.log(run.ending.tagline);
    console.log(run.receipt);
  } finally {
    if (input) input.close();
  }
}

// A directory means the full roster. Pass individual files for a smaller playtest.
function reports(path) {
  if (!statSync(path).isDirectory()) return [path];
  const roster = readdirSync(new URL('../.codex/agents/', import.meta.url))
    .filter(f => /^ximata_player_\w+\.toml$/.test(f))
    .map(f => f.slice('ximata_player_'.length, -'.toml'.length));
  const files = readdirSync(path).filter(f => f !== 'README.md' && f.endsWith('.md'));
  const missing = roster.filter(name => !files.includes(name + '.md'));
  if (missing.length) throw new Error(`${path} 尚缺 ${missing.join('、')} 的报告`);
  return files.map(f => join(path, f));
}

function forcedChoices(turns) {
  let total = 0, consecutive = 0, longest = 0, end = 0;
  for (const [i, t] of turns.entries()) {
    if (!t.pick || t.options.filter(o => !o.locked).length !== 1) {
      consecutive = 0;
      continue;
    }
    total++;
    if (++consecutive > longest) {
      longest = consecutive;
      end = i + 1;
    }
  }
  return `${total} 次只有一项可点` + (longest > 1 ? `（最长连续第 ${end - longest + 1}–${end} 选）` : '');
}

async function verify(paths) {
  const files = paths.flatMap(reports);
  if (!files.length) throw new Error('请传入个人报告文件或全员批次目录');
  const checked = new Map();
  for (const file of files) {
    const path = realpathSync(file);
    if (checked.has(path)) continue;
    const markdown = readFileSync(file, 'utf8');
    const { run, refs, preview, samples } = await checkReport(markdown).then(report => ({
      ...report, samples: checkFeedback(markdown, report.run)
    })).catch(error => {
      throw new Error(file + ' ' + error.message);
    });
    if (/^random(-\d+)?\.md$/.test(basename(file)) && !run.seed) throw new Error(file + ' 缺少随机种子');
    checked.set(path, { preview, run });
    const note = preview === revision ? '' : ` · 原预览 ${preview}，本局所读内容一致`;
    console.log(`✓ ${file}  ${run.result} · ${run.picks.length} 选 · ${forcedChoices(run.turns)} · ${refs.size} 个引用节点 · ${samples.size} 处实选核对${note}`);
  }
  for (const group of summarizeReports(checked.values())) {
    const { preview, clicks, single, nodes, endings, menus, selected, varied } = group;
    console.log(`预览 ${preview} · ` + (clicks ? `仅一项可点 ${single}/${clicks}（${(single * 100 / clicks).toFixed(1)}%）` : '未做选择，单项率不适用'));
    console.log(`${group.reports} 份 · ${endings} 个结局 · ${nodes} 个正文节点 · ${menus} 个选择点 · ` +
      `${selected} 个不同选项 · ${varied} 处有人做了不同选择`);
  }
}

const [command, ...args] = process.argv.slice(2);
try {
  if (command === 'play' || command === 'random') {
    if (args.length > 2) throw new Error('只可传进度码和本次的新选择');
    await play(command === 'random', ...args);
  } else if (command === 'handoff') {
    const [sequence, target] = args;
    if (args.length !== 2) throw new Error('需要路线的选择序列和目标节点号');
    const stop = await handoff(sequence === '-' ? '' : sequence, target);
    console.log(versionLine);
    console.log(stop + ' --preview=' + revision);
  } else if (command === 'before' || command === 'through') {
    const [sequence, target, check] = args;
    if (args.length < 2 || args.length > 3 || (check !== undefined && !/^--preview=[a-f0-9]{12}$/.test(check))) {
      throw new Error('需要选择序号和本路拍号或节点号，尚无选择时用 -。可追加 --preview=预览号');
    }
    if (check && check !== '--preview=' + revision) {
      throw new Error('预览号已变，未展示正文。请交接人按原节点重新定位。');
    }
    const visible = await screenHistory(sequence === '-' ? '' : sequence, target, command === 'through');
    console.log(versionLine);
    visible.forEach((turn, i) => show(turn, i + 1));
  } else if (command === 'replay') {
    const [source, target] = args;
    if (!source || args.length > 3) throw new Error('请传复盘码或个人报告，可附节点号或起止段号');
    const run = source.endsWith('.md')
      ? (await checkReport(readFileSync(source, 'utf8'))).run
      : await session({ code: source });
    const showExcerpt = (turn, step) => {
      show(turn, step);
      if (run.ending && turn.lines.at(-1) === run.turns.at(-1).lines.at(-1)) console.log(run.ending.tagline);
    };
    if (args.length === 1) {
      trace(run);
      if (run.ending) console.log(run.ending.tagline);
    } else if (args.length === 2) {
      const at = run.turns.findIndex(t => t.lines.some(line => line.id === target));
      if (at === -1) throw new Error('本局未读到 ' + target);
      const turn = run.turns[at];
      const index = turn.lines.findIndex(line => line.id === target);
      const before = run.turns[at - 1];
      const after = run.turns[at + 1];
      if (before && index < 3) show({ ...before, lines: before.lines.slice(-1) }, at);
      if (index + 3 >= turn.lines.length) {
        showExcerpt({ ...turn, lines: turn.lines.slice(Math.max(0, index - 3)) }, at + 1);
        if (after) showExcerpt({ lines: after.lines.slice(0, 3) });
      } else {
        showExcerpt({ lines: turn.lines.slice(Math.max(0, index - 3), index + 4) });
      }
    } else {
      const start = Number(args[1]), end = Number(args[2]);
      if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start || start > run.turns.length) {
        throw new Error(`段号从 1 到 ${run.turns.length}，末段为最后一次选择之后的正文。`);
      }
      run.turns.slice(start - 1, end).forEach((t, i) => showExcerpt(t, start + i));
    }
    console.log(run.receipt);
  } else if (command === 'verify') {
    await verify(args);
  } else {
    console.log(`node tools/players.mjs play [进度码 [序号]]       从新档盲玩，输入屏幕序号，q 中止
node tools/players.mjs random [随机进度码]        每次回车自动抽选，非交互时一次走完
node tools/players.mjs handoff 选择序列 节点号    派工用，返回已选序号、本路拍号和预览参数
node tools/players.mjs before 已选序列 拍号       只读本路前文，未做选择用 -，编剧用
node tools/players.mjs through 已选序列 拍号      再含目标当屏，不显示后续，审稿用
派工时在 before 或 through 后整行粘贴 handoff 给的参数，--preview=预览号 会在读稿前核对版本
复核时拍号可换成节点号，追加 @thought 或 @ending 可单独核对当屏心声或结局卡
node tools/players.mjs replay 复盘码 [起段 末段]    复盘选择，指定段号则显示正文
node tools/players.mjs replay 个人报告.md 节点号   查看报告中某一处的实际上下文
node tools/players.mjs verify 个人报告.md ...       复盘并核对记录与引用
node tools/players.mjs verify 批次目录             复盘并检查全员报告是否齐全`);
    if (command) process.exitCode = 1;
  }
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
