import {deviceCopy} from '../ui/props'
import {advanceText,currentFrame,imagesFor,resolveFrame} from '../core/frame'
import {Saves, options} from '../core/saves'
import {Story,type Bookmark} from '../core/story'
import type {GameContent} from '../core/content'
import {clamp,ease,fade,H,Hotspots,W,type Zone} from '../ui/ink'
import {albumKeys,ending,historyRows,loadingBadge,overlays} from '../ui/panels'
import {reading,unlockedOptions} from '../ui/reading'
import {photoSet} from '../ui/photos'
import {character,displayPlace,pageSize,thought,type AlbumTab,type Layer,type Screen,type Surface} from '../ui/screen'
import {drawBackdrop,drawCast,pendingSeats} from '../ui/stage'
import {drawTitle} from '../ui/title'
import {WebMixer} from './audio'
import {WebDesk} from './web-desk'
import type {WebBridge} from './web'

const numeric=(id:string)=>Number(id.split('-').at(-1))
const sequence=(id:string)=>id.slice(id.indexOf('-')+1)
const sliderNames=['music','ambience','voice','effects','speed','autoDelay','panel'] as const
const matches=(value:string):value is (typeof sliderNames)[number]=>sliderNames.some(k=>k===value)
const keyTarget=(e:Event)=>e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement
const savedNames=['存档成功','已更新存档']

export class WebGame {
  private readonly v:Screen
  private readonly s:Surface
  private readonly desk:WebDesk
  private readonly audio:WebMixer
  private readonly backdrop=document.createElement('canvas')
  private readonly hot=new Hotspots()
  private pauseLayer=false
  private accept?:()=>void
  private autoAt=Infinity
  private letters=0
  private seenAtStart=false
  private jumpSerial=0
  private transition=0
  private changeStart=0
  private lastTick=0
  private lastDraw=0
  private force=true
  private hoverWhen=-1
  private finger?:{id:number;x:number;y:number;over?:Zone;swiped:boolean}
  private wheelAt=0
  private storageWarning=false
  private loadingSince=0
  private loadingUrls:string[]=[]
  private loadingAudio:string[]=[]
  private loadingVideo?:string

  constructor(private readonly game:GameContent,private readonly bridge:WebBridge) {
    const story=new Story(game)
    const saves=new Saves(game,bridge,bridge.reduced)
    const v=this.v={
      game,story,saves,mode:'title',frame:currentFrame(story),layer:null,tab:'pictures',index:0,toast:'',toastEnd:0,
      elapsed:0,time:0,visible:0,full:false,fullscreen:bridge.fullscreen,running:false,auto:false,skip:false,hidden:false,clip:false,
      loading:false,voicePlaying:false,prevPageRead:false,small:bridge.compact
    }
    this.audio=new WebMixer(saves.prefs)
    this.desk=new WebDesk(game.manifest)
    this.backdrop.width=W;this.backdrop.height=H
    const c=bridge.canvas.getContext('2d',{alpha:false})!
    c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.lineJoin=c.lineCap='round'
    this.s={v,c,hot:this.hot,get:bridge.images.get,missing:url=>bridge.images.missing(url)}
    bridge.images.onSettled=()=>{this.force=true}
    this.audio.onSettled=()=>{this.force=true}
  }

  async start(){
    const {game,bridge}=this
    const cover=game.backgrounds[game.shots.cover]
    bridge.wash(cover)
    bridge.images.pin([cover])
    await Promise.race([bridge.images.load(cover),new Promise(resolve=>setTimeout(resolve,4200))])
    this.bind()
    this.music()
    this.render()
    bridge.reveal()
    requestAnimationFrame(this.frame)
    void this.desk.preload().catch(()=>{})
    this.warmTitle()
    this.announce()
  }

  private music(){
    const {v,game}=this
    if(v.layer==='album'&&v.tab==='music'&&v.track)this.audio.bed({music:v.track})
    else if(v.mode==='story')this.audio.bed(v.frame.sound)
    else if(v.mode==='ending'){
      const key=v.story.node.endingId!
      const meta=game.manifest.endings[key]
      const music=game.score.ending[key]??game.score.ending[meta.type]
      this.audio.bed({music,ambience:v.frame.sound.ambience})
      if(this.audio.running)v.saves.unlock(music)
    }else this.audio.bed({music:game.score.menu})
  }
  private gesture(){
    this.audio.unlock()
    if(!this.v.running){
      this.v.running=true
      this.v.saves.unlock(this.game.score.menu)
      this.force=true
    }
  }
  private effect(id:string,gain=.55){
    this.audio.effect(this.game.score.ui[id],gain)
  }
  private words(){
    const {v}=this
    if(v.mode==='title')return this.game.manifest.title
    if(v.mode==='ending')return this.game.manifest.endings[v.story.node.endingId!].title
    const {frame:f}=v
    return [f.date,displayPlace(f.location),f.cutaway?'故事另一边':'',deviceCopy(f.shot.device),character(v)?.displayName,f.text].filter(Boolean).join('。')
  }
  private announce(){this.bridge.speak(this.words())}
  private toast(text:string,duration=2.5){
    this.v.toast=text;this.v.toastEnd=this.v.time+duration;this.force=true
    this.bridge.speak(text)
  }
  private prompt(title:string,body:string,yes:string,accept:()=>void) {
    this.v.confirm={title,body,yes};this.accept=accept
    this.hot.focus='no';this.bridge.speak(title+'。'+body);this.force=true
  }
  private async exportOrImport(exporting:boolean){
    try{
      const result=await this.bridge.transferCode(exporting?this.v.saves.slots[0]?.mark:undefined)
      if(!result)return
      if(exporting)this.toast('存档码已复制')
      else this.restore(result)
    }catch(err){this.toast((err as Error).message,4)}
  }
  private restore(mark:Bookmark){
    try{
      const story=Story.restore(this.game,mark)
      this.begin(story,true)
    }catch(err){this.toast((err as Error).message)}
  }
  private begin(story:Story,restore=false){
    this.audio.stopLine()
    const {v}=this
    this.clearButtons()
    this.pauseLayer=false
    v.layer=null;v.hidden=false;v.track=v.viewer=undefined;v.recalled=undefined
    v.auto=v.skip=false;v.story=story
    v.toast='';v.mode='story';v.confirm=undefined
    this.load(restore,true)
  }
  private clearButtons(){
    const h=this.hot
    h.hover=h.focus=h.pressed=h.suggested=''
    this.bridge.canvas.style.cursor='default'
    this.force=true
  }
  private home(){
    const {v,bridge,game}=this
    this.jumpSerial++
    v.saves.flush()
    this.audio.stopLine();bridge.skipClip();this.desk.reset()
    v.layer=null
    v.confirm=undefined;v.track=v.viewer=undefined;v.recalled=undefined;v.toast=''
    v.auto=v.skip=v.hidden=v.loading=v.clip=false
    this.pauseLayer=false;this.transition=0
    v.mode='title';v.elapsed=0
    const cover=game.backgrounds[game.shots.cover]
    bridge.wash(cover)
    this.warmTitle()
    this.clearButtons();this.music();this.announce()
  }
  private commitRead(){
    const {v}=this
    v.visible=this.letters;v.full=true
    v.saves.remember(v.frame.lineId)
    this.autoAt=v.time+.58+v.saves.prefs.autoDelay*.034+Math.min(3.6,this.letters*.023)+(v.frame.shot.device?.view==='group'?1.75:0)
    this.force=true
  }
  private collectLookahead(story:Story,steps=5,items=16){
    const {game,v}=this
    const images:string[]=[],nearImages:string[]=[],lineAudio:string[]=[],bedAudio:string[]=[],videos:string[]=[]
    const seenImg=new Set<string>(),seenAud=new Set<string>(),seenVid=new Set<string>()
    const addFrame=(f:ReturnType<typeof resolveFrame>,distance:number)=>{
      for(const img of imagesFor(game,f)){
        if(distance<=2&&nearImages.length<14)nearImages.push(img)
        if(!seenImg.has(img)){seenImg.add(img);images.push(img)}
      }
      for(const id of [f.voice,f.sound.sfx,f.sound.layer]){
        if(id&&!seenAud.has(id)){seenAud.add(id);lineAudio.push(id)}
      }
      for(const id of [f.sound.music,f.sound.ambience]){
        if(id&&!seenAud.has(id)){seenAud.add(id);bedAudio.push(id)}
      }
      if(f.shot.video&&v.saves.prefs.motion){
        const vid='assets/videos/'+f.shot.video+'.mp4'
        if(!seenVid.has(vid)){seenVid.add(vid);videos.push(vid)}
      }
    }
    for(const step of story.lookahead(steps,items)){
      const item=resolveFrame(game,step.node,story.state.flags,{
        key:step.lineId,speaker:step.speaker,text:step.text,
        place:step.node.location||'',day:step.node.countdown||''
      },step.previous)
      addFrame(item,step.distance)
    }
    return {images,nearImages,audio:[...lineAudio,...bedAudio],videos}
  }
  private warmTitle(){
    const {game,bridge,v}=this
    const cover=game.backgrounds[game.shots.cover]
    const images:string[]=[],pinned:string[]=[cover],audio:string[]=[...Object.values(game.score.ui),game.score.menu]
    const videos:string[]=[]
    const absorb=(story:Story,steps:number,items:number)=>{
      const cur=currentFrame(story)
      const curImgs=imagesFor(game,cur)
      pinned.push(...curImgs.slice(0,6))
      images.push(...curImgs)
      for(const id of [cur.voice,cur.sound.sfx,cur.sound.layer,cur.sound.music,cur.sound.ambience])if(id)audio.push(id)
      if(cur.shot.video&&v.saves.prefs.motion)videos.push('assets/videos/'+cur.shot.video+'.mp4')
      const ahead=this.collectLookahead(story,steps,items)
      pinned.push(...ahead.nearImages.slice(0,6))
      images.push(...ahead.images)
      audio.push(...ahead.audio)
      videos.push(...ahead.videos)
    }
    const saved=v.saves.slots[0]
    if(saved){
      try{absorb(Story.restore(game,saved.mark),4,10)}catch{/* ignore stale save */}
    }
    absorb(new Story(game),5,12)
    bridge.images.pin(pinned.slice(0,18))
    bridge.images.enqueue(images)
    this.audio.enqueuePreload(audio)
    for(const vid of videos)void bridge.preloadVideo(vid)
  }
  private warmLayer(){
    const {v,game,bridge}=this
    const extra:string[]=[]
    if(v.layer==='album'&&v.tab==='pictures'){
      const keys=albumKeys(v),start=v.index*pageSize(v)
      for(const key of keys.slice(start,start+pageSize(v))){
        if(Object.hasOwn(v.saves.shelf.gallery,key)){
          const plate=game.manifest.cutaways?.[key]?.plate
          if(plate&&game.backgrounds[plate])extra.push(game.backgrounds[plate])
        }
      }
    }else if(v.layer==='load'||v.layer==='save'){
      for(const slot of v.saves.slots)if(slot&&game.backgrounds[slot.plate])extra.push(game.backgrounds[slot.plate])
    }else if(v.layer==='status'){
      for(const s of Object.keys(game.sprites))if(s.endsWith('_base'))extra.push(game.sprites[s].file)
    }
    if(extra.length)bridge.images.enqueue(extra)
  }
  private load(restore=false,opening=false){
    const {v,s,game,bridge}=this
    v.inspection=undefined
    const old=v.frame
    const f=currentFrame(v.story)
    this.desk.reset()
    this.audio.stopLine()
    this.clearButtons()
    const token=++this.jumpSerial
    const elapsed=v.saves.prefs.motion&&!v.skip&&!restore
    const diff=opening||old.plate!==f.plate||!!old.desk!==!!f.desk
    this.transition=elapsed&&diff?(opening?.48:.34):0
    const nextSkip=v.story.options.length?false:v.skip&&!(!v.saves.seen.has(f.lineId)||f.node.endingId)
    const urls=imagesFor(game,f)
    const withFx=(!restore||f.sound.replay)&&!(f.shot.video&&elapsed)
    const audioIds=!nextSkip&&v.running?this.audio.lineTracks(withFx?f.sound:undefined,f.voice):[]
    const videoUrl=f.shot.video&&elapsed?'assets/videos/'+f.shot.video+'.mp4':undefined
    const needsWait=urls.some(path=>!bridge.images.ready(path)&&!bridge.images.missing(path))||
      audioIds.some(id=>!this.audio.hasCached(id))||
      (!!videoUrl&&!bridge.hasVideo(videoUrl))
    if(this.transition||needsWait)this.backdrop.getContext('2d')!.drawImage(s.c.canvas,0,0)
    v.frame=f;v.elapsed=0;v.hidden=false;v.visible=0;v.full=false;v.voiceTime=undefined
    this.seenAtStart=v.saves.seen.has(f.lineId)
    v.prevPageRead=this.seenAtStart
    this.letters=[...f.text].length
    this.autoAt=Infinity
    if(v.story.options.length){v.auto=false;v.skip=false}
    if(v.skip&&(!this.seenAtStart||f.node.endingId))v.skip=false
    if(!v.saves.put(0,v.story,f.plate)&&!this.storageWarning){
      this.storageWarning=true;this.toast('浏览器禁止保存。可从存档页导出存档码。',4.5)
    }
    const ahead=this.collectLookahead(v.story,2,6)
    bridge.images.pin([...urls,...ahead.nearImages])
    bridge.wash(game.backgrounds[f.plate])
    const ready=()=>{
      if(token!==this.jumpSerial)return
      v.loading=false;this.loadingUrls=[];this.loadingAudio=[];this.loadingVideo=undefined
      v.elapsed=0;this.changeStart=v.time;this.force=true
      const missed=urls.some(url=>bridge.images.missing(url))
      if(missed)this.toast('部分图片加载失败，仍可继续阅读')
      const viewed=bridge.images.ready(game.backgrounds[f.plate])
      v.saves.unlock(f.sound.music,viewed?f.cg:undefined,f.text)
      this.music();this.announce()
      const show=()=>{
        if(token!==this.jumpSerial)return
        v.clip=false;v.elapsed=0;this.force=true
        if(!v.skip){
          this.audio.line(withFx?f.sound:undefined,f.voice)
        }
        if(restore||v.skip||v.saves.prefs.speed>=100)this.commitRead()
      }
      if(videoUrl){
        v.clip=true
        this.audio.effect(f.sound.sfx,f.sound.fxGain)
        void bridge.clip(videoUrl,f.shot.from||0,f.shot.to||Infinity).then(show)
      }else show()
      if(!v.skip)this.schedulePreload(token)
    }
    if(needsWait){
      v.loading=true
      this.loadingSince=v.time
      this.loadingUrls=urls
      this.loadingAudio=audioIds
      this.loadingVideo=videoUrl
      this.force=true
      const loaded=Promise.all([
        bridge.images.preload(urls),
        audioIds.length?this.audio.preloadLine(withFx?f.sound:undefined,f.voice):Promise.resolve(),
        videoUrl?bridge.preloadVideo(videoUrl):Promise.resolve()
      ])
      let late=false
      const timeout=setTimeout(()=>{late=true;ready()},5500)
      void loaded.then(()=>{
        clearTimeout(timeout)
        if(!late){ready();return}
        if(token!==this.jumpSerial||v.frame!==f)return
        if(bridge.images.ready(game.backgrounds[f.plate])){
          if(f.cg&&v.mode==='story')v.saves.unlock(undefined,f.cg,f.text)
          this.force=true
        }else this.toast('图片加载失败，仍可继续阅读')
      })
    }else ready()
  }
  private schedulePreload(token:number){
    if(this.jumpSerial!==token)return
    const {game,bridge,v}=this
    const currentUrls=imagesFor(game,v.frame)
    const ahead=this.collectLookahead(v.story,5,16)
    bridge.images.pin([...currentUrls,...ahead.nearImages])
    bridge.images.enqueue(ahead.images)
    this.audio.enqueuePreload(ahead.audio)
    for(const vid of ahead.videos)void bridge.preloadVideo(vid)
  }
  private advance(auto=false){
    const {v}=this
    if(v.loading||v.layer||v.confirm||this.desk.expanded||v.inspection!==undefined)return
    if(v.clip){this.bridge.skipClip();return}
    if(v.hidden){v.hidden=false;this.force=true;return}
    if(v.mode!=='story')return
    if(!auto){v.auto=false;v.skip=false}
    if(!v.full){this.commitRead();return}
    if(v.story.options.length)return
    if(v.frame.node.endingId){
      v.saves.finish(v.story);v.saves.flush()
      this.audio.stopLine();this.desk.reset()
      v.mode='ending';v.elapsed=0;v.auto=v.skip=false
      this.clearButtons();this.music();this.effect('save');this.announce()
      return
    }
    if(v.story.step())this.load()
  }
  private select(i:number){
    const {v}=this
    if(v.mode!=='story'||v.layer||v.hidden||v.loading||v.confirm||v.clip||this.desk.expanded||v.inspection!==undefined)return
    const opt=v.story.options[i]
    if(!opt)return
    if(!v.full){this.commitRead();return}
    if(opt.lock){this.toast(opt.lock);this.effect('locked');return}
    if(v.story.step(i)){this.load();this.effect('press')}
  }
  private ui(layer:Layer,tab?:AlbumTab){
    const {v}=this
    this.pauseLayer=v.layer==='pause';v.layer=layer;v.index=0;v.hidden=false
    v.tab=tab||'pictures';v.auto=false;v.skip=false
    v.saves.flush()
    if(layer!=='heart')this.audio.stopScene()
    this.clearButtons();this.music();this.warmLayer()
  }
  private back(){
    const {v}=this
    this.clearButtons()
    if(v.inspection!==undefined){
      v.inspection=undefined
      this.announce()
      return
    }
    if(v.confirm){v.confirm=undefined;this.accept=undefined;this.announce();return}
    if(v.hidden){v.hidden=false;return}
    if(v.clip){this.bridge.skipClip();return}
    if(this.desk.back())return
    if(v.viewer){
      v.viewer=undefined;v.recalled=undefined
      this.bridge.images.pin(v.mode==='title'?[this.game.backgrounds[this.game.shots.cover]]:imagesFor(this.game,v.frame))
      return
    }
    if(v.layer){
      this.audio.stopScene()
      v.layer=this.pauseLayer?'pause':null
      v.track=undefined;this.pauseLayer=false;this.music();this.announce()
      return
    }
    if(v.auto||v.skip){v.auto=v.skip=false;return}
    if(v.mode==='story')this.ui('pause')
    else if(v.mode==='ending')this.home()
  }
  private turn(step:number){
    const {v}=this
    if(v.confirm)return
    if(v.layer==='album'){
      const keys=albumKeys(v)
      if(v.viewer){
        if(v.tab!=='pictures')return
        const open=keys.filter(k=>Object.hasOwn(v.saves.shelf.gallery,k))
        if(!open.length)return
        v.viewer=open[(open.indexOf(v.viewer)+step+open.length)%open.length]
        v.index=Math.floor(keys.indexOf(v.viewer)/pageSize(v))
        const plate=v.game.manifest.cutaways?.[v.viewer]?.plate
        if(plate)void this.bridge.images.load(v.game.backgrounds[plate],true)
        this.bridge.speak(v.game.manifest.cutaways![v.viewer].alt)
      }else{
        v.index=clamp(v.index+step,0,Math.ceil(keys.length/pageSize(v))-1)
        this.warmLayer()
      }
    }else if(v.layer==='history'){
      const lines=historyRows(this.s.c,v)
      if(step<0&&lines[0]?.i===0)return
      if(step<0)v.index=Math.min(v.story.pages.length-1,v.index+Math.max(1,lines.length-1))
      else if(v.index>0){
        // A later entry may wrap to more rows. Keep the last entry in
        // view whenever possible and never jump over a long response.
        const last=v.story.pages.length-v.index-1
        v.index--
        while(v.index>0&&(historyRows(this.s.c,v,v.index-1)[0]?.i??Infinity)<=last)v.index--
      }
    }
    this.force=true
  }
  private setSlider(zone:Zone,x:number){
    const name=sequence(zone.id)
    if(!matches(name))return
    this.v.saves.prefs[name]=Math.round(clamp((x-zone.x)/zone.w)*100)
    this.change()
  }
  private change(){
    this.v.saves.preferences()
    this.audio.changed()
    this.force=true
  }
  private toggleAuto(){
    const {v}=this
    if(v.story.options.length){this.toast('请先作出选择');return}
    v.auto=!v.auto;v.skip=false
    if(v.full)this.autoAt=v.time+.45+v.saves.prefs.autoDelay*.033
  }
  private toggleSkip(){
    const {v}=this
    if(v.skip){v.skip=false;return}
    if(v.story.options.length||!this.seenAtStart||v.story.node.endingId){this.toast('快进只跳过已读内容');return}
    v.skip=true;v.auto=false
    this.audio.stopLine()
    if(!v.full)this.commitRead()
  }
  private replay(id:string){
    const cue=this.game.score.nodes[id]
    this.audio.stopLine()
    this.audio.line(cue?.replay?cue:undefined,this.game.voice[id])
  }
  private look(index:number){
    const {v}=this,roll=photoSet(v)
    if(!roll||v.mode!=='story'||v.layer||v.clip||v.loading||v.hidden||v.confirm)return
    if(!Number.isInteger(index)||index<0||index>=roll.pictures.length)return
    const [key,description]=roll.pictures[index]
    const present=this.bridge.images.ready(v.game.backgrounds[key])
    this.clearButtons()
    v.auto=v.skip=false
    v.inspection=index
    this.effect('press',.29)
    this.bridge.speak(roll.title+'，第 '+(index+1)+' 张，'+(present?description:'照片暂时无法显示'))
  }
  private invoke=(id:string)=>{
    const {v}=this
    this.gesture()
    if(id==='unlock')return
    if(v.loading)return
    if(v.confirm&&id!=='yes'&&id!=='no')return
    this.force=true
    if(v.inspection!==undefined&&id!=='mute'&&id!=='full'){
      if(id==='photo-next'||id==='photo-prev')this.look(v.inspection+(id==='photo-next'?1:-1))
      else if(id==='photo-close'||id==='photo-grid'||id==='back')this.back()
      return
    }
    if(id.startsWith('photo-')){this.look(numeric(id));return}
    if(id==='advance'||id==='interact'){this.advance();return}
    if(id.startsWith('choice-')){this.select(numeric(id));return}
    if(!id.startsWith('set-')&&!id.startsWith('again-')&&!['voice','hide','mute'].includes(id))
      this.effect(id==='back'||id==='no'?'back':'press')
    this.clearButtons()
    const {saves}=v
    if(id==='no'||id==='back'||id==='back-done')this.back()
    else if(id==='yes'){
      const act=this.accept
      v.confirm=undefined;this.accept=undefined
      act?.()
    }else if(id==='new'){
      const start=()=>this.begin(new Story(this.game))
      if(saves.slots[0])this.prompt('从第一天重新开始？','当前自动存档会被替换。手动存档、已读记录和回忆手册都会保留。','开始新故事',start)
      else start()
    }else if(id==='continue'||id==='slot-0'){
      if(saves.slots[0])this.restore(saves.slots[0].mark)
    }else if(id==='home'){
      if(v.mode==='ending')this.home()
      else this.prompt('返回标题画面？','阅读位置已留在自动存档中。','返回标题',()=>this.home())
    }else if(id==='pause'||id==='status'||id==='settings'||id==='help'||id==='save'||id==='load'||id==='history'||id==='album')this.ui(id)
    else if(id==='heart'&&thought(v))this.ui('heart')
    else if(id==='album-end')this.ui('album','endings')
    else if(id==='full'){
      void this.bridge.expand().catch(()=>this.toast('系统未能切换全屏，可使用浏览器菜单'))
    }else if(id==='auto'){
      if(v.layer==='pause'){v.layer=null;this.pauseLayer=false}
      this.toggleAuto()
    }else if(id==='skip'){
      this.toggleSkip()
      if(v.skip&&v.layer==='pause'){v.layer=null;this.pauseLayer=false}
    }else if(id==='hide'){
      if(v.layer==='pause'){v.layer=null;this.pauseLayer=false;v.hidden=true}
      else v.hidden=!v.hidden
      v.auto=v.skip=false
    }
    else if(id==='voice'){this.replay(v.frame.lineId);v.auto=false;v.skip=false}
    else if(id.startsWith('again-'))this.replay(v.story.pages[numeric(id)].key)
    else if(id==='mute'||id==='motion'){
      const property=id==='mute'?'muted':'motion'
      saves.prefs[property]=!saves.prefs[property];this.change()
    }else if(id.startsWith('font-')){saves.prefs.font=numeric(id);this.change()}
    else if(id.startsWith('set-')){
      const name=sequence(id)
      if(matches(name)){const v0=saves.prefs[name];saves.prefs[name]=v0===100?0:Math.min(100,v0+5);this.change()}
    }else if(id==='defaults'){
      Object.assign(saves.prefs,options,{motion:!this.bridge.reduced});this.change()
    }else if(id==='export'||id==='import')void this.exportOrImport(id==='export')
    else if(id.startsWith('slot-')){
      const i=numeric(id),slot=saves.slots[i]
      if(v.layer==='load'){
        if(slot)this.restore(slot.mark)
      }else if(v.layer==='save'){
        const save=()=>{
          const ok=saves.put(i,v.story,v.frame.plate)
          this.effect('save')
          this.toast(ok?savedNames[slot?1:0]:'只保存在本次会话，请导出存档码。')
        }
        if(slot)this.prompt('覆盖这个存档？',slot.day+'   '+displayPlace(slot.place),'覆盖存档',save)
        else save()
      }
    }else if(id.startsWith('jump-')||id.startsWith('last-')){
      const target=numeric(id)
      if(target>=0&&target<v.story.pages.length)this.prompt('回到这一页？','之后的选择和数值将被撤回。手动存档与收集记录不受影响。','回到这里',
        ()=>this.restore(v.story.mark(target)))
    }else if(id==='prev'||id==='next')this.turn(id==='next'?1:-1)
    else if(id.startsWith('tab-')){
      v.tab=sequence(id) as AlbumTab;v.index=0;v.track=undefined;this.music();this.warmLayer()
    }else if(id.startsWith('picture-')){
      v.viewer=sequence(id)
      const plate=v.game.manifest.cutaways?.[v.viewer]?.plate
      if(plate)void this.bridge.images.load(v.game.backgrounds[plate],true)
      this.bridge.speak(v.game.manifest.cutaways![v.viewer].alt)
    }else if(id.startsWith('track-')){
      const key=sequence(id)
      v.track=v.track===key?undefined:key
      if(saves.prefs.muted&&v.track)this.toast('当前已静音，按 M 打开声音')
      this.music()
    }else if(id.startsWith('end-')){
      const key=sequence(id),mark=saves.shelf.ends[key]
      if(!mark)return
      try{
        const saved=Story.restore(this.game,mark)
        if(saved.node.endingId!==key)throw Error()
        v.recalled=currentFrame(saved)
        v.viewer=key
        const show=imagesFor(this.game,v.recalled)
        this.bridge.images.pin([...show,...(v.mode==='title'
          ?[this.game.backgrounds[this.game.shots.cover]]:imagesFor(this.game,v.frame))])
        void this.bridge.images.preload(show).then(()=>{this.force=true})
        this.bridge.speak(this.game.manifest.endings[key].title)
      }catch{this.toast('此结局与当前剧本不匹配')}
    }
    else if(id.startsWith('revisit-')){
      const mark=saves.shelf.ends[sequence(id)]
      if(mark)this.prompt('重读最后一幕？','会从结局前的原始存档开始，替换自动存档。','继续阅读',()=>{
        try{
          const part=Story.restore(this.game,mark)
          let page=mark.page
          while(page>0&&page>mark.page-12&&!part.pages[page-1].selection
             &&this.game.sceneByNode[part.pages[page-1].node]===this.game.sceneByNode[part.node.id])page--
          this.restore(part.mark(page))
        }catch{this.toast('此结局与当前剧本不匹配')}
      })
    }
  }

  private onKey=(e:KeyboardEvent)=>{
    const {v,hot}=this
    if(e.isComposing||keyTarget(e)||this.bridge.modal||e.ctrlKey||e.metaKey||e.altKey)return
    const code=e.key.toLowerCase()
    const unlock=code==='m'&&!v.running&&!v.saves.prefs.muted
    this.gesture()
    if(unlock)return
    if(v.loading){e.preventDefault();return}
    if(v.frame.desk&&!v.hidden&&!v.confirm&&!v.layer&&v.mode==='story'&&this.desk.key(e)){
      v.auto=v.skip=false;this.clearButtons();return
    }
    if(code==='escape'||code==='backspace'){e.preventDefault();if(!e.repeat)this.back();return}
    if(code==='m'||code==='f'){this.invoke(code==='m'?'mute':'full');return}
    if(v.inspection!==undefined&&code!=='tab'){
      e.preventDefault()
      if(code==='arrowleft'||code==='pageup')this.look(v.inspection-1)
      else if(code==='arrowright'||code==='pagedown')this.look(v.inspection+1)
      else if(!e.repeat&&(code==='enter'||code===' '))this.invoke(hot.active(hot.focus)?.id||'photo-grid')
      return
    }
    const arrow=['arrowleft','arrowright','arrowup','arrowdown'].includes(code)
    if(arrow||code==='tab'){
      e.preventDefault()
      const sign=code==='arrowleft'||code==='arrowup'||(code==='tab'&&e.shiftKey)?-1:1
      if(!v.confirm&&v.viewer&&v.tab==='pictures'){this.turn(sign);return}
      const current=hot.active(hot.focus)
      if(current?.id.startsWith('set-')&&(code==='arrowleft'||code==='arrowright')){
        const name=sequence(current.id)
        if(matches(name)){v.saves.prefs[name]=clamp(v.saves.prefs[name]+sign*5,0,100);this.change()}
      }else{
        hot.step(sign)
        const focused=hot.active(hot.focus)
        if(focused)this.bridge.speak(focused.label)
        this.force=true
      }
      return
    }
    if(code==='enter'||code===' '){
      e.preventDefault()
      if(e.repeat)return
      if(hot.active(hot.focus))this.invoke(hot.focus)
      else if(!v.confirm&&!v.layer){
        if(v.mode==='title')this.invoke(v.saves.slots[0]?'continue':'new')
        else this.advance()
      }else if(v.viewer&&v.tab==='pictures')this.invoke('hide')
      return
    }
    if(v.confirm)return
    if(code==='h'&&!e.repeat&&(v.viewer||v.mode==='ending'&&!v.layer)){this.invoke('hide');return}
    if(v.layer){
      if(code==='pageup'||code==='pagedown')this.turn(code==='pageup'?-1:1)
      else if(code==='l'&&v.layer==='history')this.back()
      return
    }
    if(v.mode!=='story'||e.repeat||v.clip)return
    if(code==='h'){this.invoke('hide');return}
    if(v.hidden)return
    if(['1','2','3'].includes(code)){
      const pick=unlockedOptions(v.story.options)[Number(code)-1]
      if(pick)this.select(pick.index)
    }
    else if(code==='s')this.invoke('skip')
    else if(code==='a')this.invoke('auto')
    else if(code==='l'||code==='pageup')this.invoke('history')
    else if(code==='v'&&(v.frame.voice||v.frame.sound.replay))this.invoke('voice')
    else if(code==='pagedown')this.advance()
  }
  private bind(){
    const {bridge,hot,v,desk}=this,canvas=bridge.canvas
    const pointer=(e:PointerEvent)=>{
      const [x,y]=bridge.point(e),a=hot.hit(x,y)
      const onDesk=(!a||a.id==='advance')&&!v.layer&&!v.hidden&&!v.confirm&&v.mode==='story'&&v.frame.desk&&desk.hit(x,y)
      return {x,y,a,onDesk}
    }
    bridge.onResize(()=>{v.small=bridge.compact;v.fullscreen=bridge.fullscreen;this.force=true})
    canvas.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0||bridge.modal)return
      canvas.focus({preventScroll:true})
      if(v.loading)return
      const {x,y,a}=pointer(e)
      if(a?.id!=='unlock')this.gesture()
      this.finger={id:e.pointerId,x,y,over:a,swiped:false}
      hot.pressed=a?.id||''
      hot.focus=''
      if(a?.id.startsWith('set-'))this.setSlider(a,x)
      canvas.setPointerCapture(e.pointerId)
      this.force=true
    })
    canvas.addEventListener('pointermove',e=>{
      if(!e.isPrimary)return
      const {x,y,a,onDesk}=pointer(e)
      const p=this.finger
      if(p?.id===e.pointerId){
        if(p.over?.id.startsWith('set-')){this.setSlider(p.over,x);return}
        if(Math.abs(y-p.y)>67||Math.abs(x-p.x)>80)p.swiped=true
      }
      const key=a?.id||''
      if(hot.hover!==key){
        if(key&&key!=='advance'&&!a?.locked&&e.pointerType==='mouse'&&v.time>this.hoverWhen+.14&&v.mode==='title'){
          this.effect('focus',.3);this.hoverWhen=v.time
        }
        hot.hover=key;this.force=true
      }
      canvas.style.cursor=a?.locked?'not-allowed':onDesk||a?'pointer':'default'
    })
    canvas.addEventListener('pointerup',e=>{
      const p=this.finger
      if(!p||e.pointerId!==p.id)return
      const {a,x,y}=pointer(e)
      this.finger=undefined;hot.pressed=''
      if(e.pointerType!=='mouse')hot.hover=''
      this.force=true
      if(p.over?.id.startsWith('set-'))return
      if(p.swiped){
        if(v.inspection!==undefined){
          if(Math.abs(x-p.x)>Math.abs(y-p.y)&&Math.abs(x-p.x)>80)this.look(v.inspection+(x>p.x?-1:1))
        }
        else if(!v.confirm&&v.layer==='history')this.turn(y>p.y?-1:1)
        else if(v.layer==='album')this.turn(x>p.x?-1:1)
        else if(!v.layer&&!v.clip&&!v.hidden&&!v.confirm&&v.mode==='story'&&!desk.expanded&&p.y-y>100)this.invoke('history')
        return
      }
      if(p.over?.id!==a?.id||v.loading)return
      if(!v.hidden&&!v.layer&&!v.confirm&&v.mode==='story'&&v.frame.desk&&(!a||a.id==='advance')&&desk.tap(x,y)){
        v.auto=v.skip=false;this.clearButtons();return
      }
      if(a&&!a.locked)this.invoke(a.id)
    })
    canvas.addEventListener('pointercancel',()=>{this.finger=undefined;hot.pressed='';this.force=true})
    canvas.addEventListener('pointerleave',()=>{hot.hover='';this.force=true})
    canvas.addEventListener('contextmenu',e=>{e.preventDefault();if(!v.loading)this.back()})
    canvas.addEventListener('wheel',e=>{
      e.preventDefault()
      if(v.time-this.wheelAt<.17||Math.abs(e.deltaY)<4||v.confirm||v.loading||desk.expanded)return
      this.wheelAt=v.time
      if(v.inspection!==undefined)this.look(v.inspection+(e.deltaY>0?1:-1))
      else if(v.layer)this.turn(e.deltaY>0?1:-1)
      else if(v.mode==='story'&&!v.hidden&&!v.clip){
        this.gesture()
        if(e.deltaY<0)this.ui('history');else this.advance()
      }
    },{passive:false})
    window.addEventListener('keydown',this.onKey)
    document.addEventListener('visibilitychange',()=>{
      const hidden=document.hidden
      if(hidden)v.saves.flush()
      this.lastTick=0;this.audio.suspend(hidden);bridge.visibility(hidden);this.force=true
    })
    window.addEventListener('pagehide',()=>v.saves.flush())
  }

  private step(dt:number){
    const {v}=this
    v.time+=dt
    this.audio.tick(dt)
    v.voiceTime=this.audio.voiceTime
    v.voicePlaying=this.audio.voicePlaying||!!v.frame.sound.replay&&this.audio.effectPlaying
    if(v.layer||v.confirm||v.loading||v.clip||v.inspection!==undefined||this.bridge.modal)return
    v.elapsed+=dt
    if(v.mode!=='story'||v.hidden||this.desk.expanded)return
    if(!v.full){
      v.visible=advanceText(v.frame,v.visible,dt,v.saves.prefs.speed,v.elapsed,v.voiceTime)
      if(v.visible>=this.letters||v.saves.prefs.speed===100)this.commitRead()
      return
    }
    if(v.skip&&v.elapsed>.098){this.advance(true);return}
    if(!v.auto||v.story.options.length)return
    if(v.voicePlaying)this.autoAt=Math.max(this.autoAt,v.time+.41)
    if(v.time>=this.autoAt)this.advance(true)
  }

  private loadingProgress():[number,number]{
    const {bridge}=this
    const total=this.loadingUrls.length+this.loadingAudio.length+(this.loadingVideo?1:0)
    if(!total)return [0,0]
    let done=0
    for(const u of this.loadingUrls)if(bridge.images.ready(u)||bridge.images.missing(u))done++
    for(const a of this.loadingAudio)if(this.audio.hasCached(a))done++
    if(this.loadingVideo&&bridge.hasVideo(this.loadingVideo))done++
    return [done,total]
  }
  private overlayPending():boolean{
    const {v,bridge,game}=this
    if(v.viewer&&v.tab==='pictures'){
      const plate=game.backgrounds[game.manifest.cutaways?.[v.viewer]?.plate||'']
      return !!plate&&!bridge.images.ready(plate)&&!bridge.images.missing(plate)
    }
    if(v.inspection!==undefined){
      const roll=photoSet(v)
      const key=roll?.pictures[v.inspection]?.[0]
      const plate=key?game.backgrounds[key]:undefined
      return !!plate&&!bridge.images.ready(plate)&&!bridge.images.missing(plate)
    }
    return false
  }
  private frame=(now:number)=>{
    if(!document.hidden){
      const dt=this.lastTick?clamp((now-this.lastTick)/1000,0,.115):0
      this.lastTick=now
      this.step(dt)
      const {v,bridge}=this
      const active=(v.saves.prefs.motion&&(v.mode==='title'||v.frame.desk||!v.full||v.voicePlaying||v.frame.shot.effect))||
        v.loading||v.clip||bridge.clipBuffering||this.overlayPending()||!v.full||this.transition
      const rate=active?30:10
      if(this.force||now-this.lastDraw>=1000/rate-1){
        this.render();this.lastDraw=now
      }
    }
    requestAnimationFrame(this.frame)
  }
  private render(){
    this.force=false
    const {s,v,hot,bridge}=this,{c}=s
    hot.reset()
    hot.suggested=''
    if(v.loading){
      c.drawImage(this.backdrop,0,0)
      if(v.time-this.loadingSince>=.12){
        fade(c,0,0,W,H,'#080b1d66')
        const [done,total]=this.loadingProgress()
        loadingBadge(c,v.time,'正在加载资源…',done,total)
      }
      overlays(s)
      bridge.controls(hot.list,this.invoke)
      return
    }
    if(v.mode==='title')drawTitle(s)
    else{
      c.save()
      const image=drawBackdrop(s)
      if(v.frame.desk&&v.mode==='story'){
        this.desk.draw(c,v.frame.node,v.elapsed,v.saves.prefs.motion,image?{key:v.frame.plate,image}:undefined,pendingSeats(s))
        const target=this.desk.choiceTarget
        if(target){
          const i=v.story.options.findIndex(o=>!o.lock&&o.next===target)
          if(i>=0)hot.suggested='choice-'+i
        }
      }
      if(!this.desk.expanded)drawCast(s)
      c.restore()
      if(v.clip){
        bridge.paintClip(c)
        if(bridge.clipBuffering)loadingBadge(c,v.time,'正在缓冲片段…')
      }
      if(v.mode==='ending')ending(s,v.story.node.endingId!)
      else if(!this.desk.expanded)reading(s)
      if(this.transition&&!v.layer){
        c.save();c.globalAlpha=1-ease((v.time-this.changeStart)/this.transition)
        c.drawImage(this.backdrop,0,0);c.restore()
        if(v.time>=this.changeStart+this.transition)this.transition=0
      }
    }
    overlays(s)
    bridge.controls(hot.list,this.invoke)
  }
}
