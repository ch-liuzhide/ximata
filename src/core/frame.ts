import type {SpeakerId} from './constants'
import type {Blocking, Frame, GameContent, Sprite} from './content'
import type {ScriptNode} from './types'
import type {Story,PageRecord} from './story'

// Assemble a single shot from manuscript, persistent scene direction and
// beat-specific overrides. Only a staged cast may cross onto the room layer.
function costume(game:GameContent,id:SpeakerId,hint?:string):Sprite|undefined {
  let actor=id.replaceAll('-','_')
  if(actor==='cafe_staff'){
    const [staff,action]=hint?.split('_')||[]
    actor=staff==='lin'?'cafe_lin':'cafe_zhou'
    hint=action
  }
  const mood=hint && (game.direction.emotions[id]?.[hint] || hint)
  return (mood && game.sprites[actor+'_'+mood]) || game.sprites[actor+'_base']
}

export function resolveFrame(game:GameContent,node:ScriptNode,flags:readonly string[],
  page:Pick<PageRecord,'place'|'day'|'key'|'speaker'|'text'>={place:node.location||'',day:node.countdown||'',key:node.id,speaker:node.speaker,text:node.text},
  previous?:ScriptNode):Frame {
  const scene=game.sceneByNode[node.id]
  const {key:lineId,speaker,text,place,day:date}=page
  let shot=game.shots.nodes[node.id] || {}
  // At a join some invitees may already be sitting beside the host. Work
  // on this frame only so a replay down the other path still has its cues.
  const seated=previous&&shot.enter?.seatedFrom?.[previous.id]
  if(seated&&shot.enter){
    const enter={...shot.enter,actors:shot.enter.actors.filter(id=>!seated.includes(id))}
    const signal=shot.signal&&{...shot.signal,lights:shot.signal.lights.filter(id=>!seated.includes(id))}
    shot={...shot,enter,signal}
  }
  const blocking:Blocking={...game.direction.scenes[scene],...game.direction.nodes[node.id]}
  const sold=blocking.saleBg && flags.includes(game.shots.rentalFlag)
  const base=(sold && blocking.saleBg)||blocking.bg||game.scenes[scene].bg
  const cg=(sold && blocking.saleCg)||node.anchors?.cg||(shot.hold?previous?.anchors?.cg:undefined)
  const plate=(cg && game.manifest.cutaways?.[cg]?.plate)||shot.plate||base
  const cutaway=!!(blocking.cutaway||node.location?.startsWith('过场 · '))
  const desk=!!((node.desk||node.omni)&&!cg&&!cutaway&&!blocking.inset&&blocking.desk!==false)
  const location=(!cg&&!cutaway&&!desk&&(shot.place||game.shots.places?.[plate]))||place
  const actors:Frame['actors']=[]
  if(!cg && blocking.mode!=='empty' && !shot.plate){
    const cast=blocking.cast||node.stageCast||[]
    for(const id of cast){
      if(desk&&!node.omni?.away?.includes(id))continue
      const active=speaker===id
      const art=costume(game,id,blocking.moods?.[id] || (active ? node.anchors?.emotion : undefined))
      if(art)actors.push({id,active,art})
    }
  }
  const score=game.score
  const sound={...score.backgrounds[base],...score.scenes[scene]}
  if(node.anchors?.sfx)sound.sfx=node.anchors.sfx
  // A scored take can refine the manuscript's cue. Use the same take for
  // playback, history, and the timing of an action in the current shot.
  Object.assign(sound,score.nodes[node.id])
  if(lineId!==node.id){
    delete sound.sfx
    delete sound.layer
    delete sound.replay
    delete sound.fxDelay
    delete sound.voiceDelay
    delete sound.holds
    delete sound.lamp
    delete sound.fxGain
    delete sound.layerGain
    delete sound.layerDelay
    Object.assign(sound,score.nodes[lineId])
  }
  return {node,scene,lineId,speaker,text,blocking,plate,room:base,location,date,cg,actors,desk,shot,cutaway,
    sound,voice:game.voice[lineId]}
}

export const currentFrame=(story:Story)=>resolveFrame(story.game,story.node,story.state.flags,story.current,story.previous)

// The typewriter has two clocks. Silent beats follow the shot, spoken
// pauses follow the actual voice, including its lead-in or a missing track.
export function advanceText(frame:Frame,visible:number,dt:number,speed:number,elapsed:number,voiceTime?:number) {
  let next=visible+dt*(11+speed*.56)
  const hold=(marks:[string,number][]|undefined,cursor:number|undefined)=>{
    if(!marks||cursor===undefined)return
    for(const [mark,at] of marks){
      if(cursor>=at)continue
      const i=frame.text.indexOf(mark)
      if(i>=0)next=Math.min(next,[...frame.text.slice(0,i+mark.length)].length)
      break
    }
  }
  hold(frame.shot.beats,elapsed)
  hold(frame.sound.holds,voiceTime)
  return next
}

export function imagesFor(game:GameContent,f:Frame):string[] {
  const list=[game.backgrounds[f.plate],...f.actors.map(a=>a.art.file)]
  if(f.shot.foreground){
    const insert=game.manifest.cutaways?.[f.shot.foreground.key]
    if(insert)list.push(game.backgrounds[insert.plate])
  }
  if(f.blocking.inset)list.push(game.backgrounds[f.blocking.inset])
  const sheet=f.shot.page&&game.shots.pages?.[f.shot.page.id]
  if(sheet)list.push(game.backgrounds[sheet.plate])
  if(f.shot.reveal)list.push(game.backgrounds[f.shot.reveal.from])
  if(f.shot.reflection)list.push(game.backgrounds[f.shot.reflection.plate])
  if(f.shot.device?.photo)list.push(game.backgrounds[f.shot.device.photo.plate])
  const roll=f.shot.photos&&game.shots.photoSets?.[f.shot.photos]
  if(roll)for(const [id] of roll.pictures)list.push(game.backgrounds[id])
  if(f.shot.lcd)list.push(game.sprites[f.shot.lcd.sprite].file)
  return list.filter(Boolean)
}
