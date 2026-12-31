// Independent sources for the hand and prop shots, outside the main cast index.
// node moment-art.mjs --source chatgpt_casual_duck /path/to/original.png
// node moment-art.mjs chatgpt_casual_duck   (rebuild from its existing original)
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {constants,copyFileSync,existsSync,readFileSync} from 'node:fs';
import {join,relative} from 'node:path';
import {createRequire} from 'node:module';
const sharp=createRequire(new URL('../room1704/package.json',import.meta.url))('sharp');
import {actorOf,assetFile,folders,hash,masks,rawFile,recipes,root} from '../room1704/cast/paths.mjs';
import {clamp,unmix} from '../room1704/cast/chroma.mjs';

const args=process.argv.slice(2);
const intake=args[0]==='--source';
if(intake)args.shift();
const step=intake?2:1;
assert(args.length&&args.length%step===0,'Expected keys or --source <key> <original.png> pairs');
const orders=['web-moments','web-week-one','web-remote','web-playful']
  .map(name=>readFileSync(join(root,'docs/prompts',name+'.md'),'utf8')).join('\n');
const allowed=new Set([...orders.matchAll(/\(requests\/([a-z_]+)_v1\.md\)/g)].map(m=>m[1]));
// Keep the green stripes on Gemini's cuffs and the prism details on her skirt.
const inkBounds={
  gemini_snicker:[[310,770,460,890],[536,951,639,1084],[206,1138,689,1462]],
  gemini_listen:[[193,625,363,758],[662,863,803,975],[216,1136,698,1456]],
  gemini_spoon:[[664,797,827,966],[331,1152,983,1475]],
  gemini_pair:[[264,873,413,1011],[677,928,824,1057],[145,1155,813,1490],[435,700,722,769]],
  gemini_grimace:[[153,631,324,759],[650,721,828,850],[100,1085,828,1457]],
  doubao_pair:[[376,785,670,879]],
  // The blue whale and the crayon border belong to the opaque paper.
  doubao_sheet:[[226,669,796,1044]]
};
// The controller has a mint band. On these costume-only shots the tiny
// cyan areas elsewhere are blue key colour trapped between ink outlines.
const cyanCleanup=new Set(['grok_fangs','grok_maskpeek','grok_ready','grok_sheet']);
const braidGaps={
  qwen_timer:[262,418,323,546],
  qwen_walk:[306,465,359,600]
};
// Fine enclosed wisps in front of the left cup and near the hair tie.
// At these locations the mask can jump to full opacity inside a single lock.
const innerLocks={
  qwen_twotea:[[319,418,343,535],[357,1030,376,1095]],
  qwen_rinse:[[298,407,316,455]]
};
function subtractKey(dst,p,bg,amount){
  const keep=clamp(1-amount);
  if(keep*dst[p+3]<14){dst[p+3]=0;return;}
  for(let c=0;c<3;c++)dst[p+c]=clamp(Math.round(bg[c]+(dst[p+c]-bg[c])/keep),0,255);
  dst[p+3]=Math.round(dst[p+3]*keep);
}
// The clear domes transmit the pink background even in the interior of
// the ISNet silhouette. Measure the local key above each cup. Estimate the
// transmitted fraction from the neutral plastic's red minus green residual.
// Reconstruct from the source to avoid the hard blocks of a binary matte.
function clearTeaLids(dst,src,width){
  for(const [l,t,r,b,sx,sy] of [[179,391,329,466,198,366],[651,593,805,673,760,566]]){
    const bg=[0,0,0];
    for(let y=sy;y<sy+12;y++)for(let x=sx;x<sx+12;x++){
      for(let c=0;c<3;c++)bg[c]+=src[3*(width*y+x)+c]/144;
    }
    for(let y=t;y<=b;y++)for(let x=l;x<=r;x++){
      const i=width*y+x,p=4*i;
      if(!dst[p+3])continue;
      const [red,green,blue]=src.subarray(i*3,i*3+3);
      // Keep both dark violet straws and the amber liquid underneath.
      if(red<=green||blue<=green||red<=blue)continue;
      const fraction=clamp((red-blue)/13)*Math.min((red-green)/(bg[0]-bg[1]),(blue-green)/(bg[2]-bg[1]));
      dst[p]=red;dst[p+1]=green;dst[p+2]=blue;dst[p+3]=255;
      subtractKey(dst,p,bg,fraction);
    }
  }
}
const originals=new Map();
for(let i=0;i<args.length;i+=step){
  const key=args[i],id=actorOf(key);
  assert(allowed.has(key)&&id&&!key.endsWith('_base')&&!originals.has(key),'Unknown or duplicate key '+key);
  const ticket=readFileSync(join(root,'docs/prompts/requests',key+'_v1.md'),'utf8');
  assert(/状态 \*\*(制作中|待验收|已完成)\*\*/.test(ticket)&&ticket.includes('认领人 角色组 expressions'));
  assert(ticket.includes(relative(root,assetFile(key,'png')).replace(/\.png$/,'.{png,webp}')));
  assert(existsSync(rawFile(id+'_base')),'Missing character reference '+key);
  const original=intake?args[i+1]:rawFile(key);
  const {format,width,height}=await sharp(original).metadata();
  assert.deepEqual([format,width,height],['png',1024,1536],key+' native portrait');
  const digest=hash(readFileSync(original));
  if(existsSync(rawFile(key)))assert.equal(hash(readFileSync(rawFile(key))),digest,'Refusing to overwrite '+key);
  originals.set(key,{original,digest,id});
}

folders();
for(const [key,{original,digest,id}] of originals){
  if(!existsSync(rawFile(key)))copyFileSync(original,rawFile(key),constants.COPYFILE_EXCL);
  // Key the mask to the source. A later approved correction cannot reuse the old mask.
  const matte=join(masks,'moment-'+digest+'.png');
  if(!existsSync(matte))execFileSync('uv',['run','--python','3.11','--with','rembg[cpu,cli]==2.0.91',
    'rembg','i','-m','isnet-anime','-om',rawFile(key),matte],{stdio:['ignore','ignore','inherit']});
  const {data,info:{width:w,height:h}}=await sharp(rawFile(key)).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
  const mask=await sharp(matte).greyscale().raw().toBuffer();
  assert.equal(mask.length,w*h);
  const colorKey=recipes().edit.keys[id];
  const expected=colorKey.slice(1).match(/../g).map(c=>parseInt(c,16));
  const options={
    chatgpt:{magentaEdge:true,magentaStrands:true},
    deepseek:{magentaEdge:true},
    qwen:{magentaEdge:true,protectInterior:true},
    doubao:inkBounds[key]&&{protectInterior:true,inkBounds:inkBounds[key]},
    gemini:{protectInterior:true,inkBounds:inkBounds[key]}
  }[id];
  const {dst,bg}=unmix(data,mask,w,h,expected,key,options);
  if(key==='qwen_twotea')clearTeaLids(dst,data,w);
  const cleanCyan=cyanCleanup.has(key),braid=braidGaps[key];
  const locks=innerLocks[key];
  let left=w,right=-1,top=h,bottom=-1,area=0,cut=0;
  for(let p=0;p<dst.length;p+=4){
    if(!dst[p+3])continue;
    const x=p/4%w,y=Math.floor(p/(4*w));
    if(cleanCyan&&!(key==='grok_ready'&&x>=440&&x<=750&&y>=740&&y<=800)){
      const spill=Math.min(dst[p+1],dst[p+2])-dst[p];
      if(spill>5)subtractKey(dst,p,bg,(spill-5)/(Math.min(bg[1],bg[2])-bg[0]));
    }
    // Restrict the last pink unmix to the inside of the loop. Elsewhere
    // the original hair has its own violet highlights of a similar hue.
    if(braid&&x>=braid[0]&&x<=braid[2]&&y>=braid[1]&&y<=braid[3]){
      const excess=Math.min((dst[p]-dst[p+1]-28)/(bg[0]-bg[1]-28),
        (dst[p+2]-dst[p+1]-46)/(bg[2]-bg[1]-46));
      if(excess>0&&dst[p]>dst[p+2]-29)subtractKey(dst,p,bg,excess);
    }
    if(locks?.some(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b)){
      const q=p/4*3,r=data[q],g=data[q+1],b=data[q+2];
      if(r>g+30&&b>g+41&&r>b-24){
        dst[p]=r;dst[p+1]=g;dst[p+2]=b;dst[p+3]=255;
        subtractKey(dst,p,bg,(r-g-30)/(bg[0]-bg[1]-30));
      }
    }
    // Doubao has warm hair. Unmix the last traces of the cyan key
    // in gaps between strands, allowing cool silver accents below the face.
    // Protect the gamepad's mint line and the blue crayon on the drawing.
    if(id==='doubao'&&bg[2]>200&&bg[1]>200&&
       !inkBounds[key]?.some(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b)){
      const spill=Math.min(dst[p+1],dst[p+2])-dst[p];
      // Avoid sharing a mint palette entry with the fine strands on this pose.
      const allow=key==='doubao_pair'||p<dst.length/3?0:12;
      if(spill>allow){
        const keep=clamp(1-(spill-allow)/(Math.min(bg[1],bg[2])-bg[0]));
        if(keep<.06){dst[p+3]=0;continue;}
        for(let c=0;c<3;c++)dst[p+c]=clamp(Math.round(bg[c]+(dst[p+c]-bg[c])/keep),0,255);
        dst[p+3]=Math.round(dst[p+3]*keep);
      }
    }
    if(dst[p+3]<=42)continue;
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
    area++;
    if(y===h-1)cut++;
  }
  assert(left>0&&right<w-1&&top>0&&bottom===h-1&&cut>w*.08&&area>w*h*.15&&area<w*h*.93,
    'Check source edges for '+key+' '+[left,top,right,bottom,cut,area]);
  const sprite=sharp(dst,{raw:{width:w,height:h,channels:4}})
    .extend({top:288,left:172,right:172,bottom:0,background:'#00000000'});
  await sprite.clone().webp({quality:93,alphaQuality:100,effort:5,smartSubsample:true}).toFile(assetFile(key,'webp'));
  await sprite.clone().png({palette:true,colours:256,dither:.55,effort:8}).toFile(assetFile(key,'png'));
  const checksum=ext=>hash(readFileSync(assetFile(key,ext)));
  console.log(JSON.stringify({key,bounds:[left+172,top+288,right+172,bottom+288],
    sha256:{raw:digest,base:hash(readFileSync(rawFile(id+'_base'))),png:checksum('png'),webp:checksum('webp')}}));
}
