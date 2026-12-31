/** End-to-end exercise of the browser desk adapter with the real 1704 assets.
 * Run from the repo root. --proof stores optional working stills below build/.
 */
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { useBrowser } from '../room1704/chibi/render.mjs';

const read = file => JSON.parse(readFileSync(file, 'utf8'));
const manifest = read('scripts/manifest.json');
const nodes = Object.fromEntries(manifest.chapters.flatMap(ch => read('scripts/' + ch.file).nodes)
  .filter(n => n.desk || n.omni).map(n => [n.id, n]));
const images = Object.fromEntries(['bg_desk_day', 'bg_desk_midnight', 'bg_1704_mouse_floor_night', 'bg_noodle_shop_night']
  .map(key => [key, 'data:image/webp;base64,' + readFileSync('assets/backgrounds/' + key + '.webp').toString('base64')]));
const prove = process.argv.includes('--proof');
const buildDir = resolve('tools/web-desk/build/pack');
const result = await build({
  base: './', configFile: false, publicDir: false, logLevel: 'error',
  build: {
    outDir: buildDir, target: 'es2022', modulePreload: false,
    rollupOptions: {
      input: resolve('src/platform/web-desk.ts'), preserveEntrySignatures: 'strict',
      output: { format: 'iife', name: 'WebRuntime', inlineDynamicImports: true, entryFileNames: 'assets/desk.js' },
    },
  },
});
assert.equal(result.output.filter(file => file.fileName.endsWith('.webp')).length, manifest.desktop.slots.length);
console.log(manifest.version, 'Vite static files', result.output.length);

await useBrowser(async page => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.addInitScript(() => {
    window.mediaCalls = 0;
    if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = () => {
      window.mediaCalls++;
      throw Error('Unexpected system camera or microphone');
    };
  });
  await page.goto(pathToFileURL(resolve('tools/web-desk/fixture.html')).href);
  await page.evaluate(async ({ manifest, nodes, images }) => {
    const desk = new WebRuntime.WebDesk(manifest);
    const canvas = document.querySelector('canvas');
    const c = canvas.getContext('2d');
    let current, time, animate, plate;
    const textures = {};
    for (const [key, data] of Object.entries(images)) {
      const image = new Image();
      image.src = data;
      await image.decode();
      textures[key] = image;
    }
    await desk.preload();
    const initial = JSON.stringify({ nodes, manifest });
    const go = (id = current, s = time, motion = animate, key = plate) => {
      current = id; time = s; animate = motion; plate = key;
      const node = nodes[id];
      const image = textures[key];
      c.drawImage(image, 0, 0);
      desk.draw(c, node, s, motion, { key, image });
    };
    const ok = (value, message) => { if (!value) throw Error(message); };
    const target = (key, dx = .5, dy = .5) => {
      const t = desk.targets.find(t => t.key === key);
      if (!t) throw Error('Missing target ' + key + ' at ' + current);
      const [x, y, w, h] = t.rect;
      if (t.surface === 'ui') return [x + dx * w, y + dy * h];
      const p = desk.screens[t.surface];
      return p.project((x + dx * w) / p.size[0], (y + dy * h) / p.size[1]);
    };
    const tap = (...args) => {
      const [x, y] = target(...args);
      ok(desk.hit(x, y) && desk.tap(x, y), 'Miss ' + args[0] + ' at ' + current);
      go();
    };
    const point = (key) => {
      const [x, y] = target(key);
      const bounds = canvas.getBoundingClientRect();
      return [bounds.left + x * bounds.width / 1920, bounds.top + y * bounds.height / 1080];
    };
    const inert = { taps: 0, keys: 0 };
    canvas.addEventListener('click', e => {
      const b = canvas.getBoundingClientRect();
      if (!desk.tap((e.clientX - b.left) * 1920 / b.width, (e.clientY - b.top) * 1080 / b.height)) inert.taps++;
      go();
    });
    window.addEventListener('keydown', e => {
      if (!desk.key(e)) inert.keys++;
      go();
    });
    window.addEventListener('input', () => go());
    Object.assign(window, { nodes, manifest, desk, c, go, ok, target, point, tap, inert, textures, initial });
  }, { manifest, nodes, images });
  const shot = async (name, id, t = 2, key = 'bg_desk_midnight', click = []) => {
    if (!prove) return;
    await page.evaluate(({ id, t, key, click }) => {
      desk.reset();
      go(id, t, true, key);
      for (const what of click) tap(what);
    }, { id: 'c01_' + id, t, key, click });
    await page.screenshot({ path: 'tools/web-desk/build/' + name + '.jpg', quality: 94 });
  };
  const stats = await page.evaluate(() => {
    let maxMs = 0, count = 0, stills = 0, checks = 0;
    const cfg = manifest.desktop;
    const views = new Set();
    const candidates = Object.values(nodes);
    for (const n of candidates) {
      const view = cfg.views[n.desk];
      views.add(n.desk || n.omni.device);
      const start = performance.now();
      go(n.id, 1.85, true, n.desk ? (view.day ? 'bg_desk_day' : 'bg_desk_midnight') : 'bg_noodle_shop_night');
      maxMs = Math.max(maxMs, performance.now() - start);
      if (n.anchors?.cg) {
        ok(!desk.inspector && !desk.screens && !desk.targets.length, n.id + ' desk covered the illustration');
        ok(!desk.choiceTarget && !desk.expanded && !desk.hit(800, 550), n.id + ' live controls over the illustration');
        stills++;
        continue;
      }
      const expected = view?.onlySide ? [] : cfg.slots.map(a => a.id).filter(id => !n.omni?.away?.includes(id));
      const actors = desk.inspector.state?.actors;
      const present = actors ? [...actors.keys()] : desk.inspector.occupants.filter(a => !a.away).map(a => a.id);
      ok(expected.join() === present.join(), n.id + ' occupants');
      ok(!desk.choiceTarget && !desk.expanded, n.id + ' stale interaction');
      ok(!desk.hit(800, 978) && !desk.tap(500, 982), n.id + ' covers dialogue');
      ok(!desk.hit(1840, 75), n.id + ' covers HUD');
      if (n.choices?.length || n.omni?.away?.length) ok(!desk.hit(1350, 451), n.id + ' covers choice/actor');
      for (const t of desk.targets) {
        const [x, y] = target(t.key);
        ok(desk.hit(x, y), n.id + '/' + t.key + ' center misses');
        ok(y > 105 && y < 765, n.id + '/' + t.key + ' vertically out of range');
        ok(t.label.length, n.id + '/' + t.key + ' missing accessible label');
        if (t.surface !== 'ui') {
          const [a, b] = desk.screens[t.surface].local(x, y);
          const [u, v, w, h] = t.rect;
          ok(Math.hypot(u + w / 2 - a, v + h / 2 - b) < .01, n.id + '/' + t.key + ' projection');
        }
        checks++;
      }
      if (view?.onlySide) ok(!desk.screens.main, n.id + ' unauthorized right screen');
      if (n.omni?.device === '手机') ok(!desk.screens.left && !desk.screens.main, n.id + ' phone leak');
      count++;
    }
    ok(count + stills === candidates.length && count, 'missing scenes');
    return { count, stills, views: views.size, checks, maxMs: Number(maxMs.toFixed(1)) };
  });
  assert.equal(stats.stills, Object.values(nodes).filter(n => n.anchors?.cg).length);
  assert.equal(stats.count + stats.stills, Object.keys(nodes).length);
  console.log('Projected desk and phone checks', stats);
  // A file: page containing local WebP images is deliberately not
  // origin-clean. Compare browser screenshots, never read its canvas.
  const mainCrop = () => page.screenshot({ clip: { x: 710, y: 198, width: 925, height: 365 } });
  await page.evaluate(() => go('c01_p12', .1, true, 'bg_desk_midnight'));
  const waiting = await mainCrop();
  await page.evaluate(() => { tap('slot-' + manifest.desktop.local); go('c01_p12', .47); });
  assert(!(await mainCrop()).equals(waiting), 'preset did not render');
  await page.evaluate(() => go('c01_p12', 2));
  assert((await mainCrop()).equals(waiting), 'preset did not settle');
  await page.evaluate(() => {
    const cfg = manifest.desktop, late = cfg.late, local = cfg.local;
    const poses = () => JSON.stringify([...desk.inspector.state.actors]);
    const sample = (key, s = 1.9, motion = true) => go('c01_' + key, s, motion, 'bg_desk_midnight');
    for (const id of ['p11', 'p12', 'p13', 'p_mic', 'n002', 'n002a']) {
      sample(id, .05);
      const before = poses();
      sample(id, .36);
      ok(before === poses(), 'moved before awakening ' + id);
      if (id === 'p12') {
        tap('slot-' + local);
        sample(id, .78);
        ok(before !== poses(), 'missing preset jump');
        sample(id, 2);
        ok(before === poses(), 'preset did not settle');
      } else if (!['p11', 'p12'].includes(id)) {
        ok(!desk.targets.some(t => t.key.startsWith('slot-')), 'preset during test');
      }
    }
    sample('n010', .1);
    ok(desk.inspector.state.late && !desk.targets.some(t => t.key === 'lookup'), 'arrival receipt timing');
    sample('n010', 1.5);
    ok(!desk.inspector.state.late, 'late receipt did not arrive');
    sample('n010', 1.6);
    const logVersion = desk.leftRevision, appVersion = desk.mainRevision;
    sample('n010', 1.605);
    ok(desk.leftRevision === logVersion && desk.mainRevision === appVersion, 'duplicate paint in one animation tick');
    sample('n010', 1.7);
    ok(desk.leftRevision === logVersion && desk.mainRevision > appVersion, 'idle log was repainted');
    sample('n010', .1);
    ok(desk.inspector.state.late && desk.leftRevision > logVersion, 'rewind left seven replies on screen');
    sample('n013c');
    ok(desk.inspector.report.includes('0 条'), 'greeting entered raw replies');
    tap('lookup');
    tap('tally-0');
    ok(desk.inspector.report.includes('3 条') && !desk.choiceTarget, 'count or accidental selection');
    tap('device-keyboard'); ok(desk.choiceTarget === 'c01_n013_draft', 'try draft');
    tap('device-mic'); ok(desk.choiceTarget === 'c01_n013_mute', 'try mute');
    tap('device-camera'); ok(desk.choiceTarget === 'c01_n013_fingers', 'try camera');
    sample('n013_four', 1);
    ok(desk.inspector.state.actors.get('gemini').p.leftArm > 1, 'one more finger');
    sample('n014_stop', 1);
    ok(desk.inspector.state.reach.progress < .4, 'premature cross');
    sample('n014_tick', 1);
    ok(desk.inspector.state.reach.progress === 1, 'missing tail');
    sample('n014_turn', 1);
    ok(desk.inspector.state.actors.get('chatgpt').p.leftArm > 1 && desk.inspector.state.reach.progress === 1, 'give me a second');
    sample('n014_ask');
    for (const [who, target] of [['chatgpt', 'thought'], ['gemini', 'secret'], ['deepseek', 'exit']]) {
      tap('slot-' + who); ok(desk.choiceTarget === 'c01_n014_' + target, 'ask ' + who);
    }
    sample('n016');
    for (const [i, t] of cfg.tallies.entries()) {
      tap('tally-' + i);
      ok(desk.choiceTarget === t.target && desk.inspector.ui.query === t.reply, 'meal target ' + i);
    }
    tap('zoom'); tap('mode-left'); tap('mode-main'); tap('back');
    ok(desk.choiceTarget === cfg.tallies.at(-1).target, 'lens change lost current selection');
    sample('n018b2');
    tap('slot-qwen');
    ok(desk.inspector.report.includes(cfg.lastSyllable), 'paused syllable');
    go('c01_n018c1', 2, true, 'bg_noodle_shop_night');
    ok(!desk.inspector && !desk.targets.length, 'phone visible during the close-up');
    go('c01_n018c2', 2, true, 'bg_noodle_shop_night');
    const away = desk.inspector.occupants.find(a => a.away);
    tap('slot-' + away.id);
    tap('zoom');
    ok(desk.inspector.ui.pick === away.id && desk.screens.phone && !desk.screens.left, 'empty mobile cell');
    tap('back');
    sample('n022_test');
    ok(desk.inspector.ui.source === 'cloud' && desk.inspector.report.includes('6 条'), 'cloud filter');
    tap('source-local');
    ok(desk.inspector.report.includes('1 条'), 'local filter');
    sample('n023');
    tap('row-' + late); ok(desk.choiceTarget === 'c01_n024b', 'late selection');
    tap('slot-' + local); ok(desk.choiceTarget === 'c01_n024a', 'local selection');
    let crossed = false;
    for (let t = .2; t < 1.6; t += .05) {
      sample('n028f', t);
      const guest = desk.inspector.state.actors.get(late);
      const gx = guest.x + guest.p.dx * guest.h, gy = guest.y + (guest.p.dy - .55) * guest.h;
      if (Math.abs(gx - 637) > 31) continue;
      const point = desk.screens.main.project(637 / 1280, gy / 720);
      ok(desk.hit(...point) && desk.tap(...point), 'guest crossed the gutter without a target');
      go();
      ok(desk.inspector.ui.pick === late, 'guest identity at gutter');
      crossed = true;
      break;
    }
    ok(crossed, 'missing crossing sample');
    sample('n028g');
    const visitor = desk.inspector.state.actors.get(late);
    const x = visitor.x + visitor.p.dx * visitor.h, y = visitor.y + (visitor.p.dy - .55) * visitor.h;
    const guest = desk.screens.main.project(x / 1280, y / 720);
    desk.tap(...guest); go();
    ok(desk.inspector.ui.pick === late && desk.inspector.report.includes('07'), 'visitor identity');
    tap('slot-' + local, .5, .9);
    ok(desk.inspector.ui.pick === local, 'home nameplate');
    sample('n028_wait');
    tap('device-mic'); ok(desk.choiceTarget === 'c01_n028_voice', 'mic target');
    tap('device-camera'); ok(desk.choiceTarget === 'c01_n028_hand', 'camera target');
    ok(desk.inspector.view.input === 'off', 'inspection changed input');
    sample('n030');
    tap('archive'); ok(desk.inspector.report.includes(cfg.question), 'recording range');
    sample('n094');
    ok(!desk.inspector.ui.pick && !desk.screens.main, 'side only');
    tap('zoom'); ok(!desk.screens.main && !desk.targets.some(t => t.key === 'mode-main'), 'side-only zoom leak');
    tap('back');
    sample('n099');
    ok(!desk.inspector.left.ariaLabel.includes(cfg.account.firstRecord), 'notification disclosed the record');
    sample('n099_1');
    ok(desk.inspector.left.ariaLabel.includes('未展开'), 'attachment opened prematurely');
    sample('n100a_3');
    ok(desk.inspector.left.ariaLabel.includes(cfg.account.firstRecord), 'opened record missing');
    sample('n100b_2');
    ok(desk.inspector.view.side === 'off' && !desk.targets.some(t => t.surface === 'left'), 'left switched off');
    sample('n014_tick', .1, false);
    const still = poses();
    sample('n014_tick', 1.75, false);
    ok(still === poses() && desk.inspector.state.reach.progress === 1, 'reduced motion');
    desk.draw(c, { id: 'plain', text: '', speaker: 'narrator' }, 1, true);
    ok(!desk.expanded && !desk.targets.length && !desk.inspector, 'left desk retained controls');
  });
  console.log('Awakening, cross-window hits, lookup, seat identity, filters, device choices, archive, isolation and reduced motion OK.');
  for (const [width, height] of [[1920, 1080], [844, 390], [667, 375], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => {
      desk.reset();
      go('c01_n022_test', 2, true, 'bg_desk_midnight');
    });
    const click = async id => {
      const point = await page.evaluate(id => window.point(id), id);
      if (width < 1000) await page.touchscreen.tap(...point);
      else await page.mouse.click(...point);
    };
    await click('zoom');
    await click('mode-left');
    await click('source-all');
    await click('edit');
    const field = page.locator('input[data-desk="query"]');
    assert.equal(await field.count(), 1);
    await page.keyboard.insertText(manifest.desktop.lookup);
    assert((await page.evaluate(() => desk.inspector.report)).includes('0 条'));
    await page.keyboard.press('Enter');
    assert.equal(await field.count(), 0);
    await click('lookup-wide');
    await click('wide-row-' + manifest.desktop.late);
    assert.equal(await page.evaluate(() => desk.inspector.ui.pick), manifest.desktop.late);
    await page.keyboard.press('Tab');
    await page.keyboard.press('ArrowRight');
    assert(await page.evaluate(() => desk.focus));
    await page.keyboard.press('Escape');
    assert.equal(await page.evaluate(() => desk.expanded), false);
    await page.keyboard.press('d');
    await click('mode-main');
    await click('device-mic');
    await click('back');
    assert.equal(await page.evaluate(() => desk.inspector.ui.pick), 'mic');
    assert.deepEqual(await page.evaluate(() => window.inert), { taps: 0, keys: 0 });
    console.log(width + ' × ' + height, 'pointer, keyboard, IME field, close and zoom OK.');
  }
  await page.setViewportSize({ width: 1920, height: 1080 });
  await shot('idle', 'p12');
  await shot('search', 'n013c');
  await shot('tail', 'n014_tick');
  await shot('tally', 'n016', 2, 'bg_desk_midnight', ['tally-0']);
  await shot('mobile', 'n017c2', 1, 'bg_noodle_shop_night');
  await shot('mobile-away', 'n018c2', 1, 'bg_noodle_shop_night');
  await shot('supper', 'n018a1');
  await shot('world', 'n028g', 2, 'bg_desk_midnight', ['zoom']);
  await shot('userlog', 'n022_test', 2, 'bg_desk_midnight', ['zoom', 'mode-left']);
  await shot('choice', 'n028_wait', 2, 'bg_desk_midnight', ['device-mic']);
  await shot('day', 'n041a', 2, 'bg_desk_day');
  await shot('mouse-dropped', 'n018b', 2, 'bg_1704_mouse_floor_night');
  await shot('archive', 'n030', 2, 'bg_desk_midnight', ['archive']);
  await shot('side', 'n094');
  await shot('account', 'n099_1');
  await shot('hold', 'n107', 2, 'bg_desk_day');
  await page.setViewportSize({ width: 844, height: 390 });
  await shot('small', 'n014_tick');
  await shot('small-inspect', 'n022_test', 2, 'bg_desk_midnight', ['zoom', 'mode-left']);
  await page.evaluate(() => {
    ok(!window.mediaCalls, 'permission request');
    ok(JSON.stringify({ nodes, manifest }) === initial, 'inspection modified story data');
  });
  await page.reload();
  await page.evaluate(async ({ manifest, node }) => {
    const decode = HTMLImageElement.prototype.decode;
    HTMLImageElement.prototype.decode = async () => { throw Error('broken atlas'); };
    const fallback = new WebRuntime.WebDesk(manifest);
    try {
      await fallback.preload().then(() => { throw Error('unexpected preload success'); }, () => {});
      const ctx = document.getElementById('game-canvas').getContext('2d');
      fallback.draw(ctx, node, 2, true);
      const key = fallback.targets.find(t => t.key === 'tally-0');
      key.run();
      fallback.draw(ctx, node, 2, true);
      if (fallback.choiceTarget !== manifest.desktop.tallies[0].target) throw Error('missing atlas disabled choices');
    } finally {
      HTMLImageElement.prototype.decode = decode;
    }
  }, { manifest, node: nodes.c01_n016 });
  console.log('Offline file, missing atlas fallback, permissions and story immutability OK.');
}, '', { hasTouch: true });
