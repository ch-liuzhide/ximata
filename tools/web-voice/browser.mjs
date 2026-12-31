// Web Audio decode pass and a focused smoke test of the game's actual mixer.
// Use the existing Playwright workshop and run a read-only localhost server.
import assert from 'node:assert/strict'
import {readdir,readFile} from 'node:fs/promises'
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {build} from 'esbuild'
import {fileURLToPath} from 'node:url'

const workshop = createRequire(new URL('../room1704/package.json',import.meta.url))
const {chromium} = workshop('playwright-core')
const repo = new URL('../../',import.meta.url)
const table = JSON.parse(await readFile(new URL('scripts/performance/voice.json',repo),'utf8'))
const sound = JSON.parse(await readFile(new URL('scripts/performance/sound.json',repo),'utf8'))
const quotes = JSON.parse(await readFile(new URL('./spoken.json',import.meta.url),'utf8'))
const stems = [...new Set(Object.values(table))]
// Independently traverse live nodes and challenge replies. This check reads
// neither the Python collector nor the studio cache, and compares both the
// call sites and the actual directory rather than fetching a sample alone.
async function inventory(){
  const parse=async path=>JSON.parse(await readFile(new URL(path,repo),'utf8'))
  const {chapters}=await parse('scripts/manifest.json')
  const cast={},parts=new Map()
  function add(id,role,text){
    assert(!parts.has(id),'duplicate script key '+id)
    parts.set(id,{role,text})
  }
  for(const chapter of chapters){
    const {nodes}=await parse('scripts/'+chapter.file)
    const prefix=nodes[0].id.split('_')[0]
    const directions=await parse('tools/web-voice/director/cast-'+prefix+'.json')
    for(const [key,note] of Object.entries(directions)){
      assert(!cast[key]&&key.startsWith(prefix+'_')&&note.intent,key)
      cast[key]=note
    }
    for(const {id,speaker,text,promptChallenge} of nodes){
      add(id,speaker,text)
      for(const tag of promptChallenge?.tags??[])
        add(id+'#'+tag.tagId,tag.replySpeaker,tag.replyText)
    }
  }
  const totals={nodes:0,tags:0,dialogue:0,replies:0,narrated:0,silentCast:0,silentPlayer:0}
  for(const [key,{role}] of parts){
    const tag=key.includes('#')
    totals[tag?'tags':'nodes']++
    if(role==='player'){
      assert(!table[key],'unexpected player line '+key)
      totals.silentPlayer++
    }else if(role==='narrator'){
      if(table[key])totals.narrated++
    }else if(table[key])totals[tag?'replies':'dialogue']++
    else totals.silentCast++
  }
  for(const [key,stem] of Object.entries(table)){
    assert(parts.has(key)&&cast[key]&&/^vo_[A-Za-z0-9_]+$/.test(stem),key)
  }
  assert.deepEqual(Object.keys(cast).sort(),Object.keys(table).sort())
  for(const key of Object.keys(quotes))assert(parts.get(key)?.role==='narrator'&&table[key],key)
  const cues=await parse('tools/web-voice/missing-cues.json')
  for(const key of Object.keys(cues)){
    const node=parts.get(key),cue=sound.nodes[key]
    assert(node?.role==='narrator'&&table[key]&&cue?.replay,key)
    let last=-1
    for(const [anchor] of cue.holds??[]){
      const at=node.text.indexOf(anchor)
      assert(at>last&&node.text.lastIndexOf(anchor)===at,key+' '+anchor)
      last=at
    }
  }
  const files=(await readdir(new URL('assets/audio/voice/',repo))).filter(id=>id.endsWith('.mp3'))
  assert.deepEqual(files.sort(),stems.map(id=>id+'.mp3').sort())
  console.log('Coverage', {...totals,keys:Object.keys(table).length,mp3:files.length,
    additionalCues:Object.keys(cues).length})
}
await inventory()
const urls = new Set(stems.map(stem=>'/assets/audio/voice/'+stem+'.mp3'))
const all=process.argv.includes('--all')
const stereo=[]
if(all){
  const {getContent}=await import('../web/content.mjs')
  for(const file of getContent().media){
    if(!file.startsWith('assets/audio/')||file.startsWith('assets/audio/voice/'))continue
    const [, ,bus,name]=file.split('/')
    assert(['amb','bgm','sfx'].includes(bus)&&name.endsWith('.mp3'),file)
    urls.add('/'+file)
    stereo.push(file)
  }
  assert(stereo.length)
}
const clips = ['vo_probe','vo_welcome','vo_answer','vo_rewind','vo_c01_n031b','vo_c01_n040a',
  'vo_743_table','vo_743_home','vo_743_full','vo_lin_follow','vo_wait_replay','vo_love_replay',
  table.c07_d15d_cal_03,table.c01_n019a_bite,table.c02_n181,table.c07_f24b_02]
for(const id of clips)assert(stems.includes(id),id)
assert.equal(table.c01_n040_replay,'vo_lin_follow')
assert.notEqual(table.c01_n040_replay,table.c01_n040a)
for(const key of ['c03_n693','c04_n029','c06_n479','c10_end3_13'])assert.equal(table[key],'vo_743_home')
const chime = sound.nodes.c01_n010.sfx
assert.equal(chime,'sfx_seven_starts')
assert.equal(sound.nodes.c01_n010.layer,'sfx_ripple')
urls.add('/assets/audio/sfx/'+chime+'.mp3')
const playbacks = ['c01_n022a','c10_end3_12','c10_end3_14'].map(key=>{
  const cue=sound.nodes[key]
  assert(cue.replay&&cue.sfx===chime,key)
  return {voice:table[key],cue,lead:1.18,tones:true}
})
for(const [key,{lead}] of Object.entries(quotes)){
  if(!lead)continue
  const cue=sound.nodes[key]
  assert(cue?.sfx&&table[key],key)
  if(key==='c03_n499')assert(cue.replay&&cue.sfx==='sfx_letter_rain'&&cue.music===''&&cue.ambience==='',key)
  if(key==='c01_n177a'||key==='c01_n179_video'){
    assert(cue.replay&&cue.sfx==='sfx_video_claps'&&table[key]===table.c01_n177a,key)
    assert.deepEqual(cue,sound.nodes.c01_n177a)
  }
  urls.add('/assets/audio/sfx/'+cue.sfx+'.mp3')
  playbacks.push({voice:table[key],cue,lead})
}
const mixer = await build({
  entryPoints:[fileURLToPath(new URL('src/platform/audio.ts',repo))], bundle:true, write:false,
  format:'iife',globalName:'GameAudio', platform:'browser',
})
const service = createServer(async(req,res)=>{
  if(req.url==='/'){
    res.writeHead(200,{'Content-Type':'text/html'})
    res.end('<!doctype html><title>Voice verification</title>')
    return
  }
  if(urls.has(req.url)){
    try {
      const body = await readFile(new URL(req.url.substring(1),repo))
      res.writeHead(200,{'Content-Type':'audio/mpeg','Content-Length':body.length})
      res.end(body)
      return
    } catch {}
  }
  res.writeHead(404)
  res.end()
})
await new Promise(resolve=>service.listen(0,'127.0.0.1',resolve))

const browser = await chromium.launch({channel:'chrome',headless:true,args:['--mute-audio']})
const tab = await browser.newPage()
const base = 'http://127.0.0.1:'+service.address().port

async function mixerTest(origin) {
  await tab.goto(origin)
  await tab.setContent('<!doctype html><title>Voice mixer test</title>')
  await tab.addScriptTag({content:mixer.outputFiles[0].text})
  await tab.evaluate(()=>{
    window.prefs={muted:false,voice:92,music:55,effects:62,ambience:48}
    window.bus=new GameAudio.WebMixer(window.prefs)
    const btn=document.createElement('button')
    btn.textContent='Enable audio'
    btn.onclick=()=>window.bus.unlock()
    document.body.prepend(btn)
  })
  await tab.getByRole('button',{name:'Enable audio'}).click()
  return await tab.evaluate(async playbacks=>{
    const bus=window.bus
    const delay=ms=>new Promise(r=>setTimeout(r,ms))
    const wait=async(condition,label,allowance=0)=>{
      const until=performance.now()+3000+allowance*1000
      while(!condition()){
        if(performance.now()>until)throw Error(location.protocol+' '+label)
        bus.tick(.015)
        await delay(15)
      }
    }
    if(!bus.running)throw Error('audio unlock')
    // Skip a long recording as it starts, ensure that the old request cannot
    // take over from the short reaction, then wait for a natural end.
    bus.voice('vo_c01_n031b')
    bus.voice('vo_welcome')
    await wait(()=>bus.current?.id==='vo_welcome'&&bus.current.started,'replace voice')
    await delay(150)
    if(!bus.voicePlaying)throw Error('voice ended too soon')
    const medium=bus.current.media?'HTMLAudioElement':'AudioBufferSourceNode'
    await wait(()=>!bus.voicePlaying,'natural end')
    bus.voice('vo_welcome')
    await wait(()=>!!bus.current?.started,'replay')
    bus.suspend(true)
    await delay(80)
    bus.suspend(false)
    window.prefs.voice=0
    bus.changed()
    if(bus.voicePlaying)throw Error('individual mute')
    window.prefs.voice=92
    bus.changed()
    bus.voice('vo_c01_n040a')
    await wait(()=>!!bus.current?.started,'resume')
    bus.stopLine()
    if(bus.voicePlaying)throw Error('skip to silent node')
    // Skip before the first word. A scheduled voice on a narrator shot
    // must not arrive after the player has already turned the page.
    bus.line({voiceDelay:.48},'vo_welcome')
    await wait(()=>bus.voiceTime<-.18,'expected the first word to wait')
    const queued=bus.current
    bus.stopScene()
    await delay(520)
    bus.tick(.52)
    if(!queued.stopped||bus.voicePlaying||bus.voiceTime!==undefined)
      throw Error('voice still queued after skip')
    for(const {voice,cue,lead,tones} of playbacks){
      bus.line(cue,voice)
      const effect=()=>[...bus.players].find(item=>item.id===cue.sfx)
      // A short sound (page, door, shutter) may have finished before
      // the delayed voice starts, particularly on local media elements.
      const fx=effect()
      const child=bus.current
      if(!fx||!child||!bus.effectPlaying||!bus.voicePlaying)throw Error('missing tracks '+voice)
      const fxDelay=cue.fxDelay||0
      const voiceDelay=cue.voiceDelay||0
      if(fx.delay!==fxDelay||child.delay!==voiceDelay)throw Error('cue delay mismatch '+voice)
      await wait(()=>fx.started,'mixed effect '+voice,fxDelay)
      const seconds=fx.source?.buffer.duration??fx.media.duration
      await wait(()=>child.started,'mixed voice '+voice,voiceDelay)
      if(child.source&&Math.abs((child.onset-fx.onset)-(voiceDelay-fxDelay))>.001)
        throw Error('tracks do not share an audio clock '+voice)
      if(tones&&Math.abs(seconds-1.16)>.02)throw Error('changed seven-tone duration '+seconds)
      if(cue.sfx==='sfx_video_claps'&&(Math.abs(seconds-1.04)>.02||lead<=seconds))throw Error('video reply claps '+seconds)
      if(cue.sfx==='sfx_letter_rain'&&Math.abs(seconds-10.38)>.06)throw Error('rain recording duration '+seconds)
      const clip=child.source?.buffer
      if(clip){
        const samples=clip.getChannelData(0)
        const start=samples.findIndex(sample=>Math.abs(sample)>.006)/clip.sampleRate
        if(start<lead-.03||start>lead+.12)throw Error('check recording lead '+voice+' '+start)
      }
      bus.stopScene()
      if(effect()||bus.voicePlaying||bus.effectPlaying)throw Error('a skipped scene left tracks playing')
    }
    bus.voice('vo_missing_asset')
    await wait(()=>!bus.voicePlaying,'missing clip fallback')
    return medium
  },playbacks)
}

try {
  console.log('Chrome',browser.version())
  assert.equal(await mixerTest(base),'AudioBufferSourceNode')
  const targets=all?stems:clips
  const result=await tab.evaluate(async names=>{
    const ctx=new OfflineAudioContext(1,128,44100)
    let count=0, seconds=0, peak=0
    async function check(name){
      const res=await fetch('/assets/audio/voice/'+name+'.mp3')
      if(!res.ok)throw Error(name+' '+res.status)
      const clip=await ctx.decodeAudioData(await res.arrayBuffer())
      if(clip.numberOfChannels!==1 || clip.sampleRate!==44100 || clip.duration<.2)
        throw Error(name+' format')
      if(name==='vo_c01_n031b'&&Math.abs(clip.duration-4)>.05)
        throw Error(name+' timing')
      if(name==='vo_743_full'&&Math.abs(clip.duration-9.289)>.01)
        throw Error('changed joined recording '+clip.duration)
      const pcm=clip.getChannelData(0)
      let max=0
      for(let i=0;i<pcm.length;i++)max=Math.max(max,Math.abs(pcm[i]))
      if(!Number.isFinite(max)||max<.02||max>=1)throw Error(name+' peak '+max)
      count++
      seconds+=clip.duration
      peak=Math.max(max,peak)
    }
    for(let i=0;i<names.length;i+=6)await Promise.all(names.slice(i,i+6).map(check))
    return {count,seconds:+seconds.toFixed(2),peak:+peak.toFixed(4)}
  },targets)
  assert.equal(result.count,targets.length)
  console.log('Decoded',result)
  if(all){
    // Keep long stereo beds separate from the six-wide dialogue queue.
    // A silent channel or a clipped source should fail even on mono output.
    const beds=await tab.evaluate(async files=>{
      const ctx=new OfflineAudioContext(2,128,44100)
      const summary={}
      for(const file of files){
        const response=await fetch('/'+file)
        if(!response.ok)throw Error(file+' '+response.status)
        const clip=await ctx.decodeAudioData(await response.arrayBuffer())
        if(clip.numberOfChannels!==2||!clip.duration)throw Error(file+' format')
        const bus=file.split('/')[2]
        const rec=summary[bus]??={count:0,peak:0}
        rec.count++
        for(let c=0;c<2;c++){
          const pcm=clip.getChannelData(c)
          let peak=0
          for(let i=0;i<pcm.length;i++)peak=Math.max(peak,Math.abs(pcm[i]))
          if(!(peak>.001&&peak<1))throw Error(file+' channel '+c+' peak '+peak)
          rec.peak=Math.max(rec.peak,peak)
        }
      }
      return summary
    },stereo)
    assert.equal(Object.values(beds).reduce((n,x)=>n+x.count,0),stereo.length)
    console.log('Stereo',beds)
  }
  // A local, inert file at the repository root gives the same asset base as
  // the downloadable build, without opening the user's saved game.
  assert.equal(await mixerTest(new URL('package.json',repo).href),'HTMLAudioElement')
  console.log('HTTP and file mixer tests passed')
} finally {
  await browser.close()
  service.close()
}
