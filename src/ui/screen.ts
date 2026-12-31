import type {Frame, GameContent} from '../core/content'
import type {Saves} from '../core/saves'
import type {Story} from '../core/story'
import type {Hotspots, ImageGetter, Pen} from './ink'

export type Mode='title'|'story'|'ending'
export type Layer='settings'|'save'|'load'|'album'|'history'|'heart'|'status'|'help'|'pause'
export type AlbumTab='pictures'|'endings'|'music'
export interface Screen {
  game:GameContent
  saves:Saves
  mode:Mode
  story:Story
  frame:Frame
  layer:Layer|null
  tab:AlbumTab
  index:number
  viewer?:string
  inspection?:number
  recalled?:Frame
  track?:string
  confirm?:{title:string;body:string;yes:string}
  toast:string
  toastEnd:number
  elapsed:number
  time:number
  visible:number
  full:boolean
  fullscreen:boolean
  running:boolean
  auto:boolean
  skip:boolean
  hidden:boolean
  clip:boolean
  loading:boolean
  voicePlaying:boolean
  voiceTime?:number
  prevPageRead:boolean
  lockedHint?:string
  small:boolean
}
export interface Surface {
  c:Pen
  hot:Hotspots
  get:ImageGetter
  missing?:(url:string)=>boolean
  v:Screen
}
// Both the art and the location badge must change on the same typed word.
export function revealPending(v:Screen){
  const {shot,text}=v.frame, cue=shot.reveal
  if(!cue||v.hidden||v.full||v.mode!=='story')return false
  if(cue.timer)return v.saves.prefs.motion&&v.elapsed<cue.timer
  const at=text.indexOf(cue.after)
  return at>=0&&v.visible<=[...text.slice(0,at+cue.after.length)].length
}
export function character(v:Screen,id=v.frame.speaker,node=v.frame.node.id){
  const person=v.game.manifest.characters[id]
  const names=v.game.shots.names?.[id]
  if(!names)return person
  const {direction,sceneByNode}=v.game
  const cues=direction.nodes[node]?.moods||direction.scenes[sceneByNode[node]]?.moods
  const role=cues?.[id]?.split('_')[0]
  return role&&names[role]?{...person,displayName:names[role]}:person
}
// Keep the scene name in the manuscript. Do not print a production code,
// camera distance or a second cutaway label in the player's location badge.
export function displayPlace(place:string){
  return place.replace(/^过场\s*·\s*/,'')
    .replace(/（(?:过场|空手私约|午休群聊|[A-Z]\d+续?)）/g,'')
    .replace(/(?:双人|独处)?近景(?:独处)?$/,'').replace(/与两人$/,'')
    .replace(/\s*·\s*(?:左耳|右耳|耳机|左屏原版|主屏|镜头前|桌麦)$/,'')
    .trim()
}
export function colorOf(v:Screen,id=v.frame.speaker) {
  const hex=character(v,id)?.color||'#ffbcab'
  if(!/^#[a-f0-9]{6}$/i.test(hex))return '#ffbcab'
  return '#'+[1,3,5].map(offset=>Math.round(144+parseInt(hex.slice(offset,offset+2),16)*.435).toString(16)).join('')
}
export const thought=(v:Screen)=>{
  const reply=v.story.reply
  return reply?reply.replyThink?{surface:reply.replyThink,deep:''}:undefined:v.frame.node.think
}
export const pageSize=(v:Screen)=>v.tab==='pictures'?6:v.tab==='endings'?8:10
export const pad=(n:number)=>String(n).padStart(2,'0')
export function dateString(time:number){
  const d=new Date(time)
  return pad(d.getMonth()+1)+' / '+pad(d.getDate())+'   '+pad(d.getHours())+':'+pad(d.getMinutes())
}
export function latestChoice(v:Screen){
  for(let i=v.story.pages.length-2;i>=0;i--)if(v.story.pages[i].selection)return i
  return -1
}
