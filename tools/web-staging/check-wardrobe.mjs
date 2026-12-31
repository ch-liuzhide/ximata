// Run using the art workshop's existing Playwright + Sharp installation.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const workshop = createRequire(new URL('../room1704/package.json', import.meta.url));
const {chromium} = workshop('playwright-core');
const sharp = workshop('sharp');
const read = path => readFileSync(new URL('../../' + path, import.meta.url));
const catalog = JSON.parse(read('studio/cast/catalog.json'));
const variants = catalog.entries.filter(e => ['swim','casual','emptyhand','unarmed'].includes(e.mood));
assert.equal(variants.length, 18);
for (const e of variants) {
  const {actor, version, eyes:[x,y], art} = e;
  const ref = catalog.entries.find(a => a.actor === actor && a.mood === 'base');
  assert.equal(e.status, 'drawn', version);
  assert.equal(art.anchor, ref.art.input, version);
  assert.equal(e.base, ref.version, version);
  if(e.suit === 'signature') {
    assert.equal(e.reference, ref.version);
    assert.equal(e.prompt, JSON.parse(read('docs/prompts/cast-editions.json')).rendered[e.key]);
    assert.ok(Math.hypot(x-ref.eyes[0], y-ref.eyes[1]) < 5, version+' eye alignment');
  }
  const channels = [];
  for (const format of ['png','webp']) {
    const data = read(e[format]);
    assert.equal(createHash('sha256').update(data).digest('hex'),art[format],version);
    const im = sharp(data);
    const meta = await im.metadata();
    assert.equal(meta.format,format);
    assert.equal(meta.hasAlpha,true);
    assert.deepEqual([meta.width,meta.height], [1368,1824]);
    const a = await im.extractChannel('alpha').raw().toBuffer();
    assert.ok(a[y*meta.width+x]>240,version);
    assert.equal(a[0],0,version);
    channels.push(a);
  }
  let mismatch = 0, visible = 0;
  for (let i=0; i<channels[0].length; i++) {
    const p=channels[0][i]>=128, w=channels[1][i]>=128;
    if (p||w) visible++;
    if (p!==w) mismatch++;
  }
  assert.ok(mismatch/visible<.01,version+' matte');
  console.log(version,'eye',x,y,'silhouette delta '+(100*mismatch/visible).toFixed(3)+'%');
}
const browser=await chromium.launch({channel:'chrome',headless:true});
try {
  const page=await browser.newPage({viewport:{width:1400,height:860}});
  const issues=[];
  page.on('pageerror',e=>issues.push(e.toString()));
  page.on('requestfailed',req=>issues.push(req.url()));
  await page.goto(new URL('./wardrobe.html',import.meta.url).href);
  await page.waitForFunction(()=>document.body.dataset.ready==='true');
  const rows=await page.evaluate(()=>Object.fromEntries(takes.map(([id,suit,x,y,t])=>[id+'_'+suit,[x,y,t]])));
  for (const {key,eyes,art} of variants) assert.deepEqual(rows[key],[...eyes,art.bounds[1]],key);
  assert.equal(await page.locator('section[data-ready] canvas').count(),variants.length);
  for(const width of [1400,420]){
    await page.setViewportSize({width,height:860});
    assert.equal(await page.evaluate(()=>document.body.scrollWidth<=innerWidth),true);
  }
  assert.deepEqual(issues,[]);
  console.log(variants.length,'base/PNG/WebP/scene rows, desktop and narrow layouts OK');
} finally {await browser.close();}
