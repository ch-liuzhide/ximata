// Spoken lines with stage business, checked in Chrome using the real mixer,
// typewriter, interruption, replay and background control. No save writes.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {buildSync} from 'esbuild'
import {getContent,root} from '../web/content.mjs'
const {chromium}=createRequire(new URL('../room1704/package.json',import.meta.url))('playwright-core')
const {game}=getContent()
const nodes=new Map(game.chapters.flatMap(c=>c.nodes.map(n=>[n.id,n])))
const checks=[]
for(const [key,cue] of Object.entries(game.score.nodes)){
  if(!cue.holds)continue
  const node=nodes.get(key)
  assert(node&&game.voice[key]&&cue.replay,key)
  let i=-1,t=-1
  for(const [mark,at] of cue.holds){
    const next=node.text.indexOf(mark)
    assert(next>i&&at>t&&node.text.lastIndexOf(mark)===next,key+' '+mark)
    i=next;t=at
  }
  if(cue.lamp){
    const [a,b,c]=cue.lamp
    assert(a<b&&a>=-(cue.voiceDelay||0)&&/^#[0-9a-f]{6}$/i.test(c),key)
  }
  if(cue.sfx)assert(game.score.effects.includes(cue.sfx),key)
  if(cue.layer)assert(game.score.effects.includes(cue.layer),key)
  checks.push({key,cue,voice:game.voice[key],text:node.text})
}
assert(checks.length>=11)
const crossingKey='c07_d19b_cal_01'
const crossing={
  key:crossingKey,text:nodes.get(crossingKey).text,
  cue:{...game.score.backgrounds.bg_crossing_dusk,...game.score.nodes[crossingKey]},
  shot:game.shots.nodes[crossingKey]
}
assert.equal(crossing.cue.sfx,'sfx_ring_count')
assert.equal(crossing.cue.music,'')
assert(crossing.cue.ambience&&crossing.cue.ambGain>0&&crossing.cue.ambGain<1)
for(const key of ['c07_d19b_02','c07_d19b_03','c07_d19b_04','c07_d19b_cal_02']){
  assert.equal(game.score.nodes[key].ambGain,crossing.cue.ambGain,key)
  assert.equal(game.score.nodes[key].music,'',key)
}
const entry=buildSync({stdin:{contents:
  "import {WebMixer} from './src/platform/audio.ts';import {WebGame} from './src/platform/web-game.ts';"+
  "Object.assign(window,{WebMixer,WebGame})",loader:'ts',resolveDir:root},
  bundle:true,write:false,platform:'browser',loader:{'.webp':'dataurl'}}).outputFiles[0].text
const browser=await chromium.launch({channel:'chrome',headless:true})
async function run(local){
  const page=await browser.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  if(local){
    await page.goto(pathToFileURL(join(root,'scripts/manifest.json')).href)
    await page.evaluate(href=>{
      const base=document.createElement('base')
      base.href=href;document.head.append(base)
    },pathToFileURL(root).href)
    await page.context().setOffline(true)
  }else{
    await page.route('**/*',route=>{
      const url=new URL(route.request().url())
      if(url.origin!=='https://mixer.invalid')return route.abort()
      if(url.pathname==='/')return route.fulfill({contentType:'text/html',body:'<!doctype html><body>'})
      if(!/^\/assets\/audio\/(?:amb|sfx|voice)\/\w+\.mp3$/.test(url.pathname))return route.abort()
      return route.fulfill({path:join(root,url.pathname),contentType:'audio/mpeg'})
    })
    await page.goto('https://mixer.invalid/')
  }
  await page.addScriptTag({content:entry})
  const result=await page.evaluate(async({checks,local,crossing})=>{
    const ok=(a,key)=>{if(!a)throw Error(key)}
    const sleep=ms=>new Promise(r=>setTimeout(r,ms))
    const wait=async(fn,description)=>{
      for(let i=0;i<750;i++){if(fn())return;await sleep(10)}
      throw Error('timeout '+description)
    }
    const prefs={effects:57,voice:68,music:0,ambience:0,speed:66,autoDelay:20}
    const bus=new window.WebMixer(prefs)
    bus.unlock()
    ok(!!bus.context!==local,'backend')
    const game=Object.create(window.WebGame.prototype)
    Object.assign(game,{audio:bus,bridge:{},desk:{},game:{voice:{},score:{nodes:{}}}})
    function attach({key,text,cue,voice,shot={}}){
      game.game.voice[key]=voice
      game.game.score.nodes[key]=cue
      game.v={saves:{prefs,remember(){}},mode:'story',frame:{lineId:key,text,sound:cue,shot},
        visible:0,elapsed:0,time:0,story:{node:{id:key},options:[]}}
      game.letters=[...text].length
      game.seenAtStart=true
    }
    const wipe=checks.find(c=>c.cue.sfx==='sfx_screen_wipe')
    for(const item of checks){
      const {key,cue}=item
      attach(item)
      game.replay(key)
      const current=bus.current
      const effects=[...bus.players].filter(p=>p.bus==='effects')
      const tracks=[current,...effects]
      await wait(()=>tracks.every(p=>p.stopped||(local?p.media?.readyState>=2:!!p.source)),key)
      const start=p=>local?p.delay:p.onset-bus.context.currentTime
      const delays=[...(cue.sfx?[cue.fxDelay||0]:[]),...(cue.layer?[cue.layerDelay||0]:[])]
      ok(tracks.every(p=>!p.stopped)&&effects.length===delays.length,key+' missing')
      for(const [i,effect] of effects.entries()){
        const delta=start(current)-start(effect)
        ok(Math.abs(delta-((cue.voiceDelay||0)-delays[i]))<.006,key+' cue gap '+delta)
      }
      const length=local?current.media.duration:current.source.buffer.duration
      ok(cue.holds.at(-1)[1]<length,key+' final phrase')
      // One manual press must bypass a pending typed pause.
      game.step(.08)
      game.advance()
      ok(game.v.full&&game.v.visible===game.letters,key+' reveal')
      game.toggleSkip()
      ok(!bus.voicePlaying&&!bus.effectPlaying&&tracks.every(p=>p.stopped),key+' skip')
    }
    // Let one performance run on the actual audio clock. Suspend during
    // the cloth movement, resume, then ensure the next line never leaks in.
    attach(wipe)
    game.replay(wipe.key)
    await wait(()=>[...bus.players].some(p=>p.bus==='effects'&&p.started),'rub')
    const pump=async seconds=>{
      let last=performance.now()
      for(let start=last;last-start<seconds*1000;){
        await sleep(15)
        const now=performance.now()
        game.step(Math.min(.05,(now-last)/1000));last=now
      }
    }
    await pump(.43)
    const hold=wipe.text.indexOf('）')+1
    ok(!game.v.full&&game.v.visible===hold&&bus.voiceTime<0,'premature speech '+game.v.visible)
    bus.suspend(true)
    await sleep(70)
    const paused=bus.voiceTime
    for(let i=0;i<8;i++){bus.tick(.05);await sleep(15)}
    ok(Math.abs(bus.voiceTime-paused)<.04,'hidden countdown')
    bus.suspend(false)
    await pump(1.2)
    ok(bus.voiceTime<0&&game.v.visible===hold,'late hold')
    await pump(.74)
    ok(bus.voiceTime>0&&game.v.visible>hold,'failed to release '+bus.voiceTime)
    game.replay(wipe.key)
    ok(bus.voiceTime<0,'replay')
    const old=bus.current
    prefs.effects=0;bus.changed()
    game.replay(wipe.key)
    ok(old.stopped&&!bus.effectPlaying&&bus.voiceTime>=-.02,'no effects')
    prefs.muted=true;bus.changed()
    ok(!bus.voicePlaying&&!bus.effectPlaying&&bus.voiceTime===undefined,'mute')
    // Foreground taps at the crosswalk must not rewind the street. Check
    // the lead-in and the return to full level on the same live player.
    prefs.muted=false;prefs.ambience=48;prefs.effects=62;prefs.speed=40
    const street={ambience:crossing.cue.ambience}
    bus.bed(street)
    const road=()=>[...bus.players].find(p=>p.bus==='ambience')
    await wait(()=>road()?.started,'street')
    const original=road()
    for(let i=0;i<25;i++)bus.tick(.04)
    ok(original.level===1,'street start')
    attach(crossing)
    bus.bed(crossing.cue)
    game.replay(crossing.key)
    await wait(()=>[...bus.players].some(p=>p.bus==='effects'&&(local?p.media?.readyState>=2:p.started)),'ring')
    game.step(.05)
    ok(original.level>crossing.cue.ambGain&&original.level<1,'street fade')
    for(let i=0;i<30;i++)game.step(.05)
    const visible=()=>[...crossing.text].slice(0,Math.floor(game.v.visible)).join('')
    ok(visible().endsWith('七、')&&original.level===crossing.cue.ambGain,'seven '+visible())
    bus.suspend(true)
    await sleep(80)
    bus.suspend(false)
    for(let i=0;i<21;i++)game.step(.05)
    ok(visible().endsWith('六、')&&bus.effectPlaying,'six '+visible())
    game.advance()
    ok(game.v.full,'bypass count')
    game.toggleSkip()
    ok(!bus.effectPlaying&&road()===original,'stop just the taps')
    bus.bed(street)
    for(let i=0;i<12;i++)bus.tick(.04)
    ok(road()===original&&original.level===1&&!original.stopped,'continuous street')
    prefs.effects=0;prefs.speed=100;bus.changed()
    attach(crossing)
    game.replay(crossing.key)
    game.step(.02)
    ok(!bus.effectPlaying&&game.v.full&&road()===original,'instant text with effects off')
    return checks.length
  },{checks,local,crossing})
  assert.deepEqual(errors,[])
  console.log(local?'Offline media':'Web Audio',result,'lines · tap, replay, skip, suspend, effects off, mute, crosswalk mix')
  await page.close()
}
try{await Promise.all([run(false),run(true)])}finally{await browser.close()}
