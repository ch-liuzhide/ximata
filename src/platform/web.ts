import type {Bookmark} from '../core/story'
import type {IPlatformBridge,ViewportMetrics} from './bridge'
import type {Zone} from '../ui/ink'

export class Pictures {
  private readonly bitmaps=new Map<string,HTMLImageElement>()
  private readonly loading=new Map<string,Promise<void>>()
  private readonly failed=new Set<string>()
  private keep=new Set<string>()
  private queue:string[]=[]
  private activeBg=0
  private urgentCount=0
  private pixels=0
  private readonly limit=84_000_000
  onSettled?:()=>void
  private trim(){
    for(const [k,img] of this.bitmaps){
      if(this.pixels<=this.limit)break
      if(!this.keep.has(k)){
        this.bitmaps.delete(k)
        this.pixels-=img.naturalHeight*img.naturalWidth
      }
    }
  }
  pin(urls:string[]){
    const next=new Set(urls.filter(Boolean))
    for(const key of next)if(!this.keep.has(key))this.failed.delete(key)
    this.keep=next;this.trim()
  }
  ready(url?:string){return !!url&&this.bitmaps.has(url)}
  pending(url?:string){return !!url&&this.loading.has(url)}
  get=(url?:string)=>{
    if(!url)return
    const found=this.bitmaps.get(url)
    if(found){
      this.bitmaps.delete(url);this.bitmaps.set(url,found)
      return found
    }
    if(!this.failed.has(url))void this.load(url,true)
  }
  load(url?:string,urgent=true):Promise<void>{
    if(!url||this.bitmaps.has(url)||this.failed.has(url))return Promise.resolve()
    const pending=this.loading.get(url)
    if(pending)return pending
    if(urgent)this.urgentCount++
    const promise=new Promise<void>(resolve=>{
      const attempt=(retry:boolean)=>{
        const img=new Image()
        img.decoding='async'
        const done=(ok:boolean)=>{
          img.onload=null;img.onerror=null
          if(ok){
            this.bitmaps.set(url,img)
            this.pixels+=img.naturalWidth*img.naturalHeight
            this.trim()
          }else if(!retry){
            // A failed speculation can recover when its page is actually read.
            setTimeout(()=>attempt(true),320)
            return
          }else this.failed.add(url)
          this.loading.delete(url)
          if(urgent)this.urgentCount=Math.max(0,this.urgentCount-1)
          this.onSettled?.()
          resolve()
          this.pump()
        }
        img.onload=()=>{if(img.decode)void img.decode().then(()=>done(true),()=>done(!!img.naturalWidth));else done(true)}
        img.onerror=()=>done(false)
        img.src=url
      }
      attempt(false)
    })
    this.loading.set(url,promise)
    return promise
  }
  missing(url:string){return this.failed.has(url)}
  preload(urls:string[]){return Promise.all([...new Set(urls)].map(url=>this.load(url,true)))}
  enqueue(urls:string[]){
    const seen=new Set<string>()
    this.queue=[]
    for(const url of urls){
      if(!url||seen.has(url)||this.bitmaps.has(url)||this.failed.has(url))continue
      seen.add(url)
      this.queue.push(url)
    }
    this.pump()
  }
  private pump(){
    while(this.urgentCount===0&&this.activeBg<2&&this.queue.length>0){
      const next=this.queue.shift()!
      if(this.bitmaps.has(next)||this.failed.has(next)||this.loading.has(next))continue
      this.activeBg++
      void this.load(next,false).finally(()=>{
        this.activeBg=Math.max(0,this.activeBg-1)
        this.pump()
      })
    }
  }
}

export class WebBridge implements IPlatformBridge {
  readonly target='web'
  readonly canvas=document.querySelector<HTMLCanvasElement>('#game-canvas')!
  readonly stage=document.getElementById('stage-root')!
  readonly theater=document.getElementById('theater')!
  readonly caption=document.getElementById('caption')!
  private readonly nav=document.getElementById('controls')!
  private readonly transfer=document.querySelector<HTMLDialogElement>('#transfer')!
  readonly reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  readonly images=new Pictures()
  private last=''
  private asset=''
  private turned=false
  private rerender?: (m:ViewportMetrics)=>void
  private media?:HTMLVideoElement
  private closeVideo?:()=>void
  private readonly videoBlobs=new Map<string,string>()
  private readonly videoLoading=new Map<string,Promise<void>>()
  private readonly videoFailed=new Set<string>()
  private until=0
  private ready=false
  private portrait=false

  constructor(){
    document.querySelector('#rotate')!.addEventListener('click',()=>{this.turned=!this.turned;this.resize()})
    window.addEventListener('resize',this.resize)
    window.visualViewport?.addEventListener('resize',this.resize)
    document.addEventListener('fullscreenchange',this.resize)
    this.resize()
  }
  get fullscreen(){return !!document.fullscreenElement||this.turned}
  get modal(){return this.transfer.open}
  get compact(){return Math.max(this.canvas.clientWidth,this.canvas.clientHeight)<1024}
  getViewport():ViewportMetrics{
    const rect=this.theater.getBoundingClientRect(),css=getComputedStyle(this.theater)
    return {windowWidth:rect.width,windowHeight:rect.height,dpr:window.devicePixelRatio,
      safeInsetTop:parseFloat(css.paddingTop),safeInsetBottom:parseFloat(css.paddingBottom),
      safeInsetLeft:parseFloat(css.paddingLeft),safeInsetRight:parseFloat(css.paddingRight)}
  }
  onResize(cb:(metrics:ViewportMetrics)=>void){this.rerender=cb;this.resize()}
  private resize=()=>{
    const m=this.getViewport()
    const w=m.windowWidth-m.safeInsetLeft-m.safeInsetRight
    const h=m.windowHeight-m.safeInsetTop-m.safeInsetBottom
    this.portrait=w<h&&window.innerWidth<=900
    if(!this.portrait)this.turned=false
    this.theater.classList.toggle('turned',this.turned)
    const k=this.turned?Math.min(h/1920,w/1080):Math.min(w/1920,h/1080)
    this.stage.style.width=1920*k+'px';this.stage.style.height=1080*k+'px'
    this.rerender?.(m)
  }
  point(e:{clientX:number;clientY:number}):[number,number]{
    const r=this.canvas.getBoundingClientRect()
    const u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height
    return this.turned?[v*1920,(1-u)*1080]:[u*1920,v*1080]
  }
  async expand(){
    if(this.turned){this.turned=false;this.resize();return}
    if(document.fullscreenElement){await document.exitFullscreen();return}
    if(this.portrait){this.turned=true;this.resize();return}
    if(!this.theater.requestFullscreen)throw Error('当前浏览器未开放全屏')
    await this.theater.requestFullscreen()
  }
  reveal(){document.getElementById('splash')!.classList.add('ready')}
  wash(url?:string){
    if(url&&url!==this.asset){
      this.theater.style.setProperty('--wash','url("'+url+'")');this.asset=url
    }
  }
  resolveAssetUrl(path:string){return path.replace(/\.(jpg|png)$/i,'.webp')}
  getStorage(key:string){return localStorage.getItem(key)}
  setStorage(key:string,value:string){localStorage.setItem(key,value)}
  speak(text:string){if(this.caption.textContent!==text)this.caption.textContent=text}
  controls(zones:Zone[],select:(id:string)=>void) {
    const signature=zones.map(z=>z.id+z.label+z.locked).join('|')
    if(signature===this.last)return
    this.last=signature
    this.nav.replaceChildren(...zones.map(z=>{
      const el=document.createElement('button')
      el.type='button';el.textContent=z.label;el.disabled=z.locked;el.dataset.key=z.id;el.tabIndex=-1
      el.addEventListener('click',()=>select(z.id))
      return el
    }))
  }
  visibility(hidden:boolean){
    if(this.media&&this.ready){
      if(hidden)this.media.pause()
      else void this.media.play().catch(()=>this.skipClip())
    }
  }
  get clipBuffering(){return !!this.media&&!this.ready}
  hasVideo(url:string){return location.protocol==='file:'||this.videoBlobs.has(url)||this.videoFailed.has(url)}
  preloadVideo(url?:string):Promise<void>{
    if(!url||location.protocol==='file:'||this.videoBlobs.has(url)||this.videoFailed.has(url))return Promise.resolve()
    const pending=this.videoLoading.get(url)
    if(pending)return pending
    const task=fetch(url).then(async r=>{
      if(!r.ok)throw Error('missing video')
      const blob=await r.blob()
      if(this.videoBlobs.size>=3){
        const oldest=this.videoBlobs.keys().next().value!
        URL.revokeObjectURL(this.videoBlobs.get(oldest)!)
        this.videoBlobs.delete(oldest)
      }
      this.videoBlobs.set(url,URL.createObjectURL(blob))
    }).catch(()=>{this.videoFailed.add(url)}).finally(()=>{this.videoLoading.delete(url)})
    this.videoLoading.set(url,task)
    return task
  }
  playFullscreenVideoCG(url:string,_skippable=true){return this.clip(url,0,Infinity)}
  clip(url:string,from:number,to:number):Promise<void>{
    this.skipClip()
    return new Promise(resolve=>{
      const vid=this.media=document.createElement('video')
      this.until=to;this.ready=false
      vid.playsInline=true;vid.muted=true;vid.preload='auto'
      let startup=window.setTimeout(()=>this.skipClip(),4800)
      const finish=this.closeVideo=()=>{
        if(this.media!==vid)return
        this.closeVideo=undefined;this.media=undefined;this.ready=false
        clearTimeout(startup)
        vid.onerror=vid.onloadedmetadata=vid.onseeked=vid.onended=vid.ontimeupdate=null
        vid.pause();vid.removeAttribute('src');vid.load();resolve()
      }
      const watch=()=>{
        clearTimeout(startup)
        if(this.media!==vid)return
        startup=window.setTimeout(()=>{
          if(document.hidden)watch()
          else finish()
        },3400)
      }
      const start=()=>{
        if(this.media!==vid||this.ready)return
        this.ready=true
        void vid.play().then(watch,finish)
      }
      vid.onerror=vid.onended=finish
      vid.onloadedmetadata=()=>{
        if(vid.duration<=from){finish();return}
        if(from>0){vid.onseeked=start;vid.currentTime=from}else start()
      }
      vid.ontimeupdate=()=>{if(vid.currentTime>=to)finish();else if(this.ready)watch()}
      vid.src=this.videoBlobs.get(url)||url
    })
  }
  skipClip(){this.closeVideo?.()}
  paintClip(c:CanvasRenderingContext2D){
    const el=this.media
    if(!el||!this.ready||el.readyState<2)return
    if(el.currentTime>=this.until){this.skipClip();return}
    c.drawImage(el,0,0,1920,1080)
  }
  transferCode(mark?:Bookmark):Promise<Bookmark|undefined> {
    const dlg=this.transfer,area=dlg.querySelector('textarea')!
    const exporting=!!mark
    dlg.querySelector('h2')!.textContent=exporting?'导出存档码':'导入存档码'
    dlg.querySelector('p')!.textContent=exporting?'只记录这局的选择与阅读位置。复制后可在同版本网页中继续。':'粘贴同版本的存档码。读取成功后，当前自动存档将更新。'
    dlg.querySelector('.primary')!.textContent=exporting?'复制':'读取'
    area.readOnly=exporting
    area.value=exporting?'W1704-'+btoa(JSON.stringify(mark)):''
    dlg.returnValue=''
    dlg.showModal();area.focus();area.select()
    return new Promise((resolve,reject)=>{
      dlg.onclose=async()=>{
        if(dlg.returnValue!=='ok'){resolve(undefined);return}
        if(exporting){
          try{
            await navigator.clipboard.writeText(area.value);resolve(mark)
          }catch{reject(Error('无法自动复制。可再次打开，长按或按 ⌘/Ctrl+C 复制。'))}
        }else try{
          const code=area.value.trim().replace(/\s+/g,'')
          if(!code.startsWith('W1704-'))throw Error()
          resolve(JSON.parse(atob(code.slice(6))))
        }catch{reject(Error('存档码格式不正确'))}
      }
    })
  }
}
