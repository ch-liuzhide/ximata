// Check the empty-hand dialogue set independently from the wardrobe and dark alternates.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {existsSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {json,studio,root,recipes,rawFile,hash} from '../room1704/cast/paths.mjs';
import {eyesInOrder,checkCyan} from '../room1704/cast/color-checks.mjs';

const sharp=createRequire(new URL('../room1704/package.json',import.meta.url))('sharp');
const cast=json(join(studio,'catalog.json')),prompts=recipes().rendered;
const names={
  claude:['distant','moved','bashful'],
  chatgpt:['listening','abashed','relieved'],
  gemini:['focus','soft','unsure'],
  deepseek:['focused','bashful','bright'],
  grok:['uneasy','casual_uneasy','tender'],
  qwen:['composed','troubled','bashful'],
  doubao:['quiet','bashful','laughing']
};
const all=cast.entries.filter(e=>e.series==='dialogue');
const keys=Object.entries(names).flatMap(([actor,poses])=>poses.map(m=>actor+'_'+m));
assert.deepEqual(all.map(e=>e.key).sort(),keys.sort());
assert.equal(new Set(all.map(e=>e.art.input)).size,21);

for(const e of all){
  const {actor,key,reference,art,eyes:[x,y]}=e;
  const base=cast.entries.find(a=>a.actor===actor&&a.mood==='base');
  assert.equal(reference,actor+'_base_v1');
  assert.equal(e.base,reference);
  assert.equal(art.anchor,base.art.input);
  assert.equal(e.status,'drawn');
  assert.equal(e.suit,key==='grok_casual_uneasy'?'casual':'signature');
  if(actor==='doubao')assert.equal(e.outfit.label,'米白短外套');
  if(actor==='deepseek')assert.match(e.outfit.garments,/口袋空着/);
  assert.equal(e.prompt,prompts[key]);
  assert(e.label&&e.visible&&e.prompt.includes('sole edit target'));
  assert(existsSync(join(root,'docs/prompts/requests/'+e.version+'.md')));
  if(existsSync(rawFile(key)))assert.equal(hash(readFileSync(rawFile(key))),art.input);
  const channels=[];
  for(const ext of ['png','webp']){
    const data=readFileSync(join(root,e[ext]));
    assert.equal(hash(data),art[ext],key);
    const source=sharp(data);
    const {format,width,height,hasAlpha}=await source.metadata();
    assert.deepEqual([format,width,height,hasAlpha],[ext,1368,1824,true]);
    const raster=await source.ensureAlpha().raw().toBuffer();
    if(actor==='gemini')eyesInOrder(raster,width,x,y,key+'.'+ext);
    if(actor==='doubao')checkCyan(raster,key+'.'+ext);
    const alpha=await source.extractChannel('alpha').raw().toBuffer();
    assert(alpha[y*width+x]>240,key+' eye anchor');
    const [l,t,r,b]=art.bounds;
    assert(l>=width*.12&&r<=width*.88&&t>=height*.12&&b===height-1,key+' cut bounds');
    assert.equal(alpha[0],0);
    channels.push(alpha);
  }
  let visible=0,mismatch=0;
  for(let i=0;i<channels[0].length;i++){
    const a=channels[0][i]>=128,b=channels[1][i]>=128;
    if(a||b)visible++;
    if(a!==b)mismatch++;
  }
  assert(visible>300000&&mismatch/visible<.01,key+' matte mismatch');
  console.log(e.version,'eye',x,y,'silhouette delta '+(100*mismatch/visible).toFixed(3)+'%');
}
for(const id of Object.keys(names)){
  const meta=await sharp(join(studio,'dialogue-'+id+'.jpg')).metadata();
  assert.deepEqual([meta.format,meta.width,meta.height],['jpeg',2304,1920]);
}
console.log(all.length,'dialogue poses and seven black / white / stage sheets verified');
