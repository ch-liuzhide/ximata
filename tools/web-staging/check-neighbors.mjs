import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {join,relative} from 'node:path';
import {existsSync,readFileSync} from 'node:fs';
import {actorOf,assetFile,hash,json,rawFile,root,studio} from '../room1704/cast/paths.mjs';
import {checkCyan} from '../room1704/cast/color-checks.mjs';

const sharp=createRequire(new URL('../room1704/package.json',import.meta.url))('sharp');
const book=json(join(root,'docs/prompts/neighbor-poses.json'));
const groups={
  film_li:['wave','align','pause'],
  rider_qiang:['order','ask','book'],
  cafe_zhou:['listen','slip','water'],
  cafe_lin:['proof','free'],
  doubao:['casual_hush','loops']
};
const art=new Set();
const full=1368*1824;
const pixel=(x,y)=>4*(y*1368+x);
const source=(x,y)=>pixel(x+172,y+288);
const references=json(join(studio,'catalog.json')).entries;
assert.equal(Object.keys(book).length,13);
for(const [actor,poses] of Object.entries(groups)){
  const sheet=await sharp(join(studio,'neighbor-'+actor+'.jpg')).metadata();
  assert.deepEqual([sheet.format,sheet.width,sheet.height],['jpeg',2304,144+592*poses.length]);
  assert.deepEqual(Object.values(book).filter(e=>e.actor===actor).map(e=>e.mood),poses);
  for(const mood of poses){
    const key=actor+'_'+mood,e=book[key];
    assert.equal(actorOf(key),actor);
    assert.equal(e.actor,actor);
    assert.equal(e.mood,mood);
    assert(!references.some(entry=>entry.key===key));
    assert(e.title&&e.scene&&e.visible&&e.prompt.includes('identity-preserve'));
    assert.equal(e.source,'docs/prompts/requests/'+key+'_v1.md');
    assert(existsSync(join(root,e.source))&&existsSync(join(root,'assets/backgrounds',e.plate+'.jpg')));
    assert.equal(e.raw,relative(root,rawFile(key)));
    assert.equal(e.inputs[0],actor+'_base_v1');
    const aux={doubao_loops:'doubao_emptyhand_v1',doubao_casual_hush:'doubao_casual_share_v1',
      rider_qiang_ask:'rider_qiang_order_v1',rider_qiang_book:'rider_qiang_order_v1'}[key];
    assert.deepEqual(e.inputs,[actor+'_base_v1',...aux?[aux]:[]]);
    for(const id of e.inputs)assert(existsSync(assetFile(id.slice(0,-3),'png')));
    for(const [id,expected] of [[key,e.sha256.raw],[actor+'_base',e.sha256.base]]){
      if(existsSync(rawFile(id)))assert.equal(hash(readFileSync(rawFile(id))),expected,id);
    }
    assert(!art.has(e.sha256.raw)&&e.sha256.raw!==e.sha256.base);
    art.add(e.sha256.raw);
    const {eyes:[x,y],gesture:[gx,gy],top,bottom,scale}=e;
    const eyeY=scale<.55?202:353;
    const room=630-Math.round(eyeY+(gy-y)*scale);
    assert(gy>y&&room>=26&&eyeY+(top-y)*scale>=35&&eyeY+(bottom-y)*scale>=630,key+' vertical framing');
    const layers=[];
    for(const ext of ['png','webp']){
      const path=assetFile(key,ext),label=key+'.'+ext;
      assert.equal(relative(root,path),ext==='png'?e.png:e.file);
      const bytes=readFileSync(path);
      assert.equal(hash(bytes),e.sha256[ext],label+' digest');
      const img=sharp(bytes);
      const {width,height,hasAlpha,format,isPalette}=await img.metadata();
      assert.deepEqual([width,height,hasAlpha,format],[1368,1824,true,ext]);
      if(ext==='png')assert(isPalette);
      const rgba=await img.ensureAlpha().raw().toBuffer();
      assert(rgba[pixel(x,y)+3]>230&&rgba[pixel(gx,gy)+3]>230,label+' anchors');
      const cyan=actor==='doubao'||actor==='cafe_zhou';
      if(cyan)checkCyan(rgba,label);
      let spill=0,l=1368,r=0,t=1824,b=0;
      for(let i=0;i<full;i++){
        const p=4*i,a=rgba[p+3];
        if(!cyan)spill=Math.max(spill,(rgba[p+1]-Math.max(rgba[p],rgba[p+2]))*a/255);
        if(a<=42)continue;
        const u=i%1368,v=Math.floor(i/1368);
        l=Math.min(l,u);r=Math.max(r,u);t=Math.min(t,v);b=Math.max(b,v);
      }
      assert(spill<=28,label+' residual green');
      assert.deepEqual([t,b],[top,bottom],label+' top/bottom');
      assert(l>172&&r<1195&&top>288&&bottom===1823,label+' source clipped');
      assert((x-l)*scale<954&&(r-x)*scale<954,label+' horizontal framing');
      if(key==='doubao_loops'){
        // Ten distinct red loops on the raised hands. Sample each loop
        // separately, so a missed ring cannot be hidden by the broad scarf.
        for(const [u,v] of [[270,543],[292,499],[334,474],[383,477],[437,562],
          [594,569],[650,484],[696,489],[729,506],[753,541]]){
          let red=0;
          for(let j=v-9;j<=v+9;j++)for(let i=u-9;i<=u+9;i++){
            const p=source(i,j);
            if(rgba[p+3]>230&&rgba[p]>120&&rgba[p+1]<105&&rgba[p+2]<105)red++;
          }
          assert(red>95,label+' loop '+u);
        }
      }
      if(actor==='rider_qiang'){
        // Yellow shell and one long dark diagonal on the same side of
        // the helmet. The slash slopes down toward the viewer's left.
        const line={order:[390,222,436,170],ask:[403,284,441,207],book:[388,245,440,184]}[mood];
        let dark=0,yellow=0;
        for(let i=0;i<=30;i++){
          const u=Math.round(line[0]+i*(line[2]-line[0])/30);
          const v=Math.round(line[1]+i*(line[3]-line[1])/30);
          let found=false;
          for(let d=-8;d<=8;d++){
            const p=source(u+d,v);
            if(rgba[p+3]>190&&rgba[p]<155&&rgba[p+1]<140&&rgba[p+2]<140)found=true;
          }
          if(found)dark++;
          const p=source(u+16,v);
          if(rgba[p]>205&&rgba[p+1]>125&&rgba[p+2]<130&&rgba[p+3]>200)yellow++;
        }
        assert(dark>20&&yellow>18,label+' helmet scuff '+dark+'/'+yellow);
        if(mood==='ask')assert(rgba[source(378,318)+3]<25,label+' hand should stop short');
      }
      layers.push(rgba);
    }
    let area=0,delta=0;
    for(let i=3;i<layers[0].length;i+=4){
      const a=layers[0][i]>=128,b=layers[1][i]>=128;
      if(a||b)area++;
      if(a!==b)delta++;
    }
    assert(area>210000&&delta/area<.01,key+' alpha coverage');
    console.log(key,'eye',x,y,'scale',scale.toFixed(3),'clearance',room,'px silhouette delta',(100*delta/area).toFixed(3)+'%');
  }
}
console.log(art.size+' poses and '+Object.keys(groups).length+' black / white / stage sheets verified');
