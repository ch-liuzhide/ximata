// The Studio transcript establishes the route and stop. Project only text on
// the Web reading screen. Never send a frame, a VM option or a flag to a reader.
import { getContent } from './content.mjs';
import { engine } from './paths.mjs';

let game;
export function webReading(history, detail) {
  if (!history.length) return;
  game ??= getContent({ dev: true }).game;
  const story = new engine.Story(game);
  const last = history.at(-1).lines.at(-1);
  const mismatch = () => { throw new Error('正式版与试读页的来路不一致，请交接人核对。'); };
  for (const turn of history) {
    delete turn.meters; // On Web these require opening the separate status panel.
    for (const line of turn.lines) {
      const frame = engine.currentFrame(story);
      if (line.id !== frame.lineId || line.text !== frame.text) mismatch();
      const view = { game, story, frame };
      // Match topBar and words in src/ui/reading.ts, including the hidden badge
      // on a full illustration. The narrator has no on-screen name.
      const header = !frame.cg || frame.cutaway;
      line.when = frame.cutaway ? '仅玩家可见' : header ? frame.date : '';
      line.place = header ? engine.displayPlace(frame.location) : '';
      line.speaker = frame.speaker === 'narrator' ? '' : engine.character(view)?.displayName || '';
      const banner = game.manifest.banners?.[frame.node.metaEffect];
      if (banner) line.banner = banner.replace(/^\S+\s/, '');
      const options = story.options;
      const buttons = line === turn.lines.at(-1) ? turn.options : undefined;
      if ((buttons?.length ?? 0) !== options.length) mismatch();
      options.forEach((o, i) => {
        if (buttons[i].label !== o.label || buttons[i].locked !== Boolean(o.lock)) mismatch();
        buttons[i].hint = o.lock || o.preview || o.hint;
      });
      if (line === last) {
        if (detail === 'thought') {
          const note = engine.thought(view);
          if (!note) mismatch();
          turn.extra = '展开心声（仅玩家可见）｜' + [note.surface, note.deep].filter(Boolean).join('\n');
        }
        return;
      }
      if (!story.step(options.length ? turn.pick - 1 : undefined)) mismatch();
    }
  }
}
