import type { ScriptManifest, ScriptNode } from '../../core/types';
import type { ChibiId, Expression, Pose } from '../../ui/chibi';
export { pose, durations } from '../../ui/chibi';

type Context = CanvasRenderingContext2D;
type Ink = string | CanvasGradient;
export type Rect = [number, number, number, number];
export type Desktop = ScriptManifest['desktop'] & {
  views: Record<string, { side: string; onlySide?: boolean }>;
};
type Slot = Desktop['slots'][number];
export interface Occupant extends Slot {
  index: number;
  displayName: string;
  color: string;
  away: boolean;
  talking: boolean;
  source?: 'local' | 'cloud' | null;
  choice?: string | null;
}
export interface DeskView {
  cfg: Desktop;
  items: Occupant[];
  raw: boolean;
  inspect: boolean;
  onlySide?: boolean;
  jumping?: boolean;
  side: string;
  input: string;
  title: string;
}
export interface Inspection {
  pick: string | null;
  query: string;
  source: 'local' | 'cloud' | 'all';
  typing?: boolean;
}
export interface DisplayState {
  late: boolean;
  t: number;
  still: boolean;
  actors: Map<string, { id: string; x: number; y: number; h: number; p: Pose }>;
}
export function deskView(node: ScriptNode, manifest: ScriptManifest): DeskView;
export function initialInspection(view: DeskView): Inspection;
export function records(view: DeskView, ui: Inspection, late: boolean): {
  matches: Occupant[];
  count: number;
  query: string;
};
export function seat(index: number): Rect;
export function createControls(
  main: HTMLDivElement, left: HTMLDivElement, view: DeskView, ui: Inspection,
  callbacks: {
    refresh(): void;
    jump(id: string): void;
    choose(next: string): void;
    report(message: string): void;
  }
): { sync(state: DisplayState, changed: boolean): void; remove(): void };
export function deskHint(view: DeskView, mode: string, canChoose: boolean): string;

export function paint(
  main: Context | null, left: Context | null, node: ScriptNode, manifest: ScriptManifest,
  seconds: number | null, tap: { id: string; progress: number } | null,
  ui: Inspection, view: DeskView
): DisplayState;
export function preload(): Promise<void>;
export function ready(): boolean;
export function running(node: ScriptNode, view: DeskView): boolean;
export function manual(node: ScriptNode): boolean;
export function draw(
  c: Context, id: ChibiId, x: number, y: number, height: number, face: Expression,
  p: Pose, options?: { shadow?: boolean }
): void;
export function windowPane(
  c: Context, who: Occupant, view: { cue: object },
  state: Pick<DisplayState, 'late' | 't' | 'still'>, ui: Inspection, matched?: boolean
): void;

export const snow: string, mint: string, gold: string, quiet: string, sans: string;
export function orbit(c: Context, x: number, y: number, scale?: number): void;
export function icon(c: Context, name: string, x: number, y: number, size: number, color?: string): void;
export function box(c: Context, x: number, y: number, w: number, h: number, radius: number,
  fill: Ink | null, stroke?: Ink, width?: number): void;
export function dot(c: Context, x: number, y: number, radius: number, fill: Ink): void;
export function text(c: Context, value: string, x: number, y: number, size: number, color?: string,
  weight?: number, align?: CanvasTextAlign, font?: string, maxWidth?: number): void;
export function gradient(c: Context, y: number, height: number, ...colors: string[]): CanvasGradient;
