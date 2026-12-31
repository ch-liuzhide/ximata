import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {join,relative} from 'node:path';
import {existsSync,readFileSync} from 'node:fs';
import {actorOf,assetFile,hash,json,rawFile,root,studio} from '../room1704/cast/paths.mjs';
import {checkCyan,eyesInOrder} from '../room1704/cast/color-checks.mjs';

const sharp=createRequire(new URL('../room1704/package.json',import.meta.url))('sharp');
const book=json(join(root,'docs/prompts/moment-poses.json'));
const groups={
  chatgpt:['casual_hide','casual_duck','casual_sweat'],
  claude:['takehand','teacup'],
  gemini:['snicker','listen'],
  deepseek:['manual','watch','lunchbox','again','warmcup'],
  grok:['earbud','tremble'],
  qwen:['write','letter','creased','twopalms'],
  doubao:['hush','sticks']
};
const weekGroups={
  deepseek:['playback','mouth','pair'],
  doubao:['measure','cards','pair'],
  claude:['four'],
  gemini:['spoon','pair'],
  qwen:['soup','shield'],
  chatgpt:['level','peek'],
  grok:['pair']
};
const remoteGroups={
  claude:['here'],
  doubao:['board','seaweed'],
  deepseek:['bowl','whale'],
  qwen:['walk','timer','timeup'],
  grok:['fangs','maskpeek','ready']
};
const playfulGroups={
  doubao:['sheet'],
  grok:['sheet'],
  deepseek:['spoons','dry'],
  gemini:['grimace'],
  qwen:['bundle','twotea','rinse']
};
const wardrobe={
  chatgpt_casual_hide:['chatgpt_casual_v1','chatgpt_casual_duck_v1'],
  chatgpt_casual_duck:['chatgpt_casual_v1','chatgpt_bookhug_v1'],
  chatgpt_casual_sweat:['chatgpt_casual_v1'],
  deepseek_manual:['deepseek_casual_v1'],
  deepseek_watch:['deepseek_casual_v1'],
  deepseek_lunchbox:['deepseek_casual_v1'],
  deepseek_again:['cg_deepseek_eighty_metres'],
  doubao_sticks:['doubao_emptyhand_v1','cg_doubao_taut'],
  doubao_measure:['doubao_emptyhand_v1'],
  doubao_cards:['doubao_emptyhand_v1'],
  claude_four:['doubao_cards_v1'],
  qwen_shield:['qwen_manager_ready_v1'],
  chatgpt_peek:['chatgpt_bookhug_v1'],
  doubao_pair:['doubao_emptyhand_v1','grok_pair_v1'],
  gemini_pair:['grok_pair_v1'],
  deepseek_pair:['grok_pair_v1'],
  doubao_board:['doubao_emptyhand_v1'],
  doubao_seaweed:['doubao_emptyhand_v1','doubao_board_v1'],
  grok_maskpeek:['grok_fangs_v1'],
  grok_ready:['grok_pair_v1'],
  qwen_timeup:['qwen_timer_v1'],
  grok_sheet:['grok_fangs_v1'],
  doubao_sheet:['doubao_emptyhand_v1','doubao_board_v1'],
  qwen_twotea:['cg_qwen_osmanthus_tea']
};
const editions=[
  ['web-moments','',groups,20],
  ['web-week-one','week-',weekGroups,14],
  ['web-remote','remote-',remoteGroups,11],
  ['web-playful','playful-',playfulGroups,8]
];
const orders=new Set();
for(const [name,,edition,size] of editions){
  const cues=readFileSync(join(root,'docs/prompts',name+'.md'),'utf8');
  const keys=[...cues.matchAll(/\(requests\/([a-z_]+)_v1\.md\)/g)].map(m=>m[1]);
  assert.equal(keys.length,size,name+' number of orders');
  const poses=Object.entries(edition).flatMap(([actor,moods])=>moods.map(m=>actor+'_'+m));
  assert.deepEqual(keys.sort(),poses.sort(),name+' one figure per order');
  for(const key of keys){assert(!orders.has(key),key);orders.add(key)}
}
assert.deepEqual(Object.keys(book).sort(),[...orders].sort(),'One figure per order');
const art=new Set();
const full=1368*1824;
const pixel=(x,y)=>4*(y*1368+x);
const source=(x,y)=>pixel(x+172,y+288);
const references=json(join(studio,'catalog.json')).entries;
let sheets=0;
for(const [,prefix,edition] of editions)for(const [actor,poses] of Object.entries(edition)){
  const sheet=await sharp(join(studio,'moment-'+prefix+actor+'.jpg')).metadata();
  sheets++;
  const staged=prefix==='remote-'||prefix==='playful-';
  assert.deepEqual([sheet.format,sheet.width,sheet.height],['jpeg',staged?3360:2304,144+592*poses.length]);
  assert.deepEqual(Object.values(book).filter(e=>e.actor===actor&&poses.includes(e.mood)).map(e=>e.mood),poses);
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
    assert.deepEqual(e.inputs,[actor+'_base_v1',...wardrobe[key]??[]]);
    for(const id of e.inputs){
      const path=id.startsWith('cg_')?join(root,'assets/cg',id+'.jpg'):assetFile(id.slice(0,-3),'png');
      assert(existsSync(path),id);
    }
    for(const [id,expected] of [[key,e.sha256.raw],[actor+'_base',e.sha256.base]]){
      if(existsSync(rawFile(id)))assert.equal(hash(readFileSync(rawFile(id))),expected,id);
    }
    assert(!art.has(e.sha256.raw)&&e.sha256.raw!==e.sha256.base);
    art.add(e.sha256.raw);
    const {eyes:[x,y],gesture:[gx,gy],top,bottom,scale}=e;
    const k=Math.min(.885,315/(y-top),565/(gy-top),380/(gy-y));
    assert.equal(scale,Math.floor(k*1000)/1000,key+' proof scale');
    const eyeY=Math.min(353,Math.floor(604-(gy-y)*scale));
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
      if(key==='doubao_pair'){
        // Check all edges, leaving the mint stripe to the gamepad tests below.
        const withoutTrim=Buffer.from(rgba);
        for(let v=785;v<=879;v++){
          for(let u=376;u<=670;u++)assert(rgba[source(u,v)+3]>230,label+' gamepad interior');
          withoutTrim.fill(0,source(376,v),source(671,v));
        }
        checkCyan(withoutTrim,label);
      }else if(key==='doubao_sheet'){
        const border=Buffer.from(rgba);
        for(let v=669;v<=1044;v++){
          for(let u=226;u<=796;u++)assert(rgba[source(u,v)+3]>240,label+' solid drawing board');
          border.fill(0,source(226,v),source(797,v));
        }
        checkCyan(border,label);
      }else if(actor==='doubao')checkCyan(rgba,label);
      if(actor==='grok'&&staged){
        const edges=Buffer.from(rgba);
        if(key==='grok_ready'){
          // Leave the intentional mint band to the controller check below.
          for(let v=740;v<=800;v++)edges.fill(0,source(440,v),source(751,v));
        }
        checkCyan(edges,label);
      }
      if(key==='qwen_timer'||key==='qwen_walk'){
        const [l,t,r,b]=key==='qwen_timer'?[262,418,323,546]:[306,465,359,600];
        for(let v=t;v<=b;v++)for(let u=l;u<=r;u++){
          const p=source(u,v);
          if(rgba[p+2]>rgba[p]+26)continue;
          const pink=Math.min(rgba[p],rgba[p+2])-rgba[p+1];
          assert(pink*rgba[p+3]/255<62,label+' pink spill in the braid');
        }
      }
      if(actor==='gemini')eyesInOrder(rgba,width,x,y,label);
      let spill=0,l=1368,r=0,t=1824,b=0;
      for(let i=0;i<full;i++){
        const p=4*i,a=rgba[p+3];
        if(actor==='claude')spill=Math.max(spill,(rgba[p+1]-Math.max(rgba[p],rgba[p+2]))*a/255);
        if(actor==='chatgpt')spill=Math.max(spill,(Math.min(rgba[p],rgba[p+2])-rgba[p+1])*a/255);
        if(a<=42)continue;
        const u=i%1368,v=Math.floor(i/1368);
        l=Math.min(l,u);r=Math.max(r,u);t=Math.min(t,v);b=Math.max(b,v);
      }
      assert(spill<=(actor==='chatgpt'?50:28),label+' key-colour spill');
      // Palette quantization can push the crown's faintest pixel past alpha 42.
      // Keep the WebP alpha exact and allow at most one weak row in the PNG.
      if(ext==='png'&&t===top-1){
        for(let u=l;u<=r;u++)assert(rgba[pixel(u,t)+3]<=64,label+' stray top edge');
      }else assert.equal(t,top,label+' crown');
      assert.equal(b,bottom,label+' bottom');
      assert(l>172&&r<1195&&top>288&&bottom===1823,label+' source clipped');
      assert((x-l)*scale<954&&(r-x)*scale<954,label+' horizontal framing');
      const at=(u,v)=>rgba.subarray(source(u,v),source(u,v)+4);
      const near=(u,v,radius,colour)=>{
        let count=0;
        for(let j=v-radius;j<=v+radius;j++)for(let i=u-radius;i<=u+radius;i++){
          const px=at(i,j);
          if(px[3]>230&&colour(px))count++;
        }
        return count;
      };
      const dark=([r,g,b])=>Math.max(r,g,b)<110;
      const yellow=([r,g,b])=>r>210&&g>=145&&b<135;
      const blue=([r,g,b])=>b>r+25&&b>g+15;
      if(mood==='pair'||key==='grok_ready'){
        // Centre of the shared controller trim, back and tips of both grips.
        const [[mx,my],...body]=key==='grok_ready'?[[583,777],[582,807],[483,907],[696,899]]:{
          grok:[[536,752],[526,815],[412,890],[663,897]],
          doubao:[[536,825],[517,882],[419,993],[677,940]],
          gemini:[[571,729],[553,782],[451,859],[686,894]],
          deepseek:[[567,779],[570,835],[463,922],[683,897]]
        }[actor];
        const mint=([r,g,b])=>g>170&&g>r+35&&b>r+22&&g>b+4;
        assert(near(mx,my,11,mint)>62,label+' shared mint line');
        for(const [u,v] of body)assert(near(u,v,8,dark)>205,label+' graphite back and handles');
      }
      if(key==='doubao_cards'||key==='claude_four'){
        const backs=key==='doubao_cards'?[[299,749],[342,745],[377,709],[447,733]]:[[219,529]];
        const red=([r,g,b])=>r>120&&r>g+55&&r>b+65;
        for(const [u,v] of backs)assert(near(u,v,12,red)>300,label+' red card back');
      }
      if(key==='doubao_measure'){
        for(const [u,v] of [[333,909],[509,692],[702,682],[721,678]]){
          assert(near(u,v,5,([r,g,b])=>r>150&&r>g+90&&r>b+90)>24,label+' red wool on little finger');
        }
      }
      if(key==='deepseek_playback'){
        assert(near(409,889,10,dark)>320&&near(372,940,5,dark)>20,label+' dark phone and speaker');
      }
      if(key==='chatgpt_level'){
        for(const u of [279,438])assert(near(u,588,10,yellow)>325,label+' level');
        assert(near(359,582,8,([r,g,b])=>g>r+25&&g>b+45)>46,label+' bubble tube');
      }
      if(key==='chatgpt_casual_hide'){
        assert(at(460,803)[0]>225&&at(558,793)[2]>168,label+' tab and supporting fingers');
        assert(near(576,814,14,([r,g,b])=>r>210&&g>165&&b<130&&g-b>65)===0,label+' bookmark must stay covered');
      }
      if(key==='chatgpt_casual_duck'){
        // Beak above the eyes. Both horns below. The same cream tab stays on the left.
        assert(at(482,908)[0]>225&&near(577,916,16,yellow)>550,label+' duck head on the right');
        assert(near(577,911,8,([r,g,b])=>r>185&&g<180&&b<105)>64,label+' beak');
        for(const u of [566,589])assert(near(u,924,4,dark)>7,label+' duck eyes');
        for(const u of [556,600])assert(near(u,945,5,([r,g,b])=>Math.min(r,g,b)>185)>65,label+' horns');
      }
      if(actor==='gemini'){
        const stripes={
          snicker:[[338,840],[606,1011]],
          listen:[[243,680],[764,923]],
          spoon:[[757,926]],
          pair:[[326,986],[749,1034]],
          grimace:[[238,715],[755,795]]
        }[mood];
        for(const [u,v] of stripes){
          // The raised listening cuff transitions from lime to blue-green in shadow.
          const lime=mood==='listen'&&u===243||mood==='grimace';
          assert(near(u,v,19,([r,g,b])=>g>115&&g>b+25&&g>r+(lime?-24:12))>40,label+' rainbow stripes');
        }
      }
      if(actor==='deepseek'&&wardrobe[key]?.includes('deepseek_casual_v1')){
        const [u,v]={manual:[432,1018],watch:[502,1186],lunchbox:[422,947]}[mood];
        assert(near(u,v,10,([r,g,b])=>Math.min(r,g,b)>170)>160,label+' embroidered whale');
      }
      if(key==='deepseek_warmcup'){
        assert(near(423,714,8,blue)>90&&near(426,683,6,yellow)>100,label+' tea and small whale');
      }
      if(key==='grok_earbud'){
        assert(near(385,563,10,dark)>200&&near(691,448,8,dark)>110,label+' two earbud shells');
      }
      if(key==='qwen_creased'){
        for(const v of [694,732,776])assert(near(494,v,8,blue)>8,label+' three map paths');
      }
      if(key==='doubao_sticks'){
        assert(yellow(at(84,466))&&at(115,451)[0]>230&&at(105,469)[3]<20,label+' separate chopsticks');
        assert(at(610,846)[0]-at(610,846)[2]>48,label+' empty fingers');
      }
      if(key==='claude_here'||key==='doubao_board'){
        // Full texture coordinates, clockwise from the top left. The writing
        // rectangle must stay blank, completely opaque and clear of fingers.
        const [paper,l,t,r,b]=key==='claude_here'
          ?[[[424,987],[927,987],[927,1241],[424,1241]],472,1006,879,1222]
          :[[[423,963],[942,944],[944,1226],[431,1245]],487,980,885,1206];
        assert.deepEqual(e.paper,paper,label+' writing surface');
        for(let v=t;v<=b;v++)for(let u=l;u<=r;u++){
          const p=pixel(u,v);
          assert(rgba[p]>243&&rgba[p+1]>226&&rgba[p+2]>197&&rgba[p+3]===255,label+' blank centre');
        }
      }
      if(key==='doubao_seaweed'){
        for(const u of [455,612])assert(near(u,806,9,yellow)>324,label+' golden bowl');
        for(const v of [735,800,872])assert(near(561,v,9,dark)>65,label+' hanging seaweed');
      }
      if(key==='grok_fangs'||key==='grok_maskpeek'){
        const worn=key==='grok_fangs';
        const red=([r,g,b])=>r>145&&r>g+75&&r>b+75;
        const teeth=worn
          ?[[446,684],[484,680],[517,679],[551,676],[585,670],[621,668],[487,747],[534,748],[586,738]]
          :[[701,595],[728,599],[749,602],[775,606],[797,611],[828,617],[713,653],[746,662],[785,663]];
        for(const [u,v] of teeth){
          assert(near(u,v,3,([r,g,b])=>r>205&&g>170&&b>155)>12,label+' paper teeth');
        }
        const [u,v]=worn?[513,728]:[773,640];
        assert(near(u,v,8,red)>206,label+' red marker grin');
        if(worn){
          for(const [u,v] of [[462,594],[602,578]])assert(near(u,v,14,red)>86,label+' red iris');
        }else{
          assert(at(857,540)[3]<10&&at(718,511)[3]>230,label+' open eyehole and hair');
        }
      }
      if(key==='deepseek_bowl'){
        assert(near(477,680,17,([r,g,b])=>Math.min(r,g,b)>210)>1110,label+' empty interior');
        assert(near(485,770,10,blue)>150,label+' blue whale on the bowl');
      }
      if(key==='deepseek_whale'){
        for(const [u,v] of [[225,559],[337,553],[235,606]])assert(near(u,v,7,blue)>92,label+' whale drawing');
      }
      if(key==='qwen_walk'){
        for(const [u,v] of [[298,846],[375,827],[410,918]]){
          assert(near(u,v,5,([r,g,b])=>r>202&&r>b+26)>42,label+' fingers and lifted sleeve');
        }
        assert(at(337,828)[2]>at(337,828)[0]+11,label+' gap between walking fingers');
      }
      if(key==='qwen_timer'||key==='qwen_timeup'){
        const back=key==='qwen_timer';
        const [u,v]=back?[579,897]:[512,801];
        assert(near(u,v,7,blue)>64,label+' navy stopwatch cord');
        if(back){
          assert(near(527,712,7,([r,g,b])=>r<180&&g>98&&Math.abs(r-b)<30)>180,label+' satin back');
        }else{
          assert(near(317,514,9,([r,g,b])=>Math.min(r,g,b)>201)>312,label+' white face');
          assert(near(353,499,6,dark)>7,label+' stopwatch hand');
        }
      }
      if(key==='grok_sheet'){
        const red=([r,g,b])=>r>144&&r>g+79&&r>b+66;
        for(const [u,v] of [[478,570],[605,542],[542,679]])assert(near(u,v,14,red)>99,label+' eyes and paper grin');
        assert(near(810,1115,11,([r,g,b])=>Math.min(r,g,b)>160)>280,label+' pale sheet');
      }
      if(key==='doubao_sheet'){
        // Seven manually verified heads. Check their distinguishing colours
        // independently of whether the silhouette survives palette conversion.
        const heads=[
          [367,745,([r,g,b])=>r>219&&g>170&&b<158],
          [506,749,([r,g,b])=>r>211&&g<185&&b<135],
          [652,746,([r,g,b])=>b>g+18&&r>g+12&&r>146],
          [295,875,([r,g,b])=>r>g+30&&g>b+10&&r<219],
          [428,864,([r,g,b])=>Math.min(r,g,b)>192&&Math.abs(r-b)<21],
          [563,865,([r,g,b])=>b>g+18&&r>g+7&&r<156],
          [691,890,blue]
        ];
        for(const [u,v,shade] of heads)assert(near(u,v,10,shade)>80,label+' head at '+u+','+v);
      }
      if(key==='deepseek_spoons'){
        for(const [u,v] of [[417,591],[537,589]])assert(near(u,v,9,([r,g,b])=>Math.min(r,g,b)>202)>224,label+' porcelain spoons');
        assert(near(451,334,15,([r,g,b])=>r>233&&g>206&&r>b+32)>175,label+' forehead lamp');
        assert(near(476,571,8,([r,g,b])=>r>185&&r>g+63)>121,label+' open mouth');
      }
      if(key==='gemini_grimace'){
        for(const [u,v] of [[626,307],[658,352]])assert(near(u,v,7,blue)>73,label+' two star clips');
        assert(near(565,520,3,([r,g,b])=>Math.min(r,g,b)>196)>12,label+' single tooth on blue side');
        for(const [u,v] of [[411,514],[619,488]])assert(near(u,v,6,([r,g,b])=>r>192&&r>b+28)>65,label+' fingers on cheeks');
      }
      if(key==='deepseek_dry'){
        assert(near(117,779,13,([r,g,b])=>r>226&&r>b+32)>413,label+' receiving palm');
        assert(near(536,832,15,([r,g,b])=>Math.min(r,g,b)>194)>727,label+' cotton cloth');
        assert(near(567,942,16,blue)>32,label+' blue hem');
      }
      if(key==='qwen_bundle'){
        for(const [u,v] of [[463,898],[697,813]])assert(near(u,v,11,([r,g,b])=>r>216&&g>171&&r>b+17)>82,label+' dry noodles');
        assert(near(608,847,8,([r,g,b])=>Math.min(r,g,b)>213)>162,label+' paper band');
      }
      if(key==='qwen_twotea'){
        // Both clear caps transmit the background. Neither straw nor lotus
        // sleeve should go transparent along with them.
        for(const [u,v] of [[283,418],[713,615],[759,622]]){
          const [r,g,b,a]=at(u,v);
          assert(a>48&&a<156&&Math.max(r,g,b)-Math.min(r,g,b)<44,label+' transparent tea lid');
        }
        const violet=([r,g,b])=>b>r+8&&g<109&&b>g+26;
        for(const [u,v] of [[249,388],[734,591]]){
          assert(at(u,v)[3]>235&&near(u,v,7,violet)>94,label+' dark violet straw');
        }
        for(const [u,v] of [[273,552],[724,766]]){
          assert(at(u,v)[3]>235&&near(u,v,7,blue)>126,label+' blue lotus sleeve');
        }
        for(const [u,v] of [[274,473],[718,690]]){
          assert(near(u,v,8,([r,g,b])=>r>b+68&&r>g+33)>173,label+' amber tea');
        }
      }
      if(key==='qwen_rinse'){
        for(const [u,v] of [[275,903],[829,874]])assert(near(u,v,20,blue)>132,label+' two rolled cuffs');
        assert(near(565,827,18,([r,g,b])=>Math.min(r,g,b)>235)>64,label+' bubbles');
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
console.log(art.size+' poses and '+sheets+' black / white / stage sheets verified');
