import type {ChapterData, ScriptManifest, ScriptNode} from './types'
import type {SpeakerId} from './constants'

export interface Blocking {
  bg?: string
  saleBg?: string
  saleCg?: string
  mode?: 'stage' | 'empty' | 'remote'
  cast?: SpeakerId[]
  moods?: Record<string,string>
  portrait?: boolean
  close?: boolean
  desk?: boolean
  cutaway?: boolean
  inset?: string
  crop?: [number,number,number]
}
export interface Direction {
  scenes:Record<string,Blocking>
  nodes:Record<string,Blocking>
  emotions: Record<string,Record<string,string>>
}
export interface Sprite {
  file:string
  action?:{scale:number;gesture:[number,number]}
  paper?:[number,number][]
  eyes:[number,number]
  top:number
  bottom:number
}
export interface Device {
  view:'group'|'local'|'menu'|'rider'|'attachment'
  // Both views are the same still. Crop in 1920 × 1080 source pixels.
  photo?:{plate:string;crop:[number,number,number]}
  bedside?:boolean
  capture?:{from:string;text:string}
  heading:string
  time:string
  detail:string
  entries:[number,string,string][]
}
export interface ScreenOverlay {
  kind:'audit'|'interference'|'crt'|'starport'|'hangzhou'|'desk_left'|'desk_main'|'declaration'|'recommend'|'tablet'|'card'
  stage?:number
  title?:string
  badge?:string
  status?:string
  rows?:[string,string,string?][]
  lines?:string[]
  mark?:'alert'|'cross'|'shatter'|'paused'|'lock'|'stars'
}
export interface Shot {
  photos?:string
  screen?:ScreenOverlay
  // A detail enlarged by the simulated monitor. Ranges use source pixels.
  lcd?:{sprite:string;box:[number,number,number,number];shake?:boolean;crown?:[number,number,number,string]}
  scale?:number
  hand?:number
  // For a closer reading of the same pose, follow the hand or book rather
  // than the farthest point of the silhouette. Pixels in the source sprite.
  detail?:{actor:SpeakerId;point:[number,number]}
  // Cues use the actual displayed line. A completed line always shows
  // the final pose, including during history, skip and a restored save.
  enter?:{after:string;actors:SpeakerId[];seats?:SpeakerId[];knockAfter?:string;outAfter?:string;seatedFrom?:Record<string,SpeakerId[]>}
  leave?:{after:string;actors:SpeakerId[]}
  signal?:{lights:SpeakerId[];after?:string}
  reflection?:{plate:string;rect:[number,number,number,number];opacity:number}
  cards?:{cx:number;y:number;size:number;turned?:boolean;sketch?:'stool';sunset?:boolean;drop?:number}
  page?:{id:string;openAfter?:string;turnAt?:number;lift?:string|true}
  record?:{key:string;view?:'status'|'contacts'|'list'|'dim';labels?:string[];loop?:boolean
    contacts?:SpeakerId[];speakers?:'tilted'|'level'|[number,number]
    cursor?:[number,number][];voice?:boolean;playing?:boolean}
  sign?:{actor:SpeakerId;lines:string[];color?:string;after?:string
    erase?:{after:string;rows?:boolean};sketch?:'rain'}
  tabletop?:{actor:SpeakerId;tips:[number,number][]}
  place?:string
  // Silent stage business uses time from entry, including when audio is off.
  beats?:[string,number][]
  captionWidth?:number
  captionSide?:'right'
  // A hand-drawn mark can appear before its contents.
  pen?:{circleAfter?:string;writeAfter?:string|false}
  reveal?:{
    from:string;after:string
    timer?:number
    sleep?:{rect:[number,number,number,number];ends:[SpeakerId,number][];off:number}
    rise?:{outline:[number,number][];rim:[number,number][];distance:number;letters:number}
  }
  choiceBand?:'upper'
  foreground?:{key:string;x:number;y:number;scale:number;angle:number;edge:[number,number][]}
  device?:Device
  action?:{label:string;x:number;y:number;icon:'book'|'check'|'next'|'upload'|'mic'|'pen'|'eye'|'gift'|'clock'|'play'}
  hold?:boolean
  plate?:string
  video?:string
  from?:number
  to?:number
  effect?:'dawn'|'rice'|'boot'|'rain'|'wave'|'shutter'
  stage?:number
  caption?:string
  note?:string
}
export interface AudioCue {
  music?:string
  ambience?:string
  sfx?:string
  layer?:string
  gain?:number
  ambGain?:number
  fxGain?:number
  layerGain?:number
  layerDelay?:number
  fxDelay?:number
  voiceDelay?:number
  // Do not show the words after the marker until this point in the voice.
  // A manual tap always reveals the whole line immediately.
  holds?:[string,number][]
  lamp?:[number,number,string]
  replay?:boolean
}
export interface Score {
  music:Record<string,string>
  ambience:string[]
  effects:string[]
  backgrounds: Record<string,AudioCue>
  scenes: Record<string,AudioCue>
  nodes: Record<string,AudioCue>
  menu:string
  ending:Record<string,string>
  ui:Record<string,string>
}
export interface GameContent {
  manifest: ScriptManifest
  chapters: ChapterData[]
  sceneByNode: Record<string,string>
  scenes: Record<string,{title:string;bg:string}>
  backgrounds: Record<string,string>
  sprites: Record<string,Sprite>
  direction: Direction
  shots: {
    cover:string;subtitle:string;rentalFlag:string;lights:SpeakerId[];nodes:Record<string,Shot>
    edges?:Record<string,[number,number][]>
    indicators?:Record<string,[number,number,number]>
    pages?:Record<string,{plate:string;lines:[string,string,string]}>
    photoSets?:Record<string,{title:string;pictures:[string,string][]}>
    places?:Record<string,string>
    names?:Record<string,Record<string,string>>
  }
  score: Score
  voice: Record<string,string>
}
export interface Frame {
  node: ScriptNode
  lineId:string
  speaker:SpeakerId
  text:string
  scene:string
  plate:string
  room:string
  location:string
  date:string
  cg?:string
  shot:Shot
  blocking:Blocking
  actors: Array<{id:SpeakerId;art:Sprite;active:boolean}>
  desk:boolean
  cutaway:boolean
  sound:AudioCue
  voice?:string
}
