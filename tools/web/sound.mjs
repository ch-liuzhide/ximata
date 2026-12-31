// Offline mastering. Read the unchanged WAV originals. Reduce loudness only
// on export, with separate targets for score, ambience and foreground foley.
import {execFileSync} from 'node:child_process'
import {existsSync,mkdirSync,readFileSync,statSync} from 'node:fs'
import {resolve} from 'node:path'
import {root} from './content.mjs'
import assert from 'node:assert/strict'

const sr=44100,channels=2
const base=resolve(root,'.raw_assets/web-sound')
const sources=JSON.parse(readFileSync(resolve(base,'sources.json'),'utf8'))
const rawArgs=['-f','f32le','-ar',String(sr),'-ac','2']
const run=(args,input)=>execFileSync('ffmpeg',['-nostdin','-hide_banner','-loglevel','error',...args],
  {input,maxBuffer:128*1024*1024})
const frames=t=>Math.round(t*sr)*channels
const seconds=data=>data.length/sr/channels
const db=n=>20*Math.log10(Math.max(1e-8,n))
function decode(file){
  const buf=run(['-i',file,...rawArgs,'pipe:1'])
  return new Float32Array(buf.buffer,buf.byteOffset,buf.byteLength/4)
}
function max(data){
  let peak=0
  for(const v of data)peak=Math.max(peak,Math.abs(v))
  return peak
}
function energy(data){
  let sum=0
  for(const n of data)sum+=n*n
  return Math.sqrt(sum/data.length)
}
function trim(d,edge){
  const gate=Math.max(2e-6,max(d)*.007),window=frames(.006)
  let lo=0,hi=d.length
  while(lo<hi&&max(d.subarray(lo,lo+window))<gate)lo+=window
  while(hi>lo&&max(d.subarray(hi-window,hi))<gate)hi-=window
  assert(hi>lo,'Empty take')
  return d.subarray(Math.max(0,lo-frames(edge)),Math.min(d.length,hi+frames(edge*5)))
}
function taper(d,a=.0015,b=.013){
  for(let i=0;i<frames(a);i++)d[i]*=i/frames(a)
  for(let i=0;i<frames(b);i++)d[d.length-1-i]*=i/frames(b)
  return d
}

// Match the attack patterns rather than splicing across unrelated downbeats.
// Start at the end of the overlap. The last sample is now the sample preceding
// the loop-in point on the same take, including the original stereo phase.
function loop(source,ambient) {
  const d=trim(source,.028)
  const overlap=ambient?2.5:1.74
  const block=frames(.01),span=frames(overlap)
  const envelope=[]
  for(let i=0;i+block<=d.length;i+=block)envelope.push(db(energy(d.subarray(i,i+block))))
  const seg=Math.floor(span/block)
  const strength=(i)=>Math.max(0,envelope[i]-envelope[i-1])
  let best=-Infinity,start=0,end=d.length-span
  for(let i=1;i<(ambient?16:129);i+=2){
    for(let j=envelope.length-seg-1;j>=envelope.length-seg-(ambient?32:250);j--){
      let e=0,top=0,bot=0
      for(let b=0;b<seg;b++){
        top+=strength(i+b)*strength(j+b)
        bot+=strength(i+b)**2+strength(j+b)**2
        e+=Math.abs(envelope[i+b]-envelope[j+b])
      }
      const fit=top/(.05+bot)*26-e/seg-(i+envelope.length-j-seg)*.008
      if(fit>best){best=fit;start=i*block;end=j*block}
    }
  }
  const mix=d.slice(start+span,end+span)
  for(let i=0;i<span;i+=channels){
    const theta=i/(span-channels)*Math.PI/2
    for(let j=0;j<channels;j++)mix[mix.length-span+i+j]=Math.cos(theta)*d[end+i+j]+Math.sin(theta)*d[start+i+j]
  }
  return mix
}
function measure(d) {
  // ebur128 writes its summary to stderr, not stdout.
  const r=execFileSync('ffmpeg',['-hide_banner','-nostdin','-loglevel','error',...rawArgs,'-i','pipe:0',
    '-af','ebur128=metadata=1,ametadata=print:key=lavfi.r128.I:file=-','-f','null','-'],
    {input:Buffer.from(d.buffer,d.byteOffset,d.byteLength),maxBuffer:1024*1024})
  return Number(r.toString().trim().split('=').at(-1))
}
const output=new Map()
function master(key,data){
  const ambient=key.startsWith('amb_'),music=key.startsWith('bgm_')
  const dry=seconds(data)<.45
  const lu=dry?NaN:measure(data)
  const rms=db(energy(data)),pk=db(max(data))
  assert(rms>-95&&pk>-80,'No signal '+key)
  const baseLU=Number.isFinite(lu)&&lu>-70&&lu<0?lu:rms+2
  const target=music?-19:ambient?-24:key.startsWith('sfx_ui_')?-25:-20.5
  const change=Math.min(target-baseLU,(ambient?-5.7:-3.2)-pk)
  const dest=resolve(root,'assets/audio',key.split('_')[0])
  mkdirSync(dest,{recursive:true})
  const destFile=resolve(dest,key+'.mp3')
  run(['-y',...rawArgs,'-i','pipe:0','-af','volume='+change.toFixed(3)+'dB','-map_metadata','-1',
    '-codec:a','libmp3lame','-ar','44100','-ac','2','-b:a',music?'160k':ambient?'128k':'112k',
    '-write_xing','1',destFile],Buffer.from(data.buffer,data.byteOffset,data.byteLength))
  const replay=decode(destFile)
  assert(Math.abs(seconds(data)-seconds(replay))<.03, key+' timing')
  const peak=db(max(replay))
  assert(peak<-.25,key+' peak '+peak)
  console.log(key,seconds(replay).toFixed(3),peak.toFixed(2),db(energy(replay)).toFixed(1),(baseLU+change).toFixed(1))
}
const selected=new Set(process.argv.slice(2))
const want=key=>!selected.size||selected.has(key)
// End ranges chosen by listening through each master. There is a register
// change in the comedy cue and three breaks around the one-minute mark.
const outPoints={
  bgm_shura_seven_voices:44,bgm_dario_cold_hold:53.3,bgm_founders_crossroad:59.91,
  bgm_private_moment:56.47,bgm_office_workday_irony:79.9,bgm_p2_breakout_anthem:59.8,
  amb_greenbuild_cafe:24.8,bgm_gemini_light:72,
  sfx_ink:2.68,sfx_pour:2.34,sfx_footsteps:1.68,sfx_wool:.97,sfx_pen:.56
}
const inPoints={sfx_receipt_roll:.535,sfx_metro_arrive:.372,sfx_ink:.76,sfx_pour:.62,sfx_congrats:.43}
const remix=new Set(['sfx_shutter','sfx_pot_bubble','sfx_ripple','sfx_clock_step','sfx_tail_impact','sfx_fan_surge','sfx_pencil_roll','sfx_glass_set'])
remix.add('sfx_bass_split')
const ingredients=new Set([...remix,'sfx_umbrella','sfx_shutter_click','sfx_key_click','amb_greenbuild_cafe','sfx_footsteps','sfx_congrats','sfx_pen','sfx_cardboard','sfx_bass_slap','sfx_teacup'])
for(const take of ['sfx_bass_sweep','sfx_bass_body','sfx_stall_fold','sfx_stool_clank'])ingredients.add(take)
ingredients.add('sfx_chair_slide')
for(const take of ['sfx_door','sfx_ring_tap','sfx_zip_close','sfx_game_pad'])ingredients.add(take)
for(const take of ['sfx_wool','sfx_tissue','sfx_paper_turn','sfx_eraser_rub','sfx_phone_buzz'])ingredients.add(take)
for(const [key,source] of Object.entries(sources)){
  if(!want(key)&&!ingredients.has(key))continue
  const path=resolve(base,source.name)
  assert(existsSync(path)&&statSync(path).size===source.size,key+' master')
  const pcm=decode(path)
  assert(Math.abs(seconds(pcm)-source.seconds)<.3,key+' duration '+seconds(pcm))
  const head=inPoints[key]||0
  const cut=pcm.subarray(frames(head),outPoints[key]?frames(outPoints[key]):pcm.length)
  const sound=key.startsWith('sfx_')?taper(trim(cut,.023)):loop(cut,key.startsWith('amb_'))
  if(ingredients.has(key))output.set(key,sound)
  if(want(key)&&!remix.has(key))master(key,sound)
}

// Short interface transients and explicit story timings. These are isolated
// synthetic switches, not music. Seven identical acknowledgements on one bus.
const silence=duration=>new Float32Array(frames(duration))
const tau=2*Math.PI
function overlay(buffer,at,fn,duration,pan=0,volume=1) {
  const first=frames(at),n=Math.min(frames(duration),buffer.length-first)
  for(let i=0;i<n;i+=2){
    const time=i/sr/2
    const value=fn(time)*volume*Math.min(1,time*650,(n-i-2)/(sr*.013))
    buffer[first+i]+=value*Math.sqrt(1-pan)
    buffer[first+i+1]+=value*Math.sqrt(1+pan)
  }
}
function tone(data,start,f,len,decay,pan=0,level=1){
  overlay(data,start,t=>Math.exp(-decay*t)*(Math.sin(tau*t*f)+.27*Math.sin(tau*t*f*2.015)),len,pan,level)
}
function event(id,seconds,fn){
  const key='sfx_'+id
  if(!want(key))return
  const data=silence(seconds);fn(data);master(key,taper(data))
}
// The voice on the recording should keep the same room sound until its
// last word. Equal-power overlaps keep the rain continuous under the line.
event('letter_rain',10.38,d=>{
  const take=output.get('sfx_umbrella')
  const overlap=frames(.95)
  const step=take.length-overlap
  assert(step>0)
  for(let a=0;a<d.length;a+=step){
    const count=Math.min(take.length,d.length-a)
    for(let i=0;i<count;i++){
      const k=Math.min(1,(take.length-i)/overlap,a?i/overlap:1)
      d[a+i]+=take[i]*Math.sin(k*Math.PI/2)
    }
  }
  taper(d,.04,.47)
})
event('seven_starts',1.16,d=>{
  for(const [i,t] of [0,.111,.222,.333,.444,.555,.845].entries()){
    tone(d,t,1176,.255,19,(i-3)*.1,i===6?1.1:.79)
    tone(d,t,1774,.145,25,(i-3)*.1,.17)
  }
})
function place(d,source,at,level=1,from=0) {
  const take=output.get(source),gain=level/max(take)
  const n=Math.min(d.length-frames(at),take.length-frames(from))
  for(let i=0;i<n;i++)d[frames(at)+i]+=gain*take[frames(from)+i]
}
// The recording remembers a different flourish on each route. Preserve a
// short cut between slides and the quiet/loud pair of body knocks.
event('bass_split',2.08,d=>{
  const first=d.subarray(0,frames(.72))
  place(first,'sfx_bass_split',0,.92)
  taper(first,.002,.12)
  place(d,'sfx_bass_sweep',.81,.83)
  taper(d,.002,.18)
})
event('bass_knocks',2.24,d=>{
  place(d,'sfx_bass_sweep',0,.82)
  const taps=d.subarray(frames(1.31))
  place(taps,'sfx_bass_body',0,.93)
  for(let i=0;i<frames(.29);i++)taps[i]*=.53
})
event('bass_announcement',3.05,d=>{
  place(d,'sfx_bass_split',0,.77)
  place(d,'sfx_bass_slap',2.45,.69)
})
event('stall_pack',1.56,d=>{
  place(d,'sfx_stall_fold',0,.67)
  place(d,'sfx_stool_clank',1.18,.76)
})
// Four soft timekeeping taps between the power switch and bar five. Leave
// the original finger attacks intact even at the lower monitoring level.
event('count_in',1.98,d=>{
  for(const [i,gain] of [.7,.47,.51,.56].entries()){
    const tap=d.subarray(frames(.5*i),frames(.5*i+.23))
    place(tap,'sfx_bass_body',0,gain)
    taper(tap,.002,.09)
  }
})
event('two_chairs',2.02,d=>{
  // Two rattan chairs. The second person goes a little faster and stops
  // nearer the camera. Leave the click on its own channel on the tenth beat.
  const slide=output.get('sfx_chair_slide'),peak=max(slide)
  for(const [at,rate,l,r] of [[0,1.17,.72,.39],[1,1.31,.54,.91]]){
    const q=d.subarray(frames(at),frames(at+.97))
    for(let i=0;i<q.length;i+=2){
      const src=Math.round(i*.5*rate)*2
      if(src+1>=slide.length)break
      q[i]+=slide[src]*l/peak
      q[i+1]+=slide[src+1]*r/peak
    }
    taper(q,.004,.09)
  }
})
event('phone_pair',1.76,d=>{
  place(d,'sfx_phone_buzz',.005,.7)
  place(d,'sfx_phone_buzz',.643,.58)
})
// The jacket zipper moves in the short rest between 肚子 and 不许.
// A long bag zip would conceal the initial consonant.
event('zip_quick',.343,d=>{
  const src=output.get('sfx_zip_close')
  for(let i=0;i<d.length;i+=2){
    const j=Math.round(i*.75)*2
    d[i]=src[j];d[i+1]=src[j+1]
  }
  taper(d,.003,.038)
})
// The ring taps from seven to two, stops for the last second and
// starts up again as the lights change. Preserve the attack on each hit.
event('ring_count',7.78,d=>{
  const src=output.get('sfx_ring_tap')
  for(const [at,speed,depth] of [[.07,1,.95],[1.056,1.04,.74],[2.081,.97,.89],
      [3.05,1.025,.59],[4.06,.99,.79],[5.06,1.07,.6],[7.21,1.015,.73]]){
    const off=frames(at)
    for(let i=0;i<frames(.38);i+=2){
      const j=Math.round(i*.5*speed)*2
      const gain=depth*Math.max(0,1-i/frames(.38))**1.4
      d[off+i]+=src[j]*gain
      d[off+i+1]+=src[j+1]*gain
    }
  }
})
// One repaired shoulder button, not a full run of a game.
event('pad_spring',.22,d=>{
  place(d,'sfx_game_pad',0,1,1.002)
  taper(d,.003,.042)
})
// After the last line keep only the muffled latch. Do not play the
// two knocks that precede an arrival on the original recording.
event('door_soft',.56,d=>{
  place(d,'sfx_door',0,.9,.93)
  for(const c of [0,1]){
    let lo=0
    for(let i=c;i<d.length;i+=2)d[i]=lo+=.21*(d[i]-lo)
  }
  taper(d,.018,.12)
})
// Two cases on the same counter. Preserve the contact transient on both
// taps while shifting the lighter second case up and a little to the right.
event('glass_set',1.09,d=>{
  const src=output.get('sfx_glass_set'),peak=max(src)
  for(const [at,rate,left,right] of [[.014,.955,.86,.63],[.43,1.073,.55,.73]]){
    const start=frames(at)
    for(let i=0;start+i+1<d.length;i+=2){
      const k=i*rate/2,j=Math.floor(k)*2,w=k-Math.floor(k)
      if(j+3>=src.length)break
      d[start+i]+=left*((1-w)*src[j]+w*src[j+2])/peak
      d[start+i+1]+=right*((1-w)*src[j+1]+w*src[j+3])/peak
    }
  }
})
// Close Foley. Retain a different portion of the original texture at every
// change of direction. Shape the pressure and the stereo position per pass.
function rub(d,id,at,from,duration,rate,level,pan=0){
  const src=output.get('sfx_'+id)
  const first=frames(at),n=frames(duration),off=frames(from)
  assert(first+n<=d.length&&off+n*rate+4<src.length,id+' stroke range')
  let peak=1e-6
  for(let i=off;i<off+n*rate;i++)peak=Math.max(peak,Math.abs(src[i]))
  const low=[0,0]
  for(let i=0;i<n;i+=2){
    const u=i/n,v=i*rate/2,p=Math.floor(v),r=v-p
    const l=off+p*2
    const pressure=Math.sin(Math.PI*u)**.84
    const a=pressure*level/peak,position=pan*(2*u-1)
    for(let ch=0;ch<2;ch++){
      const s=src[l+ch]*(1-r)+src[l+ch+2]*r
      low[ch]+=(s-low[ch])*.025
      d[first+i+ch]+=a*Math.sqrt(1+(ch?position:-position))*(s-low[ch])
    }
  }
}
event('screen_wipe',2,d=>{
  // Fold the lens cloth, two circles and one last, much shorter check.
  rub(d,'wool',.008,.02,.215,1.06,.32)
  for(const [t,n,a,rate,g,pan] of [[.14,.366,.052,.87,.86,-.24],[.476,.317,.51,1.27,.74,.22],
    [.805,.336,.098,.92,1,-.27],[1.145,.31,.5,1.23,.84,.2],[1.581,.29,.208,.83,.59,-.14]]){
    rub(d,'wool',t,a,n,rate,g,pan)
    rub(d,'tissue',t+.01,.19,n,1.23*rate,.13*g,pan)
  }
  rub(d,'eraser_rub',1.617,.072,.145,1.38,.15)
})
event('notebook_rustle',.84,d=>{
  rub(d,'wool',.004,.04,.47,1.05,.27)
  rub(d,'paper_turn',.02,.027,.335,.94,.63)
  rub(d,'paper_turn',.31,.076,.288,1.03,.51)
  rub(d,'tissue',.45,.07,.37,1.08,.39)
})
event('scroll_wheel',1.365,d=>{
  // Detents of two fast rolls, one shorter roll, then a single precise click.
  for(const [start,count,level] of [[.006,8,.74],[.433,6,1],[.82,4,.78],[1.21,1,.63]]){
    let at=start
    for(let i=0;i<count;i++){
      const len=.024+i*.0013,vol=level*(.8+.2*Math.sin(1+i*1.82))
      rub(d,'key_click',at,.009+i*.0008,len,1.33-i*.055,vol)
      rub(d,'key_click',at+.011,.005,len,1.71-i*.039,vol*.24)
      at+=.026+.0048*i
    }
  }
})
function timer(d){
  for(const at of [.02,.56,1.10])tone(d,at,1290,.136,21,.02,.22)
}
event('shutter',2.58,d=>{timer(d);place(d,'sfx_shutter',1.89)})
event('shutter_burst',2.72,d=>{
  timer(d)
  for(const at of [1.87,2.116,2.362])place(d,'sfx_shutter_click',at)
})
event('shutter_two',.86,d=>{for(const t of [.04,.46])place(d,'sfx_shutter_click',t)})
event('shutter_five',1.31,d=>{for(let i=0;i<5;i++)place(d,'sfx_shutter_click',.04+.211*i)})
event('ripple',.45,d=>{
  place(d,'sfx_ripple',.01,.45)
  overlay(d,.034,t=>Math.exp(-t*31)*Math.sin(tau*(430*t+3394*t*t)),.18,-.09,.49)
  overlay(d,.046,t=>Math.exp(-t*43)*Math.sin(tau*(1204*t+4705*t*t)),.12,.1,.13)
})
event('pot_bubble',3.12,d=>{
  place(d,'amb_greenbuild_cafe',0,3.5,.42)
  place(d,'sfx_pot_bubble',.38,.14)
  let seed=1704
  const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
  for(let j=0;j<318;j++){
    const at=rand()*3.12,frequency=183+1040*rand()**2
    const decay=39+rand()*32
    overlay(d,at,t=>Math.sin(tau*frequency*(t+1.9*t))*Math.exp(-decay*1.9*t),
      .068,rand()-.5,(.03+rand()*.052)*(.55+at*.2))
  }
  taper(d,.08,.23)
})
// Baseline soft motor and a smooth, accelerating fan. The control point
// falls before the first cut to the cooling fins.
event('fan_surge',3.38,d=>{
  place(d,'sfx_fan_surge',0,.88)
  for(let i=0;i<d.length;i++)d[i]*=.12+.92*(1-Math.exp(-i/frames(.71)))
  overlay(d,0,t=>{
    const angle=tau*(64*t+52*(t+.7*(Math.exp(-t/.7)-1)))
    return Math.sin(angle)*.11+Math.sin(angle*1.045)*.052+Math.sin(angle*7.03)*.013
  },3.36)
  taper(d,.078,.6)
})
// The pencil on this line is handed over, with two brief points of contact.
event('pencil_roll',.57,d=>{place(d,'sfx_pencil_roll',0,.6);taper(d,.005,.12)})
// Time the paired actions to the exact counts on the page. The contact
// sample is reused independently of the clock, sentence or animation rate.
for(const [name,times] of [['twice',[0,.28]],['four',[0,.19,.46,.64]],['three',[0,.36,.72]]]){
  event('tail_'+name,times.at(-1)+.32,d=>{
    for(const [i,t] of times.entries()){
      place(d,'sfx_tail_impact',t,i%2?.66:.84)
      place(d,'sfx_cardboard',t+.015,i%2?.28:.36)
    }
  })
}
// The video reply has the same three handclaps as the live call. Only
// the live call gets three answering beats from the tail in the room.
function applause(){
  const hands=silence(1.04)
  place(hands,'sfx_congrats',0,.91)
  return taper(hands,.003,.07)
}
event('video_claps',1.04,d=>d.set(applause()))
event('three_claps',2.24,d=>{
  d.set(applause())
  for(const [i,t] of [1.08,1.44,1.8].entries()){
    place(d,'sfx_tail_impact',t,i===1?.35:.44)
    place(d,'sfx_cardboard',t+.015,i===1?.12:.16)
  }
})
event('two_pairs',2.05,d=>{
  place(d,'sfx_footsteps',0,.78);place(d,'sfx_footsteps',.22,.56)
  taper(d,.05,.38)
})
event('two_clicks',.84,d=>{place(d,'sfx_pen',0);place(d,'sfx_pen',.39,.86)})
// The two cup taps heard at home return on the call. Only the live stage
// answers, at the same spacing, with two muted string attacks.
for(const reply of [false,true])event(reply?'cup_answer':'cup_pair',reply?2.3:1.14,d=>{
  for(const [at,level] of [[.055,.47],[.54,.81]]){
    // Use the last single rim hit, after the spoon's first two rattles.
    place(d,'sfx_teacup',at,level*1.5,.316)
    if(reply)place(d,'sfx_bass_slap',at+1.18,level)
  }
})
for(const n of [5,10])event('tick_'+n,n,d=>{
  for(let i=0;i<n;i++)place(d,'sfx_clock_step',i+.044,i%2?.73:.9)
})
event('body_taps',2.29,d=>{
  for(const [t,low] of [[0,true],[.55,false],[1.11,true],[1.35,true],[1.7,false]]){
    if(low)place(d,'sfx_cardboard',t,.7)
    else place(d,'sfx_pen',t,.46)
  }
})
event('double_key',1.04,d=>{
  const click=output.get('sfx_key_click')
  for(const at of [0,.508]){
    for(let i=0;i<Math.min(click.length,d.length-frames(at));i++)d[i+frames(at)]+=click[i]
  }
})
event('peak_hum',2.35,d=>{
  overlay(d,0,t=>Math.sin(Math.PI*t/2.35)**2*(Math.sin(tau*t*(79+3*t))+.36*Math.sin(tau*t*158)
    +.074*Math.sin(tau*t*(1525-56*t))),2.35)
})
event('call_dial',1.4,d=>{for(const a of [0,.73])tone(d,a,432,.31,.5)})
event('phone_dial',1.13,d=>{for(const a of [0,.62])tone(d,a,466,.27,1.6)})
event('phone_ring',1.48,d=>{for(const a of [0,.29,.58])tone(d,a,1050,.8,7.2)})
event('ring',1.75,d=>{for(const a of [0,.147,.99,1.137])tone(d,a,962,.578,8.6)})
event('chime',.68,d=>{tone(d,0,1362,.66,8);tone(d,0,2094,.34,18,0,.18)})
event('light_chime',.55,d=>{tone(d,0,1950,.52,10);tone(d,.012,1937,.37,13,0,.5)})
event('click',.17,d=>{tone(d,0,839,.15,62);tone(d,.01,257,.13,58)})
event('ui_focus',.097,d=>{tone(d,0,1320,.095,45)})
event('ui_press',.24,d=>{tone(d,0,789,.23,26);tone(d,.047,1570,.16,24,0,.25)})
event('ui_back',.165,d=>{overlay(d,0,t=>Math.exp(-t*30)*Math.sin(tau*(632*t-530*t*t)),.16)})
event('ui_locked',.21,d=>{for(const at of [0,.095])tone(d,at,243,.099,32)})
event('ui_save',.52,d=>{tone(d,0,1240,.52,11);tone(d,.045,2520,.27,19,.3,.16)})
