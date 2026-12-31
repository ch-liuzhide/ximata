// Exercise the two offline discussion pages with a tiny DOM stub. No game data is written.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

function load(page, checks) {
  const html = readFileSync(new URL('../../docs/plans/' + page + '.html', import.meta.url), 'utf8');
  if (page === 'month-outline') {
    const player = html.match(/<dialog id="film"[^>]*>[\s\S]*?<\/dialog>/)[0];
    assert.doesNotMatch(player, /<(?:img|picture|video|audio|canvas|svg)\b|url\(/i);
  }
  const elements = {};
  const pending = new Map();
  let id = 0;
  function element(id) {
    return elements[id] ??= {
      value: '', textContent: '', children: [],
      listeners: {}, addEventListener(type, listener) { this.listeners[type] = listener; },
      showModal() { this.open = true; }, close() { this.open = false; this.listeners.close?.(); },
      add() {}, replaceChildren() {}, focus() {},
      setAttribute(key, val) { this[key] = String(val); },
      getAttribute(key) { return this[key]; }
    };
  }
  element('route').value = '暂缓购买';
  element('data').textContent = html.match(/id="data">(.+?)<\/script>/s)?.[1];
  const env = {
    document: Object.assign(element('document'), {getElementById: element}),
    setTimeout(fn, ms) { assert.ok(ms>0); pending.set(++id,fn); return id; },
    clearTimeout(key) {pending.delete(key);}, pending,
    tick() {
      assert.equal(pending.size,1);
      const [key,fn] = pending.entries().next().value;
      pending.delete(key);fn();
    },
    window: {addEventListener() {}, scrollTo() {}},
    location: {hash: '', search: ''}, Option: class {}, URLSearchParams, assert,
  };
  runInNewContext(html.match(/<script>(.+?)<\/script>/s)[1] + '\n' + checks, env, {filename: page + '.html'});
}

load('month-outline', `
let views=0;
for (mode=0; mode<3; ++mode) {
  for (person=0; person<people.length; ++person) {
    tab=2;
    const arc=body();
    for (const action of Object.values(data.together[people[person]])) assert.ok(arc.includes(action));
    if (mode===2) assert.ok(!arc.includes('data-day="24"'));
    tab=1;
    for (day=1; day<=30; ++day) {
      const text=body(), cut=mode===2 && day>=21;
      assert.ok(!text.includes('undefined'));
      const codes=Array.from(text.matchAll(/data-e="([A-Z][0-9]{2})"/g), m=>m[1]);
      if (day===2) {
        const order=['换手拿扇','汤勺','小指','三页心里话','主动当陪练','折成小请柬','只想跟泥'];
        let previous=-1;
        for (const beat of order) {
          const at=text.indexOf(beat);
          assert.ok(at>previous,beat);
          previous=at;
        }
        for (const event of ['M07','Q01','M06']) assert.ok(codes.includes(event),event);
      }
      if (cut) assert.ok(!text.includes('id="lover"') && !text.includes('class="duet"'));
      if (day>=16 && day<=20) assert.ok(text.includes(data.together[people[person]][day]));
      if (day===21) assert.equal(codes.includes('B01'), cut);
      if (day===22) assert.equal(codes.includes('B15'), mode===1);
      if (day===29) {
        for (const key of ['B16','B17']) assert.equal(codes.includes(key), mode===1);
        if (mode===1) assert.ok(codes.indexOf('B16')<codes.indexOf('B17'));
      }
      if (day===30 && cut) assert.ok(text.includes('回音室'));
      for (const k of codes.filter(k=>k.startsWith('B'))) {
        const n=Number(k.slice(1));
        assert.ok(mode===0?n>=18:mode===1?n>=12 && n<=17:n<=11, [mode,person,day,k].join());
      }
      ++views;
    }
  }
}
assert.equal(views,630);
person=sample[0];day=1;
const change=(id,value)=>el('main').listeners.change({target:{id,value}});
const click=dataset=>document.listeners.click({target:{closest:()=>({dataset})}});
for(mode=0;mode<3;mode++){
  tab=5;
  const all=mode===2?[1,3,7,9,12,14,16,18]:[1,3,7,9,12,14,16,18,23,25];
  const list=()=>Array.from(body().matchAll(/data-play="([0-9]+)"/g),m=>+m[1]);
  assert.equal(list().join(),all.join());
  if(mode===2)for(const n of [23,25]){
    click({play:n});assert.ok(!film.open);assert.equal(clipAt(n),undefined);
  }
  change('letter','no');
  assert.equal(list().join(),all.filter(n=>n!==14).join());
  tab=1;
  for(day of [14,20,27]){
    if(mode===2&&day===27)continue;
    assert.ok(!body().includes('闻笙'));
    assert.ok(body().includes('鸭子'));
    assert.ok(!list().length);
  }
  change('letter','yes');
  day=14;
  assert.equal(list().join(),'14');
  day=18;
  change('call','group');
  assert.ok(body().includes('镜头留在街口')&&!body().includes('回场')&&!list().length);
  const variants=new Set();
  for(let p=0;p<people.length;p++){
    change('call',String(p));
    assert.equal(clipAt(day).who,people[p]);
    assert.equal(list().join(),'18');
    variants.add(clipAt(day).title);
  }
  assert.equal(variants.size,7);
  for(day of all){
    const text=body(),before=[mode,day,person,mailed,groupCall,tab].join();
    assert.equal(list().join(),String(day));
    assert.ok(text.indexOf('data-play=')<text.indexOf('回场</span>'));
    const x=clipAt(day);
    assert.equal(x.shots.length,day===1?7:3);
    if(day===1){
      const fan=text.indexOf('风扇'), play=text.indexOf('data-play=');
      const back=text.indexOf('第七个粉勾'), dinner=text.indexOf('煮面，窦暖');
      assert.ok(fan>=0 && fan<play && play<back && back<dinner);
      assert.equal(x.locations.length,7);
      assert.doesNotMatch(text,/<img |data:image/);
      assert.equal('openingArt' in data,false);
      assert.equal([...new Set(x.actors)].sort().join(),[...people].sort().join());
    }
    function checkShot(i){
      const who=x.actors[i];
      assert.equal(el('filmTitle').textContent,who||x.title);
      assert.equal(el('frame').textContent,x.shots[i]);
      if(who){
        assert.equal(el('where').textContent,x.locations[i]);
        assert.equal(el('timestamp').textContent,'第 01 天　/　'+x.title);
      }
    }
    click({play:String(day)});
    assert.ok(film.open);
    checkShot(0);
    tick();checkShot(1);
    el('pause').onclick();assert.equal(pending.size,0);
    el('prevShot').onclick();assert.equal(frame,0);
    el('nextShot').onclick();assert.equal(frame,1);
    el('pause').onclick();
    for(let i=2;i<x.shots.length;i++){
      tick();
      checkShot(i);
    }
    assert.equal(pending.size,0);
    el('pause').onclick();assert.equal(frame,0);
    el('skip').onclick();
    assert.ok(!film.open&&!clip);assert.equal(pending.size,0);
    assert.equal(before,[mode,day,person,mailed,groupCall,tab].join());
    assert.equal(body(),text);
  }
}
`);

load('story-events', `
for (const key of ['all','0','1','2','after','spare']) {
  switchTo(key); show();
  const html=$('library').innerHTML;
  const ids=Array.from(html.matchAll(/<article id="([A-Z][0-9]{2})"/g),m=>m[1]);
  assert.equal(ids.length, new Set(ids).size);
  const r=route();
  assert.equal(ids.length, r?Object.keys(r).length:key==='spare'?240-visited.size:240);
  if (r) {
    const stats={'0':[50,240],'1':[50,240],'2':[40,188],after:[6,35]}[key];
    assert.ok($('hint').textContent.includes(stats[0]+' 场，按整场合计约 '+stats[1]+' 分钟'));
  }
}
switchTo('after'); $('role').value='Grok'; show();
assert.ok($('total').textContent.startsWith('0 /'));
switchTo('all'); $('group').value='个人'; show();
assert.ok($('total').textContent.startsWith('12 /'));
`);
console.log('Checked 630 daily views, 21 romance views, cutaway gates and playback, 6 catalogue modes and role filters.');
