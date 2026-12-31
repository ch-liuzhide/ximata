import {
  createControls, deskHint, initialInspection, seat,
  type DeskView, type DisplayState, type Inspection, type Occupant, type Rect,
} from './studio.js';

export type Surface = 'main' | 'left' | 'phone' | 'ui';
export type Target = {
  key: string;
  rect: Rect;
  surface: Surface;
  label: string;
  run: (x?: number, y?: number) => void;
};

/**
 * The original Studio interaction contract owns the LCD hit areas, labels,
 * filters and choice associations. Keep its controls off-document; the
 * platform uses their logical rectangles on a single projected canvas.
 * Only the active search field enters the page, for browser IME support.
 */
export class Inspector {
  readonly ui: Inspection;
  readonly controls?: ReturnType<typeof createControls>;
  readonly targets: Target[] = [];
  state?: DisplayState;
  target: string | null = null;
  changed = true;
  report = '';
  private input?: HTMLInputElement;
  private host?: HTMLElement;
  private announcement?: HTMLDivElement;
  private readonly buttons = new Map<string, HTMLButtonElement>();
  private readonly main = document.createElement('div');
  private readonly left = document.createElement('div');

  constructor(
    readonly view: DeskView | null,
    readonly occupants: Occupant[],
    private readonly jump: (id: string) => void,
    private readonly openLeft: () => void,
  ) {
    this.ui = view ? initialInspection(view) : { pick: null, source: 'all', query: '' };
    if (!view) {
      for (const a of occupants) {
        this.targets.push({
          key: 'slot-' + a.id, rect: seat(a.index), surface: 'phone',
          get label() { return a.displayName + (a.away ? ' · 空位' : a.talking ? ' · 正在说话' : ' · 在窗内'); },
          run: () => {
            this.ui.pick = this.ui.pick === a.id ? null : a.id;
            this.changed = true;
          },
        });
      }
      return;
    }
    this.main.hidden = Boolean(view.onlySide);
    this.controls = createControls(this.main, this.left, view, this.ui, {
      refresh: () => { this.changed = true; this.target = null; },
      jump: id => this.jump(id),
      choose: next => { this.target = next; },
      report: message => { this.report = message; },
    });
    for (const [plane, surface] of [[this.left, 'left'], [this.main, 'main']] as const) {
      for (const el of Array.from(plane.querySelectorAll<HTMLInputElement | HTMLButtonElement>('[data-desk]'))) {
        const { left, top, width, height } = el.style;
        const key = el.dataset.desk!;
        const rect: Rect = [parseFloat(left), parseFloat(top), parseFloat(width), parseFloat(height)];
        if (el instanceof HTMLInputElement) this.input = el;
        else this.buttons.set(key, el);
        this.targets.push({
          key, rect, surface,
          get label() {
            const label = el.getAttribute('aria-label') || el.title || (el instanceof HTMLInputElement ? el.placeholder : '');
            const seat = key.startsWith('slot-') && occupants.find(a => a.id === key.slice(5));
            return seat && !seat.away ? label.replace(' · 空位', '') : label;
          },
          run: (x, y) => {
            if (el instanceof HTMLInputElement) {
              this.openLeft();
              this.edit();
              return;
            }
            if (key.startsWith('slot-') && !view.jumping && x !== undefined && y !== undefined && y - rect[1] < 177) {
              // The sill still belongs to the home slot. Above it, a guest
              // is identified by the actual animated position, not seat ID.
              const guest = this.nearest(x, y);
              if (guest) {
                this.buttons.get('slot-' + guest)?.click();
                return;
              }
            }
            el.click();
          },
        });
      }
    }
  }

  private nearest(x: number, y: number) {
    let nearest: string | undefined;
    let best = Infinity;
    for (const actor of this.state?.actors.values() ?? []) {
      const ax = actor.x + actor.h * actor.p.dx, ay = actor.y - actor.h * (.55 - actor.p.dy);
      const dist = Math.hypot((x - ax) * 1.25, y - ay);
      if (dist < actor.h * .61 && dist < best) {
        best = dist;
        nearest = actor.id;
      }
    }
    return nearest;
  }

  /** Visitors can cross the narrow gap between two button rectangles. */
  visitor(x: number, y: number): Target | undefined {
    if (!this.view?.inspect) return;
    const id = this.nearest(x, y);
    return id ? this.targets.find(t => t.key === 'slot-' + id) : undefined;
  }

  visible(target: Target): boolean {
    return !this.buttons.get(target.key)?.hidden;
  }

  sync(state: DisplayState) {
    this.state = state;
    this.controls?.sync(state, this.changed || Boolean(this.ui.pick) || state.late || this.wasLate !== state.late);
    this.wasLate = state.late;
    this.changed = false;
  }

  private wasLate?: boolean;

  hint(mode: string): string {
    if (!this.view) return '点窗口查看当前状态';
    return this.report || deskHint(this.view, mode, true);
  }

  mount(host: HTMLElement | null) {
    if (host) this.host = host;
  }

  announce(value: string) {
    if (!this.host) return;
    if (!this.announcement) {
      this.announcement = document.createElement('div');
      this.announcement.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);pointer-events:none';
      this.announcement.setAttribute('role', 'status');
      this.host.appendChild(this.announcement);
    }
    this.announcement.textContent = value;
  }

  get editing(): boolean {
    return Boolean(this.input?.isConnected);
  }

  /** Coordinates match the search box beside the enlarged vertical LCD. */
  edit() {
    const el = this.input;
    if (!el || !this.host) return;
    if (!el.isConnected) {
      el.style.cssText = [
        'position:absolute', 'box-sizing:border-box', 'margin:0', 'outline:0', 'border:0',
        'left:53.125%', 'top:26.94%', 'transform:translateY(-50%)',
        'width:30.21%', 'height:max(18px,6.48%)',
        'z-index:2', 'padding:0 1%', 'border-radius:10px',
        'font:540 max(16px,min(1.78vw,3.16vh)) "PingFang SC","Microsoft YaHei",sans-serif',
        'color:#f8f9ff', 'background:#14263c', 'caret-color:#86f0da', 'user-select:text', '-webkit-user-select:text',
      ].join(';');
      el.placeholder = '输入要找的原文';
      el.setAttribute('autocapitalize', 'off');
      el.setAttribute('autocomplete', 'off');
      el.onkeydown = e => {
        e.stopPropagation();
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === 'Enter' || e.key === 'Escape' || e.key === 'Tab') {
          e.preventDefault();
          this.finishEdit();
        }
      };
      el.onkeyup = el.onkeypress = e => e.stopPropagation();
      el.onpointerdown = el.onclick = e => e.stopPropagation();
      // The Studio field is normally attached to its LCD. After focus leaves
      // the native editor, its text is painted into the canvas again.
      el.addEventListener('blur', () => el.remove(), { once: true });
      this.host.appendChild(el);
    }
    el.focus({ preventScroll: true });
    el.select();
  }

  finishEdit() {
    this.input?.blur();
    this.input?.remove();
    this.ui.typing = false;
    this.changed = true;
  }

  destroy() {
    this.finishEdit();
    this.announcement?.remove();
    this.controls?.remove();
    this.host = undefined;
  }
}
