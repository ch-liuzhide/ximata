import type { ScriptManifest, ScriptNode } from '../../core/types';
import {
  box, dot, draw, durations, gold, gradient, mint, orbit, pose, quiet, sans, seat, snow, text, windowPane,
  type Desktop, type Inspection, type Occupant, type Rect,
} from './studio.js';
import { Plane, PHONE_SIZE } from './projection';

type Context = CanvasRenderingContext2D;

export function phoneSeats(config: Desktop, manifest: ScriptManifest, node: ScriptNode): Occupant[] {
  return config.slots.map((slot, index) => {
    const person = manifest.characters[slot.id]!;
    const away = node.omni?.away?.includes(slot.id) ?? false;
    return {
      ...slot, index, displayName: person.displayName, color: person.color,
      away, talking: !away && !node.omni?.idle && slot.id === node.speaker,
    };
  });
}

/** The handset is a window onto the same seven seats. Never copy the desktop
 * log or its hardware controls into the phone's call view. */
export function paintPhone(ctx: Context, people: Occupant[], ui: Inspection, time: number | null) {
  const t = time ?? 0;
  const pick = people.find(a => a.id === ui.pick);
  const active = people.find(a => a.talking);
  const status = pick ?? active;
  const absent = people.filter(a => a.away).length;
  ctx.save();
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.setTransform(ctx.canvas.width / PHONE_SIZE[0], 0, 0, ctx.canvas.height / PHONE_SIZE[1], 0, 0);
  box(ctx, 0, 0, ...PHONE_SIZE, 0, gradient(ctx, 0, PHONE_SIZE[1], '#101a34', '#1b2949', '#101931'));
  orbit(ctx, 71, 44);
  text(ctx, 'OmniAI', 115, 44, 34, snow, 730);
  box(ctx, 266, 28, 2, 28, 1, '#718ab3ab');
  text(ctx, '手机', 291, 44, 25, quiet, 550);
  for (let i = 0; i < 4; i++) box(ctx, 1137 + 10 * i, 52 - i * 5, 7, 7 + i * 5, 2, mint);
  box(ctx, 1190, 35, 42, 22, 6, null, quiet, 2);
  box(ctx, 1194, 39, 31, 14, 3, mint);
  box(ctx, 1235, 41, 3, 10, 1, quiet);
  for (const a of people) {
    const [x, y, w] = seat(a.index);
    windowPane(ctx, a, { cue: {} }, { t, still: time === null, late: false }, ui);
    if (a.away) continue;
    const p = pose('idle', time === null ? 0 : (t / durations.idle + a.index * .146) % 1);
    if (a.talking && time !== null) {
      p.leftArm += .29 + .13 * Math.sin(t * 5.3);
      p.head += .034 * Math.sin(t * 3.8);
    }
    draw(ctx, a.id, x + w / 2, y + 170, 151, 'base', p, { shadow: true });
  }
  const [x, y, w, h] = seat(7), cx = x + w / 2;
  box(ctx, x, y, w, h, 20, '#101c34', '#91baf452', 2);
  if (status) {
    const tone = status.away ? quiet : status.talking ? mint : gold;
    text(ctx, status.displayName, cx, y + 62, 32, snow, 680, 'center', sans, w - 28);
    text(ctx, status.away ? '已离屏' : status.talking ? '正在说话' : '在窗内', cx, y + 107,
      25, tone, 550, 'center');
    for (let j = 0; j < 13; j++) {
      const energy = status.talking ? 15 + 12 * Math.cos((j - 6) * .48) : 0;
      const amp = 6 + energy * (time === null ? 1 : 1 + .5 * Math.sin(t * 11 + j * 2.9));
      box(ctx, cx + (j - 6) * 13 - 4, y + 168 - amp / 2, 8, amp, 4, tone);
    }
  } else {
    orbit(ctx, cx, y + 58, 1.2);
    text(ctx, people.length + ' 个窗口', cx, y + 120, 30, snow, 630, 'center');
    text(ctx, absent ? absent + ' 个空位' : '点窗口查看', cx, y + 167, 23, quiet, 530, 'center');
  }
  box(ctx, 523, 583, 234, 7, 4, '#daeaffb8');
  ctx.restore();
}

export function handset(frame: Rect): Plane {
  return new Plane(PHONE_SIZE, frame);
}

export function phoneTrim(ctx: Context, frame: Rect) {
  const [x, y, w, h] = frame;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w / PHONE_SIZE[0], h / PHONE_SIZE[1]);
  const [a, b] = PHONE_SIZE;
  const edge = gradient(ctx, -15, b + 28, '#566188', '#ebdbce', '#384057', '#938ca5');
  ctx.shadowColor = '#070d23a8';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 14;
  box(ctx, -32, -18, a + 52, b + 36, 64, '#0d1021', edge, 5);
  ctx.shadowColor = 'transparent';
  box(ctx, 103, -24, 93, 6, 3, '#7c7791');
  box(ctx, 207, -24, 93, 6, 3, '#7c7791');
  box(ctx, a - 336, b + 18, 129, 6, 3, '#8d89a6');
  box(ctx, -23, 265, 12, 77, 6, '#272a3c');
  dot(ctx, -17, 285, 5, '#090e1d');
  dot(ctx, -17, 284, 2, '#5368a5');
  ctx.restore();
}
