import type { ScriptManifest, ScriptNode } from '../core/types';
import { Inspector, type Target } from './desk/inspector';
import { paintPhone, phoneSeats } from './desk/handset';
import { contains, insetLogFooter, MAIN_SIZE, PHONE_SIZE, SIDE_SIZE } from './desk/projection';
import { backdrop, display, layout, toolbar, type Background, type Layout, type Lens } from './desk/viewfinder';
import {
  deskView, durations, manual, paint, preload, ready, running, seat,
  type Desktop,
} from './desk/studio.js';

type Context = CanvasRenderingContext2D;
type Point = [number, number];
type Invitation = { ids: readonly string[]; lit: boolean };

// Both lenses share the 1280-wide seat grid. Draw onto the source
// bitmap so the colored border survives the perspective projection.
function lightSeats(ctx: Context, inspector: Inspector, ids: readonly string[]) {
  ctx.save();
  const scale = ctx.canvas.width / MAIN_SIZE[0];
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  for (const a of inspector.occupants) {
    if (!ids.includes(a.id) || a.away) continue;
    const [x, y, w, h] = seat(a.index);
    ctx.beginPath();
    ctx.roundRect(x + 2, y + 2, w - 4, h - 4, 20);
    ctx.strokeStyle = ctx.shadowColor = a.color;
    ctx.shadowBlur = 14 * scale;
    ctx.lineWidth = 11;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#fffdf2';
    ctx.stroke();
  }
  ctx.restore();
}

function bitmap() {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('无法创建 OmniAI 画布');
  return ctx;
}

function resize(ctx: Context, size: Point, k: number): boolean {
  const w = Math.round(size[0] * k), h = Math.round(size[1] * k);
  if (ctx.canvas.width === w && ctx.canvas.height === h) return false;
  ctx.canvas.width = w;
  ctx.canvas.height = h;
  return true;
}

/**
 * Browser adapter for the existing 1704 desk and handheld views.
 * All coordinates use the game's 1920 × 1080 stage. The simulated devices
 * have no access to real audio, video or network APIs. The original story
 * buttons are the only way to commit a choice.
 */
export class WebDesk {
  private readonly config?: Desktop;
  private node?: ScriptNode;
  private inspector?: Inspector;
  private readonly main = bitmap();
  private readonly left = bitmap();
  private mode: Lens = 'normal';
  private screens?: Layout;
  private targets: Target[] = [];
  private focus: string | null = null;
  private jump?: { id: string; start: number };
  private time = 0;
  private painted = -Infinity;
  private motion = false;
  private lit = false;
  private loading?: Promise<void>;
  private leftRevision = 0;
  private mainRevision = 0;

  constructor(private readonly manifest: ScriptManifest) {
    this.config = manifest.desktop as Desktop;
  }

  preload(): Promise<void> {
    this.loading ??= preload().then(() => {
      if (this.inspector) this.inspector.changed = true;
    });
    return this.loading;
  }

  get expanded(): boolean {
    return this.mode !== 'normal';
  }

  get choiceTarget(): string | null {
    return this.inspector?.target ?? null;
  }

  reset(): void {
    this.inspector?.destroy();
    this.inspector = this.screens = this.node = this.jump = undefined;
    this.mode = 'normal';
    this.focus = null;
    this.targets = [];
    this.painted = -Infinity;
    this.time = 0;
  }

  private switchLens = (mode: Lens) => {
    if (!this.inspector) return;
    if (this.mode !== mode) this.inspector.finishEdit();
    this.mode = mode;
    this.focus = null;
    this.targets = [];
    this.inspector.changed = true;
  };

  private enter(node: ScriptNode) {
    this.reset();
    this.node = node;
    const view = node.desk ? deskView(node, this.manifest) : null;
    const occupants = view?.items ?? phoneSeats(this.config!, this.manifest, node);
    this.inspector = new Inspector(view, occupants, id => {
      if (this.motion) this.jump = { id, start: this.time };
      else {
        // In reduced motion, acknowledge the tap without moving the preset.
        const a = occupants.find(item => item.id === id);
        this.inspector?.announce((a?.displayName ?? '') + ' · 已减少动态效果');
      }
    }, () => this.switchLens('left'));
    if (!this.loading && !ready()) {
      // Loss of one atlas still leaves the written names, seats and controls.
      void this.preload().catch(e => console.warn('OmniAI 头像图集载入失败', e));
    }
  }

  draw(c: Context, shot: ScriptNode, seconds: number, motion: boolean, bg?: Background, invitation?: Invitation): void {
    if (!this.config || (!shot.desk && shot.omni?.device !== '手机') || shot.anchors?.cg ||
      shot.location?.startsWith('过场 · ') || (shot.desk && !this.config.views?.[shot.desk])) {
      if (this.node) this.reset();
      return;
    }
    if (this.node?.id !== shot.id) this.enter(shot);
    const inspector = this.inspector!;
    inspector.mount(c.canvas.parentElement);
    const pending = invitation?.ids;
    if (this.lit !== Boolean(invitation?.lit)) {
      this.lit = Boolean(invitation?.lit);
      inspector.changed = true;
    }
    // Keep zoom, selection and keyboard focus while somebody steps out.
    for (const a of inspector.occupants) {
      const away = Boolean(shot.omni?.away?.includes(a.id) && !pending?.includes(a.id));
      if (away !== a.away) {
        a.away = away;
        inspector.changed = true;
      }
    }
    const compact = Boolean(shot.omni?.away?.length || shot.choices?.length);
    const screens = layout(this.mode, inspector, compact, bg);
    if (this.motion !== motion || this.screens !== screens || seconds < this.time) inspector.changed = true;
    this.screens = screens;
    this.motion = motion;
    this.time = Math.max(0, seconds);
    // The Studio painter samples the occupants from the script node, while
    // hit testing and phone mode use the Inspector. Give both the same seats.
    const screenNode = pending && shot.omni?.away
      ? { ...shot, omni: { ...shot.omni, away: shot.omni.away.filter(id => !pending.includes(id)) } }
      : shot;
    this.sample(screenNode, inspector, this.lit ? pending : undefined);
    c.save();
    c.lineJoin = c.lineCap = 'round';
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = 'high';
    backdrop(c, screens, inspector, bg);
    if (screens.left) display(c, screens.left, this.left.canvas, this.leftRevision, !screens.plate);
    if (screens.main) display(c, screens.main, this.main.canvas, this.mainRevision, !screens.plate);
    if (screens.phone) display(c, screens.phone, this.main.canvas, this.mainRevision, true, true);
    this.targets = toolbar(c, screens, this.mode, inspector, this.switchLens, this.focus);
    c.restore();
  }

  /** Repaint active LCDs at up to 25 fps. The vertical log is static apart
   * from the seventh receipt and explicit interactions. */
  private sample(node: ScriptNode, inspector: Inspector, lights?: readonly string[]) {
    const { view } = inspector;
    const k = this.expanded ? 1.5 : 1;
    const mainChanged = resize(this.main, view ? MAIN_SIZE : PHONE_SIZE, k);
    const leftChanged = view && resize(this.left, SIDE_SIZE, k);
    const active = this.motion && (view ? running(node, view) : !node.omni?.idle);
    if (!this.motion) this.jump = undefined;
    const progress = this.jump ? Math.max(0, (this.time - this.jump.start) / durations.jump) : 0;
    const tap = this.jump && progress < 1 ? { id: this.jump.id, progress } : null;
    const animating = this.jump || (active && (!view || !manual(node) || this.painted < 1.36));
    if (!mainChanged && !leftChanged && !inspector.changed && this.time >= this.painted &&
      (!animating || this.time - this.painted < 1 / 25)) return;

    this.painted = this.time;
    this.mainRevision++;
    if (progress >= 1) this.jump = undefined;
    const t = active ? this.time : null;
    if (!view) {
      paintPhone(this.main, inspector.occupants, inspector.ui, t);
      if (lights) lightSeats(this.main, inspector, lights);
      inspector.changed = false;
      return;
    }
    const side = leftChanged || inspector.changed || !inspector.state || inspector.state.late ? this.left : null;
    const state = paint(view.onlySide ? null : this.main, side, node, this.manifest, t, tap, inspector.ui, view);
    if (lights && !view.onlySide) lightSeats(this.main, inspector, lights);
    if (side) {
      if (this.screens?.plate) insetLogFooter(side, view);
      this.leftRevision++;
    }
    inspector.sync(state);
  }

  private action(x: number, y: number) {
    if (!this.screens) return;
    const left = this.screens.left?.local(x, y);
    const main = this.screens.main?.local(x, y);
    const phone = this.screens.phone?.local(x, y);
    const points = { main, left, phone, ui: [x, y] as Point };
    for (const target of this.targets) {
      const at = points[target.surface];
      if (at && contains(target.rect, at[0], at[1])) return { target, at };
    }
    if (main) {
      const target = this.inspector?.visitor(...main);
      if (target) return { target, at: main };
    }
  }

  hit(x: number, y: number): boolean {
    return Boolean(this.action(x, y));
  }

  tap(x: number, y: number): boolean {
    const hit = this.action(x, y);
    this.focus = null;
    if (this.inspector?.editing && hit?.target.key !== 'query' && hit?.target.key !== 'edit') {
      this.inspector.finishEdit();
    }
    if (!hit) return this.expanded;
    hit.target.run(...hit.at);
    return true;
  }

  back(): boolean {
    if (!this.expanded) return false;
    if (this.inspector?.editing) this.inspector.finishEdit();
    else this.switchLens('normal');
    return true;
  }

  /** Keyboard access within the magnifier. The temporary IME field handles
   * its own keys. Never advance the story while inspecting an LCD. */
  key(e: KeyboardEvent): boolean {
    if (!this.inspector || e.ctrlKey || e.altKey || e.metaKey) return false;
    if (e.target instanceof HTMLInputElement || e.isComposing) return this.expanded;
    const key = e.key;
    if (key.toLowerCase() === 'd') {
      if (!e.repeat) {
        if (this.expanded) this.back();
        else this.targets.find(t => t.key === 'zoom')?.run();
      }
    } else if (!this.expanded) return false;
    else if (key === 'Escape') this.back();
    else if (['Tab', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key) && this.targets.length) {
      const delta = (e.shiftKey && key === 'Tab') || key === 'ArrowLeft' || key === 'ArrowUp' ? -1 : 1;
      const current = this.targets.findIndex(t => t.key === this.focus);
      const next = (current < 0 && delta < 0 ? -1 : current + delta) + this.targets.length;
      const target = this.targets[next % this.targets.length];
      this.focus = target.key;
      this.inspector.announce(target.label);
    } else if ((key === 'Enter' || key === ' ') && !e.repeat) {
      this.targets.find(t => t.key === this.focus)?.run();
    }
    e.preventDefault();
    return true;
  }
}
