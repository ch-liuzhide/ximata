import {lcdPosition,main,side,sideMask,type Quad} from '../../ui/lcd';
import type { DeskView, Rect } from './studio.js';

type Context = CanvasRenderingContext2D;
type Point = [number, number];
type MeshFace = { clip: Path2D; transform: [number, number, number, number, number, number] };
type Projection = { ctx: Context; revision: number };

export const contains = ([x, y, w, h]: Rect, px: number, py: number): boolean =>
  px >= x && py >= y && px < x + w && py < y + h;

function polygon(points: Point[]): Path2D {
  const path = new Path2D();
  for (const [x, y] of points) path.lineTo(x, y);
  path.closePath();
  return path;
}

/** One map for textured surfaces, cursor positions and keyboard focus. */
export class Plane {
  private readonly quad: Quad;
  private readonly clip?: Path2D;
  private readonly mesh: MeshFace[] = [];
  private readonly cache = new WeakMap<HTMLCanvasElement, Projection>();

  constructor(readonly size: Point, readonly frame: Rect, quad?: Quad, mask?: Point[]) {
    const [x, y, w, h] = frame;
    this.quad = quad ?? [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    if (!quad) return;
    this.clip = polygon(mask ? mask.map(([u, v]) => this.project(u / 100, v / 100)) : quad);
    // Subdivide only the physical screens. Each triangle samples the same
    // bitmap, with a one-pixel bleed to keep antialiased diagonals seamless.
    const cols = size[0] > size[1] ? 5 : 3, rows = 4;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      for (const d of [0, 1]) {
        const u = (i + d) / cols, v = (j + d) / rows, sign = d ? -1 : 1;
        const a = this.project(u, v);
        const b = this.project(u + sign / cols, v);
        const c = this.project(u, v + sign / rows);
        const e = sign * cols * (b[0] - a[0]), f = sign * cols * (b[1] - a[1]);
        const g = sign * rows * (c[0] - a[0]), k = sign * rows * (c[1] - a[1]);
        const tx = a[0] - e * u - g * v, ty = a[1] - f * u - k * v;
        const cx = (a[0] + b[0] + c[0]) / 3, cy = (a[1] + b[1] + c[1]) / 3;
        const clip = polygon([a, b, c].map(([x, y]) => [x + (x - cx) * .045, y + (y - cy) * .045]));
        this.mesh.push({ clip, transform: [e / size[0], f / size[0], g / size[1], k / size[1], tx, ty] });
      }
    }
  }

  private project(u: number, v: number): Point {
    return lcdPosition(this.quad, u, v);
  }

  /** Invert the convex quad. All hits are subsequently tested in LCD units. */
  local(x: number, y: number): Point | null {
    if (!contains(this.frame, x, y)) return null;
    const [ox, oy, w, h] = this.frame;
    let u = (x - ox) / w, v = (y - oy) / h;
    if (this.clip) {
      const [a, b, c, d] = this.quad;
      for (let s = 0; s < 3; s++) {
        const [px, py] = this.project(u, v);
        const jx = (b[0] - a[0]) * (1 - v) + (c[0] - d[0]) * v;
        const jy = (b[1] - a[1]) * (1 - v) + (c[1] - d[1]) * v;
        const kx = (d[0] - a[0]) * (1 - u) + (c[0] - b[0]) * u;
        const ky = (d[1] - a[1]) * (1 - u) + (c[1] - b[1]) * u;
        const det = jx * ky - jy * kx;
        u += ((x - px) * ky - (y - py) * kx) / det;
        v += ((y - py) * jx - (x - px) * jy) / det;
      }
      if (u < 0 || u >= 1 || v < 0 || v >= 1) return null;
    }
    return [u * this.size[0], v * this.size[1]];
  }

  outline([x, y, w, h]: Rect): Path2D {
    const [a, b] = this.size;
    return polygon([this.project(x / a, y / b), this.project((x + w) / a, y / b),
      this.project((x + w) / a, (y + h) / b), this.project(x / a, (y + h) / b)]);
  }

  paint(ctx: Context, bitmap: HTMLCanvasElement, revision: number): void {
    if (!this.clip) {
      ctx.drawImage(bitmap, ...this.frame);
      return;
    }
    // Rasterise at the final camera scale. A still LCD, or a render tick
    // between animation frames, needs only one blit onto the game stage.
    const [x, y, w, h] = this.frame;
    const dx = Math.floor(x) - 1, dy = Math.floor(y) - 1;
    let copy = this.cache.get(bitmap);
    if (!copy) {
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(w) + 3;
      canvas.height = Math.ceil(h) + 3;
      const layer = canvas.getContext('2d')!;
      layer.imageSmoothingQuality = 'high';
      copy = { ctx: layer, revision: -1 };
      this.cache.set(bitmap, copy);
    }
    const layer = copy.ctx;
    if (copy.revision !== revision) {
      layer.clearRect(0, 0, layer.canvas.width, layer.canvas.height);
      layer.save();
      layer.translate(-dx, -dy);
      layer.clip(this.clip);
      for (const face of this.mesh) {
        layer.save();
        layer.clip(face.clip);
        layer.transform(...face.transform);
        layer.drawImage(bitmap, 0, 0, ...this.size);
        layer.restore();
      }
      layer.restore();
      copy.revision = revision;
    }
    ctx.drawImage(layer.canvas, dx, dy);
  }
}

export const MAIN_SIZE: Point = [1280, 720], SIDE_SIZE: Point = [432, 768], PHONE_SIZE: Point = [1280, 608];

/** The wide shot's foreground leaf covers up to 14% of the lower left
 * corner. Inset just the footer and its hit areas, never the reply rows. */
export function insetFooter([x, y, w, h]: Rect): Rect {
  const margin = 46, scale = 1 - margin / SIDE_SIZE[0];
  return [margin + x * scale, y, w * scale, h];
}

export function insetLogFooter(left: Context, view: DeskView) {
  if (view.side === 'off') return;
  const [w, h] = SIDE_SIZE;
  const y = ['raw', 'ready', 'sending'].includes(view.side) ? 653
    : ['archive', 'system'].includes(view.side) ? 520 : 478;
  const dst = insetFooter([0, y, w, h - y]);
  left.drawImage(left.canvas, 0, y, w, h - y, ...dst);
  left.drawImage(left.canvas, dst[0], y, 1, h - y, 0, y, dst[0], h - y);
}

export function room(compact: boolean) {
  const [k, dx, dy] = compact ? [1.35, -540, -181] : [1.83, -612, -355];
  function screen(corners: Quad, size: Point, mask?: Point[]) {
    const quad = corners.map(([x, y]) => [x * k + dx, y * k + dy]) as Quad;
    const xx = quad.map(([x]) => x), yy = quad.map(([, y]) => y);
    const x = Math.min(...xx), y = Math.min(...yy);
    return new Plane(size, [x, y, Math.max(...xx) - x, Math.max(...yy) - y], quad, mask);
  }
  return {
    main: screen(main, MAIN_SIZE), left: screen(side, SIDE_SIZE, sideMask),
    image: [dx, dy, k * 1920, k * 1080] as Rect,
    lid: [949 * k + dx, 227 * k + dy, 41 * k, 24 * k] as Rect,
  };
}
