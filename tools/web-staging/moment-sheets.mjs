// node moment-sheets.mjs [--week | --remote | --playful] [chatgpt claude gemini deepseek grok qwen doubao]
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const sharp=createRequire(new URL('../room1704/package.json',import.meta.url))('sharp');
import {assetFile,json,root,studio} from '../room1704/cast/paths.mjs';
import {run,bytes} from '../room1704/cast/browser.mjs';

const book=json(join(root,'docs/prompts/moment-poses.json'));
const names=new Map(json(join(studio,'catalog.json')).cast.map(({id,name})=>[id,name]));
const requested=process.argv.slice(2);
const week=requested[0]==='--week';
const remote=requested[0]==='--remote';
const playful=requested[0]==='--playful';
const staged=remote||playful;
if(week||staged)requested.shift();
const edition=playful?'playful':remote?'remote':week?'week-one':'moments';
const cues=readFileSync(join(root,'docs/prompts','web-'+edition+'.md'),'utf8');
const orders=new Set([...cues.matchAll(/\(requests\/([a-z_]+)_v1\.md\)/g)].map(m=>m[1]));
const rows=Object.entries(book).filter(([key])=>orders.has(key));
assert.equal(rows.length,orders.size,'Register every pose in this group before drawing its proofs');
const groups=Object.groupBy(rows,([,e])=>e.actor);
const url=(file,type)=>'data:image/'+type+';base64,'+readFileSync(file).toString('base64');
// The last column uses the game's own placement and clipping. The titles and
// close-ups are proof annotations only, never part of a character texture.
const trials={
  claude_here:['c07_d20b_06','三人回信',502,826],
  doubao_board:['c05_n159','等待回应',503,806],
  deepseek_bowl:['c08_n092','倾碗',476,735],
  qwen_walk:['c08_n138','水榭走指',361,851],
  qwen_timer:['c08_n095','室内候时',557,753],
  grok_fangs:['c07_d20b_02','面具遮脸',532,619],
  deepseek_whale:['c07_d20b_06','三人回信',266,603],
  doubao_seaweed:['c05_n161','画完举高',511,778],
  grok_maskpeek:['c07_d20b_x_01','移开面具',724,561],
  grok_ready:['c07_d15d_start','室内开局',595,827],
  qwen_timeup:['c08_n150_pass','举表报时',348,507],
  grok_sheet:['c09_n203','披上床单',535,593],
  deepseek_spoons:['c06_n225','饭勺扮獠牙',471,539],
  gemini_grimace:['c05_n201','拍给她看',516,503],
  doubao_sheet:['c09_n207','床单下的七个脑袋',512,854],
  deepseek_dry:['c04_n144','捏好干布',333,826],
  qwen_bundle:['c02_be01_table','递出一人份挂面',530,866],
  qwen_twotea:['c08_te_06','对着灯看杯套',494,601],
  qwen_rinse:['c08_d30_05_meal','搓掉手背上的字',571,831]
};
const partners={
  c07_d20b_06:['grok_maskpeek','deepseek_whale','claude_here'],
  c06_n225:['grok_fangs','deepseek_spoons'],
  c05_n201:['grok_fangs','gemini_grimace']
};
async function draw({rows,name,staged,characters}){
  const canvas=document.createElement('canvas'),c=canvas.getContext('2d');
  canvas.width=staged?3360:2304;canvas.height=144+592*rows.length;
  const fill=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
  const label=(str,x,y,sz=30,color='#fff4de',weight=600)=>{
    c.fillStyle=color;c.font=weight+' '+sz+'px "PingFang SC","Noto Sans CJK SC",sans-serif';
    c.textBaseline='middle';c.fillText(str,x,y);
  };
  const image=async src=>{const img=new Image();img.src=src;await img.decode();return img};
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  fill(0,0,canvas.width,canvas.height,'#161722');
  for(const [i,title] of [name+'   /   参考','黑底  /  PNG','白底  /  WebP','动作与持物    /    对白框上沿 y = 630'].entries())
    label(title,28+i*408,75,36);
  if(staged)label(rows[0].actor==='qwen'&&rows.some(e=>e.key==='qwen_twotea')?'手势与实景    /    构图和动作细节':'屏内与室内    /    同框试排和动作细节',2308,75,36);
  for(const [i,row] of rows.entries()){
    const {key,title,scale,eyes:[ex,ey],gesture:[,gy],top}=row;
    const [ref,png,webp,plate]=await Promise.all([row.ref,row.png,row.webp,row.plate].map(image));
    const y=140+592*i;
    for(const [j,img] of [ref,png,webp].entries()){
      const px=28+408*j;
      fill(px,y,392,576,['#514d5c','#000000','#ffffff'][j]);
      // Source pixels at 1:1 plus a 172 x 288 transparent gutter.
      c.drawImage(img,172,288,1024,1536,px+6,y+6,380,570);
    }
    // Single-actor framing. Keep 26 pixels above the dialogue frame and
    // lower the eyes only as far as the measured gesture permits.
    const x=1252,eyeY=Math.min(353,Math.floor(604-(gy-ey)*scale));
    const py=Math.round(eyeY+(gy-ey)*scale);
    c.save();c.translate(x,y);c.scale(1024/1920,1024/1920);
    c.beginPath();c.rect(0,0,1920,630);c.clip();
    c.drawImage(plate,0,0,1920,1080);
    c.drawImage(webp,960-scale*ex,eyeY-scale*ey,1368*scale,1824*scale);
    c.restore();
    fill(x,y+336,1024,240,'#111522');
    fill(x+30,y+368,6,173,'#ffb768');
    label('眼位 '+eyeY+'     ·     动作下沿 '+py+'     ·     离对白框 '+(630-py)+' px',x+59,y+390,27);
    label(title,x+59,y+469,35);
    label('倍率 '+scale.toFixed(3),x+785,y+469,28,'#efc697');
    label(key+'_v1',x+59,y+522,25,'#efc697',500);
    label('头顶 '+Math.round(eyeY-(ey-top)*scale)+' px',x+785,y+522,24,'#f5e8da',500);
    if(!staged)continue;
    const [id,caption,px,pyDetail]=row.trial;
    const files=new Map([[key,webp]]);
    const actors=await Promise.all(row.cast.map(async a=>{
      if(a.key!==key)files.set(a.key,await image(a.webp));
      const art={file:a.key,eyes:a.eyes,top:a.top,bottom:a.bottom,action:{gesture:a.gesture,scale:a.scale}};
      return {id:a.actor,active:false,art};
    }));
    if(row.inset)files.set('pavilion',await image(row.inset));
    // The room version lowers the eyes again as we pull out. Test a wider
    // alternative there as well as the fixed framing in the previous column.
    const mode=row.room?'stage':'remote';
    const shot=row.room?{scale:Math.floor(1000*(604-353)/(gy-ey))/1000}:{};
    const frame={node:{id},plate:row.backdrop,actors,shot,blocking:{mode,inset:row.inset?'pavilion':undefined}};
    const game={manifest:{characters},shots:{},backgrounds:{pavilion:'pavilion'}};
    const v={frame,game,story:{options:[]},saves:{prefs:{motion:false}}};
    const tx=2308;
    c.save();c.translate(tx,y);c.scale(1024/1920,1024/1920);
    c.beginPath();c.rect(0,0,1920,630);c.clip();
    c.drawImage(plate,0,0,1920,1080);
    window.MomentStage.drawCast({v,c,get:k=>files.get(k)});
    c.restore();
    fill(tx,y+336,1024,240,'#111522');
    fill(tx,y+336,398,240,'#514d5c');
    const detailWidth={doubao_sheet:692,qwen_twotea:930,deepseek_dry:660}[key]||560;
    const detailHeight=Math.round(detailWidth*240/398);
    c.drawImage(webp,172+px-detailWidth/2,288+pyDetail-detailHeight/2,detailWidth,detailHeight,tx,y+336,398,240);
    label(caption,tx+440,y+390,35);
    label(id,tx+440,y+456,29,'#efc697',500);
    const single=key==='qwen_twotea'?'室外单人':'室内单人';
    label(row.room?single+'    ·    远景倍率 '+shot.scale.toFixed(3):row.inset?'共鸣沙盒':actors.length+' 人同屏',tx+440,y+518,26,'#f5e8da',500);
  }
  return canvas.toDataURL('image/png');
}

await run(async page=>{
  const characters=staged?json(join(root,'scripts/manifest.json')).characters:undefined;
  if(staged){
    const {build}=await import('esbuild');
    const bundle=await build({entryPoints:[join(root,'src/ui/stage.ts')],platform:'browser',
      bundle:true,write:false,format:'iife',globalName:'MomentStage'});
    await page.addScriptTag({content:bundle.outputFiles[0].text});
  }
  for(const actor of requested.length?requested:Object.keys(groups)){
    assert(groups[actor]?.length,actor);
    const rows=groups[actor].map(([key,e])=>{
      const reference=e.inputs.find(id=>/_(casual|emptyhand)_v1$/.test(id))??e.inputs[0];
      const trial=staged&&trials[key];
      const cast=staged&&(partners[trial[0]]??[key]).map(k=>{
        const {actor,eyes,top,bottom,gesture,scale,file}=book[k];
        return {key:k,actor,eyes,top,bottom,gesture,scale,webp:k===key?undefined:url(join(root,file),'webp')};
      });
      const inset=key==='qwen_walk'&&url(join(root,'assets/backgrounds/bg_sandbox_qwen_pavilion.jpg'),'jpeg');
      return {...e,key,ref:url(assetFile(reference.slice(0,-3),'webp'),'webp'),
        trial,cast,inset,room:['qwen_timer','grok_ready','doubao_sheet','deepseek_dry',
          'qwen_bundle','qwen_twotea','qwen_rinse'].includes(key),backdrop:e.plate,
        png:url(join(root,e.png),'png'),webp:url(join(root,e.file),'webp'),
        plate:url(join(root,'assets/backgrounds',e.plate+'.jpg'),'jpeg')};
    });
    const output=await page.evaluate(draw,{rows,name:names.get(actor),staged,characters});
    const info=await sharp(bytes(output)).jpeg({quality:95,chromaSubsampling:'4:4:4',mozjpeg:true})
      .toFile(join(studio,'moment-'+(playful?'playful-':remote?'remote-':week?'week-':'')+actor+'.jpg'));
    console.log(actor,info.width,info.height);
  }
},{book:true});
