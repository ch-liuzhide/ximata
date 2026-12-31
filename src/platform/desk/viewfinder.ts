import { Plane, MAIN_SIZE, SIDE_SIZE, insetFooter, room } from './projection';
import { handset, phoneTrim } from './handset';
import type { Inspector, Target } from './inspector';
import {
  box, gold, gradient, icon, mint, quiet, records, sans, snow, text, type Rect,
} from './studio.js';

export type Lens = 'normal' | 'pair' | 'left' | 'main' | 'phone';
export type Background = { key: string; image?: CanvasImageSource | null };
export type Layout = {
  main?: Plane;
  left?: Plane;
  phone?: Plane;
  plate?: ReturnType<typeof room>;
  zoom?: Rect;
};
type Context = CanvasRenderingContext2D;

const wide = room(false);
const compact = room(true);
const layouts = {
  pair: { left: new Plane(SIDE_SIZE, [36, 58, 459, 816]), main: new Plane(MAIN_SIZE, [518, 76, 1376, 774]) },
  left: { left: new Plane(SIDE_SIZE, [703.5, 15, 513, 912]) },
  search: { left: new Plane(SIDE_SIZE, [234, 31, 495, 880]) },
  main: { main: new Plane(MAIN_SIZE, [156, 17, 1600, 900]) },
  phone: { phone: handset([104, 65, 1728, 821]) },
  close: { left: new Plane(SIDE_SIZE, [784, 114, 352, 626]), zoom: [1174, 628, 205, 70] },
  mobile: { phone: handset([400, 131, 1120, 532]), zoom: [1302, 692, 215, 64] },
  mobileSmall: { phone: handset([118, 148, 988, 469]), zoom: [890, 653, 217, 70] },
  inset: { left: new Plane(SIDE_SIZE, [209, 115, 351, 624]),
    main: new Plane(MAIN_SIZE, [586, 121, 1088, 612]), zoom: [1700, 601, 169, 76] },
  insetSmall: { left: new Plane(SIDE_SIZE, [67, 171, 270, 480]),
    main: new Plane(MAIN_SIZE, [361, 178, 824, 464]), zoom: [952, 675, 220, 70] },
  room: { main: wide.main, left: wide.left, plate: wide, zoom: [1671, 596, 221, 84] },
  roomSmall: { main: compact.main, left: compact.left, plate: compact, zoom: [898, 638, 225, 68] },
} satisfies Record<string, Layout>;

const wideMonitor=(key:string)=>['bg_desk_midnight','bg_desk_day','bg_1704_mouse_floor_night'].includes(key)

export function layout(mode: Lens, inspector: Inspector, small: boolean, bg?: Background): Layout {
  const v = inspector.view;
  if (mode !== 'normal') return mode === 'left' && v?.raw ? layouts.search : layouts[mode];
  if (!v) return small ? layouts.mobileSmall : layouts.mobile;
  if (v.onlySide) return layouts.close;
  if (bg?.image && wideMonitor(bg.key)) {
    return small ? layouts.roomSmall : layouts.room;
  }
  return small ? layouts.insetSmall : layouts.inset;
}

function frame(c: Context, [x, y, w, h]: Rect) {
  c.save();
  c.shadowBlur = 26;
  c.shadowOffsetY = 9;
  c.shadowColor = '#06081bd9';
  box(c, x - 10, y - 10, w + 20, h + 20, 19, '#0a1021', '#99a4c4ad', 2);
  c.restore();
}

const defocused = new WeakMap<CanvasImageSource, HTMLCanvasElement>();

/** In the account close-up there is no main LCD, even in the background.
 * Pick up only the lamp and leaves to the left of the portrait display. */
function closeBackground(c: Context, bg?: Background) {
  box(c, 0, 0, 1920, 1080, 0, gradient(c, 0, 1080, '#121832', '#1b2542', '#090f24'));
  if (!bg?.image || !wideMonitor(bg.key)) return;
  let lamp = defocused.get(bg.image);
  if (!lamp) {
    lamp = document.createElement('canvas');
    lamp.width = 32;
    lamp.height = 18;
    const ctx = lamp.getContext('2d')!;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bg.image, 4, 170, 448, 252, 0, 0, 32, 18);
    defocused.set(bg.image, lamp);
  }
  c.save();
  c.globalAlpha *= .32;
  c.drawImage(lamp, 0, 0, 1920, 1080);
  c.restore();
  const shade = c.createLinearGradient(0, 0, 1810, 135);
  shade.addColorStop(0, '#09132a22');
  shade.addColorStop(.44, '#0c1431b0');
  shade.addColorStop(1, '#0d1634f4');
  box(c, 0, 0, 1920, 1080, 0, shade);
}

export function backdrop(c: Context, screens: Layout, inspector: Inspector, bg?: Background) {
  if (!screens.zoom) {
    box(c, 0, 0, 1920, 1080, 0, gradient(c, 0, 1080, '#111939f8', '#0b1125fa', '#0f1425'));
  }
  if (screens.plate && bg?.image) {
    c.drawImage(bg.image, ...screens.plate.image);
    if (!['both', 'camera'].includes(inspector.view!.input)) {
      const [x, y, w, h] = screens.plate.lid;
      box(c, x, y, w, h, 8, gradient(c, y, h, '#43445c', '#24263c'), '#16192e', 3);
      c.beginPath();
      c.moveTo(x + .38 * w, y + .77 * h);
      c.lineTo(x + .64 * w, y + .23 * h);
      c.strokeStyle = '#ffb29e';
      c.lineWidth = 4;
      c.stroke();
    }
  } else if (screens.phone) {
    phoneTrim(c, screens.phone.frame);
  } else {
    if (screens.zoom && inspector.view?.onlySide) closeBackground(c, bg);
    else if (screens.zoom) box(c, 0, 0, 1920, 1080, 0, '#070c1c48');
    if (screens.main) frame(c, screens.main.frame);
    if (screens.left) frame(c, screens.left.frame);
  }
}

export function display(c: Context, plane: Plane, bitmap: HTMLCanvasElement,
  revision: number, curved: boolean, phone = false) {
  c.save();
  if (curved) {
    c.beginPath();
    c.roundRect(...plane.frame, phone ? 42 * plane.frame[2] / 1280 : 12);
    c.clip();
  }
  plane.paint(c, bitmap, revision);
  c.restore();
}

function button(c: Context, targets: Target[], key: string, label: string, rect: Rect,
  run: () => void, glyph?: string, marked = false) {
  const [x, y, w, h] = rect, cx = x + w / 2, cy = y + h / 2 + 1;
  const fill = marked ? mint : '#101932ec', ink = marked ? '#152942' : snow;
  box(c, ...rect, h / 2, fill, marked ? mint : '#adc9ec8c', 1.8);
  if (glyph) icon(c, glyph, x + 39, cy, 27, marked ? ink : mint);
  text(c, label, cx + (glyph ? 17 : 0), cy, 27, ink, 600, 'center', sans, w - (glyph ? 65 : 24));
  targets.push({ key, rect, surface: 'ui', label, run });
}

/** In portrait-LCD inspection, repeat only matching received records at
 * reading size. The buttons dispatch the same row actions as the original. */
function search(c: Context, inspector: Inspector, targets: Target[]) {
  const v = inspector.view!;
  const log = records(v, inspector.ui, inspector.state?.late ?? false);
  const { query } = log;
  const sideTarget = (key: string) => inspector.targets.find(t => t.key === key && inspector.visible(t));
  text(c, '查找原文', 899, 123, 50, snow, 660);
  text(c, '搜索范围仅限左屏已收到的文字', 901, 185, 28, quiet);
  const field: Rect = [897, 240, 737, 101];
  box(c, ...field, 25, '#14263c', inspector.editing ? gold : '#94cbe69c', 2);
  icon(c, 'search', 954, 290, 39, mint);
  if (!inspector.editing) {
    text(c, query || '输入要找的原文', 1014, 292, 33, query ? snow : quiet, 550, 'left', sans, 568);
  }
  targets.push({ key: 'edit', surface: 'ui', label: '输入要找的原文', rect: field, run: () => inspector.edit() });
  const lookup = sideTarget('lookup');
  if (lookup) button(c, targets, 'lookup-wide', lookup.label, [1323, 365, 312, 65], lookup.run, query ? 'close' : 'search');
  text(c, '匹配 ' + log.matches.length + ' 条', 901, 398, 31, log.matches.length ? mint : gold, 640);
  if (log.matches.length === 0) {
    text(c, '没有匹配的原文', 901, 541, 39, snow, 550);
    return;
  }
  log.matches.forEach((person, i) => {
    const y = 481 + i * 65;
    const row: Rect = [899, y - 30, 735, 60];
    if (person.id === inspector.ui.pick) box(c, ...row, 15, '#293b55', gold, 1.8);
    dotColor(c, 932, y, person.color);
    text(c, person.displayName, 964, y + 1, 30, snow, 590);
    if (person.source) text(c, person.source === 'local' ? '本机' : '联网', 1364, y + 1, 25, quiet);
    text(c, person.reply, 1598, y + 1, 32, mint, 650, 'right');
    const target = sideTarget('row-' + person.id);
    if (target) targets.push({ ...target, key: 'wide-' + target.key, rect: row, surface: 'ui' });
  });
}

function dotColor(c: Context, x: number, y: number, color: string) {
  box(c, x - 8, y - 8, 16, 16, 8, color, '#ffffff88', 2);
}

export function toolbar(c: Context, screens: Layout, mode: Lens, inspector: Inspector,
  go: (mode: Lens) => void, focus: string | null) {
  const targets: Target[] = inspector.targets.filter(t =>
    t.surface !== 'ui' && Boolean(screens[t.surface]) && inspector.visible(t))
    .map(t => screens.plate && t.key.startsWith('tally-') ? { ...t, rect: insetFooter(t.rect) } : t);
  const onlyLeft = inspector.view?.onlySide;
  if (mode === 'normal') {
    const dest = !inspector.view ? 'phone' : onlyLeft ? 'left' : 'pair';
    button(c, targets, 'zoom', '放大查看', screens.zoom!, () => go(dest), 'search');
    return targets;
  }
  if (mode === 'left' && inspector.view?.raw) search(c, inspector, targets);
  const tabs = inspector.view && !onlyLeft;
  const hint = inspector.hint(mode);
  if (tabs) {
    const views = [['pair', '双屏'], ['left', '左屏'], ['main', '主屏']] as const;
    views.forEach(([lens, label], i) => {
      button(c, targets, 'mode-' + lens, label, [45 + i * 156, 963, 141, 79], () => go(lens), undefined, mode === lens);
    });
  }
  const chosen = Boolean(inspector.target);
  button(c, targets, 'back', chosen ? '返回看选项' : '返回剧情',
    [1625, 963, 251, 79], () => go('normal'), chosen ? 'arrow' : 'close', chosen);
  const focusTarget = targets.find(t => t.key === focus);
  const label = focusTarget?.label || hint;
  const width = tabs ? 1015 : 1490;
  text(c, label, tabs ? 1055 : 817, 1003, 29, focusTarget ? gold : quiet, 550, 'center', sans, width);
  if (focusTarget) {
    c.save();
    c.strokeStyle = gold;
    c.lineWidth = 4;
    const { rect, surface } = focusTarget;
    if (surface === 'ui') {
      c.beginPath();
      c.roundRect(...rect, 21);
      c.stroke();
    } else c.stroke(screens[surface]!.outline(rect));
    c.restore();
  }
  return targets;
}
