// Standalone acceptance for scene-specific sprites. Pass actor IDs for
// per-person review while the other drawings are still in production.
import {createRequire} from 'node:module';
import {join} from 'node:path';
import {existsSync,readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {hash,json,root,studio,rawFile,recipes} from '../room1704/cast/paths.mjs';
import {eyesInOrder,checkCyan} from '../room1704/cast/color-checks.mjs';

const sharp=createRequire(new URL('../room1704/package.json',import.meta.url))('sharp');
const {entries}=json(join(studio,'catalog.json'));
const {rendered,actionProof}=recipes();
const names={
  qwen:['palm','guard','lean','pour','invite'],
  doubao:['flinch','tug','notice','whisper','draw'],
  grok:['point','smell','bass','console','huddle'],
  claude:['hide','working','file','offer','checkline','nearsight'],
  deepseek:['bow','count','pen','listen','lotus'],
  chatgpt:['cup','near','laughing','reach','read'],
  gemini:['passphone','cover','wave','map','phone']
};
const gestures={
  claude:['casual_stop','casual_clock','casual_verse','casual_goodbye'],
  deepseek:['casual_map','casual_smile','casual_shy','tailpoint'],
  doubao:['chin','scarf_book','scarf_offer','casual_share'],
  gemini:['viewfinder','review','flyaway'],
  grok:['casual_laugh','casual_interested','howl'],
  chatgpt:['bookhug','bookpencil'],
  qwen:['tap','barrier','shaky']
};
const selected=process.argv.slice(2);
const actors=selected.length?selected:Object.keys(names);
if(!selected.length){
  const actions=entries.filter(e=>e.series==='action');
  assert.equal(actions.filter(e=>!e.batch).length,36);
  assert.equal(actions.filter(e=>e.batch==='gesture').length,23);
  assert.equal(actions.length,59);
}
const inputs=new Set();
let sheets=0;
for(const actor of actors){
  assert(names[actor],'Unknown actor '+actor);
  const poses=entries.filter(e=>e.actor===actor&&e.series==='action');
  const base=entries.find(e=>e.key===actor+'_base');
  for(const [type,list] of [['action',names[actor]],['gesture',gestures[actor]]]){
    const group=poses.filter(e=>(e.batch||e.series)===type);
    assert.deepEqual(group.map(e=>e.mood),list,actor+' '+type+' sheet order');
    const sheet=await sharp(join(studio,type+'-'+actor+'.jpg')).metadata();
    assert.deepEqual([sheet.format,sheet.width,sheet.height],['jpeg',2304,144+592*list.length]);
    sheets++;
  }
  for(const e of poses){
    const {key,version,art,action,eyes:[x,y]}=e;
    const gesture=e.batch==='gesture';
    assert.equal(e.reference,actor+'_base_v1');
    assert.equal(e.base,base.version);
    assert.equal(art.anchor,base.art.input);
    assert.equal(e.suit,key==='deepseek_lotus'||e.mood.startsWith('casual_')?'casual':'signature');
    assert.equal(e.status,'drawn');
    assert.equal(e.prompt,rendered[key]);
    assert(e.visible&&e.label&&e.prompt.includes(gesture?'identity-preserve':'sole edit target'));
    if(gesture){
      assert.deepEqual(e.inputs,actionProof[key].inputs);
      assert.equal(e.inputs[0],e.reference);
      if(e.suit==='casual')assert(e.inputs.includes(actor+'_casual_v1'));
      for(const version of e.inputs)assert(entries.some(r=>r.actor===actor&&r.version===version&&r.art),'Missing reference '+version);
    }
    assert(existsSync(join(root,'docs/prompts/requests/'+version+'.md')));
    assert(existsSync(join(root,'assets/backgrounds/'+action.plate+'.jpg')));
    assert.deepEqual(action.gesture,actionProof[key].gesture.map((v,i)=>Math.round(v*art.scale+art.offset[i])));
    assert(!inputs.has(art.input)&&art.input!==art.anchor,'Repeated artwork '+key);
    inputs.add(art.input);
    if(existsSync(rawFile(key)))assert.equal(hash(readFileSync(rawFile(key))),art.input);
    const [gx,gy]=action.gesture,[l,t,r,b]=art.bounds;
    if(gesture){
      // The transparent gutters added by matte.mjs can conceal clipping at
      // the original drawing's boundary. Check the actual source edges.
      const [dx,dy]=art.offset;
      assert(l>dx&&r<art.width-1-dx&&t>dy,key+' touches a source edge');
    }
    const medium=Math.min(.885,318/(y-t));
    const drop=Math.max(1,gy-y);
    const ordinary=Math.min(medium,(gesture?251:420)/drop);
    const wide=gesture&&ordinary<.55;
    const k=wide?Math.min(.549,167/(y-t),402/drop):ordinary;
    assert.equal(action.scale,k,key+' proof scale');
    const eyeY=wide?202:353;
    const handY=Math.round(eyeY+(gy-y)*k);
    const room=(gesture?630:Math.floor(1080*.74))-handY;
    assert(room>=26&&handY>=35,key+' dialogue clearance');
    assert([l,r].every(v=>Math.abs(v-x)*k<954),key+' outside stage');
    assert(eyeY+(b-y)*k>=(gesture?630:800),key+' floating bottom');
    const alpha=[];
    for(const ext of ['png','webp']){
      const data=readFileSync(join(root,e[ext]));
      assert.equal(hash(data),art[ext],key+'.'+ext);
      const img=sharp(data);
      const {format,width,height,hasAlpha,isPalette}=await img.metadata();
      assert.deepEqual([format,width,height,hasAlpha],[ext,1368,1824,true]);
      assert(ext!=='png'||isPalette,key+' PNG palette');
      const pixels=await img.ensureAlpha().raw().toBuffer();
      assert(pixels[(y*width+x)*4+3]>230,key+' eye anchor');
      assert(pixels[(gy*width+gx)*4+3]>160,key+' gesture anchor');
      if(actor==='gemini'){
        if(key==='gemini_viewfinder'){
          // The violet eye is behind the black viewfinder. Check the
          // eyepiece on the left and the uncovered blue iris on the right.
          let dark=0,blue=0;
          for(let v=y-18;v<=y+18;v++)for(let dx=48;dx<85;dx++){
            const i=4*(v*width+x-dx),j=4*(v*width+x+dx);
            if(pixels[i+3]>235&&Math.max(pixels[i],pixels[i+1],pixels[i+2])<110)dark++;
            if(pixels[j+3]>235&&pixels[j+2]>160&&pixels[j+2]>pixels[j+1]+42&&pixels[j+1]>pixels[j]+14)blue++;
          }
          assert(dark>700&&blue>80,key+'.'+ext+' finder and blue iris');
        }else eyesInOrder(pixels,width,x,y,key+'.'+ext);
      }
      if(actor==='doubao')checkCyan(pixels,key+'.'+ext);
      alpha.push(pixels);
    }
    let area=0,delta=0;
    for(let i=3;i<alpha[0].length;i+=4){
      const a=alpha[0][i]>=128,b=alpha[1][i]>=128;
      if(a||b)area++;
      if(a!==b)delta++;
    }
    assert(area>210000&&delta/area<.01,key+' alpha coverage');
    console.log(version,'eye',x,y,'scale',k.toFixed(3),k<medium?'wider':'medium','clearance',room,'px','silhouette delta',(100*delta/area).toFixed(3)+'%');
  }
}
console.log(inputs.size,'actions and',sheets,'black / white / stage sheets verified');
