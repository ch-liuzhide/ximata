import type {IPlatformBridge} from '../platform/bridge'
import type {GameContent} from './content'
import {Story, type Bookmark} from './story'

export const options = {
  music:55,ambience:48,effects:62,voice:92,muted:false,motion:true,
  speed:40, autoDelay:45, panel:80, font:1
}
export type Preferences=typeof options
export type Bus='music'|'ambience'|'voice'|'effects'
export interface Slot {
  mark:Bookmark
  plate:string
  text:string
  day:string
  place:string
}
export const SLOT_COUNT=9
type Shelf={ends:Record<string,Bookmark>;gallery:Record<string,string>;songs:string[]}
const prefKey='ximata.preferences'
const clean=(v:unknown):v is string=>typeof v==='string'&&v.length<=512

// A display name can change without changing the bookmark or story version.
function previewText(game:GameContent,key:string){
  const [id,tag]=key.split('#')
  for(const chapter of game.chapters){
    const node=chapter.nodes.find(n=>n.id===id)
    if(node)return tag===undefined?node.text:node.promptChallenge?.tags.find(t=>t.tagId===tag)?.replyText
  }
}

export class Saves {
  readonly prefs:Preferences
  slots:Array<Slot|undefined>=[]
  readonly seen=new Set<string>()
  shelf:Shelf={ends:{},gallery:{},songs:[]}
  unavailable=false
  private dirty=false
  private readonly prefix:string
  constructor(readonly game:GameContent,private readonly bridge:Pick<IPlatformBridge,'getStorage'|'setStorage'>,reduced=false){
    this.prefix='ximata.story.'+game.manifest.version+'.'
    this.prefs={...options,motion:!reduced}
    const s=this.read(prefKey)
    if(s)for(const [k,def] of Object.entries(options)){
      const v=s[k]
      if(typeof def==='boolean'&&typeof v==='boolean')Object.assign(this.prefs,{[k]:v})
      if(typeof def==='number'&&Number.isFinite(v))Object.assign(this.prefs,{[k]:Math.max(0,Math.min(k==='font'?2:100,Math.round(v)))})
    }
    for(let i=0;i<=SLOT_COUNT;i++){
      const slot=this.read(this.prefix+i)
      if(slot&&Story.valid(game,slot.mark)&&[slot.text,slot.plate,slot.day,slot.place].every(clean)&&
         Object.hasOwn(game.backgrounds,slot.plate)){
        this.slots[i]={...slot,text:previewText(game,slot.mark.id)??slot.text}
      }
    }
    const seen=this.read(this.prefix+'read')
    if(Array.isArray(seen))for(const key of seen)if(clean(key)&&Object.hasOwn(game.sceneByNode,key.split('#')[0]))this.seen.add(key)
    const shelf=this.read(this.prefix+'album')
    if(shelf){
      for(const [key,value] of Object.entries(shelf.ends||{}))if(Object.hasOwn(game.manifest.endings,key)&&Story.valid(game,value))this.shelf.ends[key]=value
      for(const [key,value] of Object.entries(shelf.gallery||{}))if(Object.hasOwn(game.manifest.cutaways||{},key)&&clean(value))this.shelf.gallery[key]=value
      if(Array.isArray(shelf.songs))this.shelf.songs=shelf.songs.filter((k:unknown)=>clean(k)&&Object.hasOwn(game.score.music,k))
    }
  }
  private read(key:string) {
    try{return JSON.parse(this.bridge.getStorage(key)||'null')}catch{return null}
  }
  private write(key:string,data:unknown){
    try{this.bridge.setStorage(key,JSON.stringify(data));return true}
    catch{this.unavailable=true;return false}
  }
  put(slot:number,story:Story,plate:string){
    const {day,place,text}=story.current
    this.slots[slot]={day,place,text,plate,mark:story.mark()}
    return this.write(this.prefix+slot,this.slots[slot])
  }
  preferences(){this.write(prefKey,this.prefs)}
  unlock(song?:string,cg?:string,inscription=''){
    let update=false
    if(song&&!this.shelf.songs.includes(song)){this.shelf.songs.push(song);update=true}
    if(cg&&!Object.hasOwn(this.shelf.gallery,cg)){this.shelf.gallery[cg]=inscription;update=true}
    if(update)this.write(this.prefix+'album',this.shelf)
  }
  finish(story:Story){
    const end=story.node.endingId
    if(!end)return
    this.shelf.ends[end]=story.mark()
    this.write(this.prefix+'album',this.shelf)
  }
  remember(key:string){
    if(this.seen.has(key))return
    this.seen.add(key)
    this.dirty=true
    if(this.seen.size%24===0)this.flush()
  }
  flush(){
    if(this.dirty)this.dirty=!this.write(this.prefix+'read',[...this.seen])
  }
}
