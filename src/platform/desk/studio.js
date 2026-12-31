// Studio exposes its painter through a side-effect module. Capture the API
// once so the game uses the same atlas, staging, filters and hit rectangles.
import '../../../studio/web/monitors.js';

export const { paint, preload, ready, running, manual } = globalThis.OmniDesk;
export { deskView, initialInspection, records, seat } from '../../../studio/web/desk-view.js';
export { createControls, deskHint } from '../../../studio/web/desk-input.js';
export { draw, pose, durations } from '../../../studio/web/omni-chibi.js';
export { windowPane } from '../../../studio/web/desk-windows.js';
export { snow, mint, gold, quiet, orbit, icon, box, text, dot, gradient, sans } from '../../../studio/web/desk-drawing.js';
