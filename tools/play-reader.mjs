// Run the same self-contained page Studio serves. Keep all player state in memory.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

export const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
export const html = execFileSync('python3', ['-B', '-c', 'import draft; print(draft.preview_html(), end="")'], {
  cwd: fileURLToPath(new URL('../studio/server/', import.meta.url)), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024
});
const offline = html.split('<script id="sample-data">')[1].split('</script>')[0];
const preview = { window: {} };
// Studio embeds the WebP plates. Compile once, but evaluate into a fresh
// context on every opening so one test's state cannot leak into another.
const compiled = new vm.Script(offline);
compiled.runInNewContext(preview);
export const bundle = structuredClone(preview.window.ximataStory);
const nodes = new Map(bundle.chapters.flatMap(c => c.nodes.map(n => [n.id, n])));

function element() {
  const classes = new Set();
  return {
    children: [], style: {}, textContent: '', setAttribute(k,v) { this[k]=v; },
    getAttribute(k) { return this[k] ?? null; },
    removeAttribute(k) { delete this[k]; },
    set innerHTML(value) { this.children = []; this.markup = value; },
    get innerHTML() { return this.markup || ''; },
    appendChild(child) { this.children.push(child); },
    classList: {
      contains: k => classes.has(k),
      add: k => classes.add(k),
      remove: k => classes.delete(k),
      toggle: k => classes.has(k) ? classes.delete(k) : classes.add(k)
    }
  };
}

export async function open(protocol, storage, hash = "", page = html, data = offline) {
  const elements = new Map([...page.matchAll(/id="([^"]+)"/g)].map(m => [m[1], element()]));
  const byId = id => elements.get(id);
  const context = vm.createContext({
    location: { protocol, hash },
    window: { addEventListener() {} },
    document: { getElementById: byId, createElement: element, createElementNS: element },
    setInterval: () => 1, clearInterval() {}, setTimeout() {}, clearTimeout() {},
    localStorage: { getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v) },
    fetch: async url => ({ ok: true, json: async () => JSON.parse(read(url.split('?')[0].slice(3))) })
  });
  const shared=page.split('<script data-generated="1704-desktop">')[1].split('</script>')[0];
  vm.runInContext(shared, context);
  if (data === offline) compiled.runInContext(context);
  else vm.runInContext(data, context);
  await vm.runInContext(page.split('<script>')[1].split('</script>')[0], context);
  return {
    empty: () => byId('no-story').hidden === false && byId('game-shell').style.display !== '',
    button: id => byId('btn-' + id).onclick(),
    current: () => nodes.get(byId('edit-node-label').textContent),
    choices: () => byId('interaction-zone').children,
    byId,
    modal: () => byId('modal-body').children,
    advance() { byId('dialogue-text').onclick(); byId('dialogue-text').onclick(); },
    values: () => ['compute-val', 'sanity-val', 'total-aff-label', 'edit-node-label', 'edit-text']
      .map(id => byId(id).textContent || byId(id).value)
  };
}
