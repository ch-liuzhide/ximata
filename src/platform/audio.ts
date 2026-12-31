import type {AudioCue} from '../core/content'
import type {Bus,Preferences} from '../core/saves'
import {clamp} from '../ui/ink'

type Playing = {
  id:string
  bus:Bus
  level:number
  target:number
  gain:number
  volume?:GainNode
  source?:AudioBufferSourceNode
  media?:HTMLAudioElement
  started:boolean
  request:number
  delay:number
  onset?:number
  scene?:boolean
  stopped:boolean
  controller?:AbortController
}
const loop=(bus:Bus)=>bus==='music'||bus==='ambience'
const url=(id:string)=>'assets/audio/'+(id.startsWith('vo_')?'voice':id.split('_')[0])+'/'+id+'.mp3'

// The HTTP build uses a user-unlocked audio context. The downloadable copy
// uses local media elements so that file URLs never depend on fetch or CORS.
export class WebMixer {
  private readonly players=new Set<Playing>()
  private context?:AudioContext
  private readonly clips=new Map<string,AudioBuffer>()
  private readonly rawBytes=new Map<string,ArrayBuffer>()
  private readonly fetching=new Map<string,Promise<ArrayBuffer|undefined>>()
  private readonly failedIds=new Set<string>()
  private bgQueue:string[]=[]
  private bgActive=0
  private urgentCount=0
  private totalRawBytes=0
  private readonly rawByteLimit=28*1024*1024
  private started=false
  private suspended=false
  private duck=1
  private wanted:AudioCue={}
  private time=0
  private current?:Playing
  onSettled?:()=>void

  constructor(private readonly prefs:Preferences){}
  get running(){return this.started}
  get voicePlaying(){return !!this.current&&!this.current.stopped}
  get voiceTime(){
    const p=this.current
    if(!p||p.stopped)return
    if(this.context&&p.onset!==undefined)return this.context.currentTime-p.onset
    if(p.media&&p.started)return p.media.currentTime
    return -Math.max(0,p.delay)
  }
  get effectPlaying(){return [...this.players].some(p=>p.scene&&p.bus==='effects')}
  private get httpMode(){return typeof location!=='undefined'&&location.protocol!=='file:'}
  hasCached(id?:string){
    return !id||!this.httpMode||this.clips.has(id)||this.rawBytes.has(id)||this.failedIds.has(id)
  }
  lineTracks(cue:AudioCue|undefined,voice?:string):string[]{
    if(!this.httpMode||this.prefs.muted)return []
    const tracks:string[]=[]
    if(voice&&this.prefs.voice>0)tracks.push(voice)
    if(this.prefs.effects>0){
      if(cue?.sfx)tracks.push(cue.sfx)
      if(cue?.layer)tracks.push(cue.layer)
    }
    return [...new Set(tracks)]
  }
  preloadLine(cue:AudioCue|undefined,voice?:string):Promise<void>{
    const ids=this.lineTracks(cue,voice)
    if(!ids.length)return Promise.resolve()
    return Promise.all(ids.map(id=>this.fetchBytes(id,true))).then(()=>{})
  }
  enqueuePreload(ids:string[]){
    if(!this.httpMode||this.prefs.muted){this.bgQueue=[];return}
    const seen=new Set<string>()
    this.bgQueue=[]
    for(const id of ids){
      if(!id||seen.has(id)||this.hasCached(id))continue
      seen.add(id)
      this.bgQueue.push(id)
    }
    this.pumpPreload()
  }
  private pumpPreload(){
    while(this.urgentCount===0&&this.bgActive<2&&this.bgQueue.length>0){
      const next=this.bgQueue.shift()!
      if(this.hasCached(next)||this.fetching.has(next))continue
      this.bgActive++
      void this.fetchBytes(next,false).finally(()=>{
        this.bgActive=Math.max(0,this.bgActive-1)
        this.pumpPreload()
      })
    }
  }
  private storeRaw(id:string,bytes:ArrayBuffer){
    const prev=this.rawBytes.get(id)
    if(prev){this.rawBytes.delete(id);this.totalRawBytes-=prev.byteLength}
    this.rawBytes.set(id,bytes)
    this.totalRawBytes+=bytes.byteLength
    for(const [k,buf] of this.rawBytes){
      if(this.totalRawBytes<=this.rawByteLimit||k===id)break
      this.rawBytes.delete(k)
      this.totalRawBytes-=buf.byteLength
    }
  }
  private fetchBytes(id:string,urgent:boolean):Promise<ArrayBuffer|undefined>{
    if(!this.httpMode||this.failedIds.has(id))return Promise.resolve(undefined)
    const cached=this.rawBytes.get(id)
    if(cached){
      this.rawBytes.delete(id);this.rawBytes.set(id,cached)
      return Promise.resolve(cached)
    }
    if(this.clips.has(id))return Promise.resolve(new ArrayBuffer(0))
    const existing=this.fetching.get(id)
    if(existing)return existing
    if(urgent)this.urgentCount++
    const task=fetch(url(id)).then(async response=>{
      if(!response.ok)throw Error('missing sound')
      const bytes=await response.arrayBuffer()
      this.storeRaw(id,bytes)
      return bytes
    }).catch(()=>{
      this.failedIds.add(id)
      return undefined
    }).finally(()=>{
      this.fetching.delete(id)
      if(urgent)this.urgentCount=Math.max(0,this.urgentCount-1)
      this.onSettled?.()
      this.pumpPreload()
    })
    this.fetching.set(id,task)
    return task
  }
  unlock(){
    if(!this.started){
      this.started=true
      if(this.httpMode&&typeof AudioContext!=='undefined'){
        try{this.context=new AudioContext()}catch{this.context=undefined}
      }
      this.bed(this.wanted)
    }
    if(this.context?.state==='suspended'&&!this.suspended)void this.context.resume().catch(()=>{})
  }
  private finish(p:Playing) {
    if(p.stopped)return
    p.stopped=true
    this.players.delete(p)
    p.controller?.abort()
    if(p.source){
      p.source.onended=null
      try{p.source.stop()}catch{/* already at end */}
      p.source.disconnect()
    }
    p.volume?.disconnect()
    if(p.media){
      p.media.onended=p.media.onerror=null
      p.media.pause()
      p.media.removeAttribute('src')
      p.media.load()
    }
    if(this.current===p)this.current=undefined
  }

  private async prepare(p:Playing) {
    const ctx=this.context
    try{
      if(ctx){
        let clip=this.clips.get(p.id)
        if(!clip){
          const bytes=await this.fetchBytes(p.id,true)
          if(p.stopped||!bytes||!bytes.byteLength)throw Error('missing sound')
          clip=await ctx.decodeAudioData(bytes.slice(0))
          if(p.stopped)return
          if(!loop(p.bus)&&clip.duration<8){
            if(this.clips.size>=36)this.clips.delete(this.clips.keys().next().value!)
            this.clips.set(p.id,clip)
          }
        }
        const voice=ctx.createBufferSource()
        const amp=ctx.createGain()
        voice.buffer=clip
        voice.loop=loop(p.bus)
        voice.connect(amp);amp.connect(ctx.destination)
        p.source=voice;p.volume=amp
        amp.gain.value=this.level(p)
        voice.onended=()=>this.finish(p)
      }else{
        const el=p.media=new Audio()
        el.preload='auto'
        el.src=url(p.id)
        el.loop=loop(p.bus)
        el.volume=this.level(p)
        el.muted=!!this.prefs.muted
        el.onended=el.onerror=()=>this.finish(p)
        el.load()
      }
    }catch{
      if(!p.stopped)this.finish(p)
    }
  }
  private playMedia(p:Playing){
    if(p.media&&!this.suspended&&!p.stopped){
      void p.media.play().then(()=>{p.started=true},()=>this.finish(p))
    }
  }
  // Decode parallel tracks together. A replay may contain some cached
  // sounds and an uncached voice with a measured lead-in. Start them
  // against the same audio clock, including when one track is missing.
  private async begin(tracks:Playing[]){
    await Promise.all(tracks.map(p=>this.prepare(p)))
    const when=(this.context?.currentTime||0)+.012
    for(const p of tracks){
      if(p.stopped)continue
      if(p.source){
        try{p.onset=when+p.delay;p.source.start(p.onset);p.started=true}catch{this.finish(p)}
      }else if(p.delay<=0)this.playMedia(p)
    }
  }
  private allocate(id:string|undefined,bus:Bus,gain=1,delay=0){
    if(!id||!this.started||this.suspended||this.prefs.muted||!this.prefs[bus])return
    const p:Playing={id,bus,gain,delay,level:loop(bus)?0:1,target:1,started:false,request:this.time,stopped:false}
    this.players.add(p)
    return p
  }
  private start(id:string,bus:Bus,gain=1) {
    const p=this.allocate(id,bus,gain)
    if(p)void this.begin([p])
    return p
  }
  private level(p:Playing){
    const factor=p.bus==='music'?.59*this.duck:p.bus==='ambience'?.64*this.duck:p.bus==='effects'?.83:1
    return this.prefs.muted?0:clamp(this.prefs[p.bus]/100*factor*p.level*p.gain)
  }
  bed(cue:AudioCue){
    this.wanted=cue
    for(const bus of ['music','ambience'] as const){
      const want=cue[bus]
      const target=bus==='ambience'?cue.ambGain??1:1
      let found=false
      for(const p of this.players)if(p.bus===bus){
        if(p.id===want){
          p.target=target;p.gain=bus==='music'?cue.gain??1:1;found=true
        }else if(!p.started||p.level===0)this.finish(p)
        else p.target=0
      }
      if(want&&!found){
        const player=this.start(want,bus,bus==='music'?cue.gain:1)
        if(player)player.target=target
      }
    }
  }

  tick(dt:number){
    if(this.suspended)return
    this.time+=dt
    this.duck+=((this.voicePlaying?.45:1)-this.duck)*Math.min(1,dt*(this.voicePlaying?12:3))
    for(const p of this.players){
      if(!p.started&&this.time-p.request>(p.bus==='effects'&&!p.scene?1.4:loop(p.bus)?20:6)){this.finish(p);continue}
      if(p.media&&p.delay>0){
        p.delay-=dt
        if(p.delay<=0)this.playMedia(p)
      }
      if(p.started){
        // Keep the same recording running when the scene grows quieter.
        p.level=p.level<p.target?Math.min(p.target,p.level+1.65*dt):Math.max(p.target,p.level-1.95*dt)
        if(p.target===0&&p.level===0){this.finish(p);continue}
      }
      const gain=this.level(p)
      if(p.media){
        if(p.media.volume!==gain)p.media.volume=gain
        const muted=this.prefs.muted||!this.prefs[p.bus]
        if(p.media.muted!==muted)p.media.muted=muted
        if(!loop(p.bus)&&p.media.ended)this.finish(p)
      }
      if(p.volume&&this.context){
        p.volume.gain.setTargetAtTime(gain,this.context.currentTime,.021)
      }
    }
  }
  changed(){
    if(this.prefs.muted||!this.prefs.voice)this.stopVoice()
    if(this.prefs.muted||!this.prefs.effects)for(const p of this.players)if(p.bus==='effects')this.finish(p)
    this.bed(this.wanted)
    this.tick(0)
  }
  suspend(hidden:boolean){
    this.suspended=hidden
    if(this.context){
      if(hidden)void this.context.suspend().catch(()=>{})
      else void this.context.resume().catch(()=>{})
    }
    for(const p of this.players)if(p.media){
      if(hidden)p.media.pause()
      else if(!p.media.ended&&p.delay<=0)this.playMedia(p)
    }
    if(!hidden)this.bed(this.wanted)
  }
  voice(id?:string){
    this.stopVoice()
    if(id)this.current=this.start(id,'voice')
  }
  line(cue:AudioCue|undefined,voice?:string){
    this.stopScene()
    const effect=this.allocate(cue?.sfx,'effects',cue?.fxGain,cue?.fxDelay)
    // Omit a silent lead-in for a muted opening sound. A later sound (such
    // as a switch clicking after a goodbye) does not set the voice onset.
    const mutedLead=cue?.sfx&&!effect&&(cue.fxDelay||0)<(cue.voiceDelay||0)
    this.current=this.allocate(voice,'voice',1,mutedLead?0:cue?.voiceDelay)
    const tracks=[this.current,effect,
      this.allocate(cue?.layer,'effects',cue?.layerGain,cue?.layerDelay)].filter((p):p is Playing=>!!p)
    for(const p of tracks)p.scene=true
    if(tracks.length)void this.begin(tracks)
  }
  stopScene(){
    for(const p of this.players)if(p.scene||p.bus==='voice')this.finish(p)
  }
  stopVoice(){if(this.current)this.finish(this.current)}
  effect(id?:string,gain=1){
    if(!id)return
    const transient=[...this.players].filter(p=>p.bus==='effects'&&!p.scene)
    if(transient.length>=3)this.finish(transient[0])
    this.start(id,'effects',gain)
  }
  stopLine(){
    for(const p of this.players)if(!loop(p.bus))this.finish(p)
  }
}
