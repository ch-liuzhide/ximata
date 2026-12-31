import {ScriptVM} from './script-vm'
import type {GameContent} from './content'
import type {PromptTagOption, ScriptNode} from './types'
import type {SpeakerId} from './constants'

export interface PageRecord {
  key: string
  node: string
  speaker: SpeakerId
  text: string
  day: string
  place: string
  selection?: string
  choiceCount: number
}
export interface Bookmark {
  version: string
  id: string
  page: number
  choices: string
  saved: number
}
export interface Option {
  label:string
  hint?:string
  preview?:string
  lock?:string
  next:string
}
export interface LookaheadStep {
  node:ScriptNode
  previous?:ScriptNode
  lineId:string
  text:string
  speaker:SpeakerId
  distance:number
}

// Replay the exact decisions to restore the VM. No external save can supply
// flags, statistics, dialogue or an unconditional jump to a hidden branch.
export class Story {
  readonly vm:ScriptVM
  readonly pages:PageRecord[]=[]
  private decisions=''
  private entry!: ScriptNode
  private response?: PromptTagOption
  private scene=''
  private readonly index = new Map<string,ScriptNode>()
  private readonly startIds = new Set<string>()

  constructor(readonly game:GameContent){
    this.vm=new ScriptVM(game.manifest,game.chapters)
    for(const ch of game.chapters)for(const node of ch.nodes){
      this.index.set(node.id,node)
      if(node.anchors?.bg)this.startIds.add(node.id)
    }
    this.vm.reset()
    this.record()
  }

  get current(){return this.pages[this.pages.length-1]}
  get previous(){const id=this.pages.at(-2)?.node;return id?this.index.get(id):undefined}
  get node(){return this.vm.getCurrentNode()}
  get reply(){return this.response}
  get state(){return this.vm.getState()}
  get options():Option[]{
    if(this.response)return []
    const node=this.node
    if(node.promptChallenge)return node.promptChallenge.tags.map(t=>({
      label:t.label,preview:t.preview,next:t.next
    }))
    return (node.choices || []).map(c=>{
      const check=this.vm.evaluateCondition(c.condition)
      return {
        label:c.label,next:c.next,hint:c.tag,
        lock:c.disabled?c.tag||'此刻无法选择':check.ok?undefined:
          [c.tag,check.reason||'暂不可选'].filter(Boolean).join(' · ')
      }
    })
  }

  private record(){
    const node=this.node
    const scene=this.game.sceneByNode[node.id]
    if(scene!==this.scene||this.startIds.has(node.id)){this.scene=scene;this.entry=node}
    const line=this.state.backlog.at(-1)!
    this.pages.push({
      key:line.nodeId,node:node.id,text:line.text,speaker:line.speaker,
      day:node.countdown||this.entry.countdown||this.current?.day||'',
      place:node.location||this.entry.location||'',
      choiceCount:this.decisions.length
    })
  }

  // A prompt reply is a separate readable page. Its effects are settled on
  // selection. Only the next advance enters the tag's destination.
  step(index?:number):boolean{
    const n=this.node
    if(index!==undefined){
      if(this.response||!Number.isInteger(index)||index<0||index>2)return false
      const choice=n.choices?.[index],tag=n.promptChallenge?.tags[index]
      if(choice){
        if(!this.vm.selectChoice(choice))return false
      }else if(tag){
        this.vm.applyPromptTag(tag)
        this.response=tag
      }else return false
      this.current.selection=choice?.label||tag?.label
      this.decisions+=String(index+1)
    }else if(this.response){
      this.vm.finishPromptTagTransition(this.response.next)
      this.response=undefined
    }else if(n.next&&!n.promptChallenge&&!n.choices&&!n.endingId){
      this.vm.advanceLinear()
    }else return false
    this.record()
    return true
  }

  mark(page=this.pages.length-1, saved=Date.now()):Bookmark{
    const record=this.pages[page]
    return {version:this.game.manifest.version,id:record.key,page,choices:this.decisions.slice(0,record.choiceCount),saved}
  }
  static valid(game:GameContent,v:unknown): v is Bookmark {
    const p=v as Bookmark
    return !!p&&typeof p==='object'&&p.version===game.manifest.version&&
      typeof p.id==='string'&&p.id.length<160&&
      Number.isSafeInteger(p.page)&&p.page>=0&&p.page<=Object.keys(game.sceneByNode).length*2&&
      typeof p.choices==='string'&&p.choices.length<=1024&&/^[123]*$/.test(p.choices)&&
      Number.isSafeInteger(p.saved)&&p.saved>=0&&p.saved<8.64e15
  }
  static restore(game:GameContent,b:Bookmark):Story{
    if(!Story.valid(game,b))throw Error('存档版本或格式不符')
    const next=new Story(game)
    let pos=0
    for(let i=0;i<b.page;i++){
      const choosing=!next.reply&&(next.node.choices||next.node.promptChallenge)
      const choice=choosing ? Number(b.choices[pos++])-1:undefined
      if(!next.step(choice))throw Error('此存档无法到达原来的选择')
    }
    if(pos!==b.choices.length||next.current.key!==b.id)throw Error('存档和当前剧本不匹配')
    return next
  }
  lookahead(maxSteps=5,maxItems=16):LookaheadStep[]{
    type Cursor={node:ScriptNode;prev?:ScriptNode;reply?:PromptTagOption;dist:number}
    const flagSet=new Set(this.state.flags)
    const queue:Cursor[]=[{node:this.node,prev:this.previous,reply:this.response,dist:0}]
    const seen=new Set<string>([this.current.key])
    const found:LookaheadStep[]=[]
    const push=(node:ScriptNode|undefined,prev:ScriptNode|undefined,dist:number,reply?:PromptTagOption)=>{
      if(!node||found.length>=maxItems||dist>maxSteps)return
      const lineId=reply?node.id+'#'+reply.tagId:node.id
      if(seen.has(lineId))return
      seen.add(lineId)
      found.push({
        node,previous:prev,lineId,
        text:reply?reply.replyText:node.text,
        speaker:reply?reply.replySpeaker:node.speaker,
        distance:dist
      })
      if(dist<maxSteps)queue.push({node,prev,reply,dist})
    }
    for(const item of queue){
      if(found.length>=maxItems)break
      const {node,prev,reply,dist}=item
      if(dist>=maxSteps)continue
      if(reply){
        push(this.index.get(reply.next),node,dist+1)
        continue
      }
      if(node.promptChallenge){
        for(const tag of node.promptChallenge.tags)push(node,prev,dist+1,tag)
        continue
      }
      if(node.choices?.length){
        const choices=dist===0
          ?node.choices.filter(c=>!c.disabled&&this.vm.evaluateCondition(c.condition).ok)
          :node.choices.filter(c=>!c.disabled)
        for(const c of choices)push(this.index.get(c.next),node,dist+1)
        continue
      }
      if(node.endingId||!node.next)continue
      if(node.nextIf?.length){
        const matched=node.nextIf.find(r=>{
          const need=r.atLeast??r.flags.length
          return r.flags.filter(f=>flagSet.has(f)).length>=need
        })
        if(matched)push(this.index.get(matched.next),node,dist+1)
        else push(this.index.get(node.next),node,dist+1)
        if(dist>0){
          for(const r of node.nextIf)push(this.index.get(r.next),node,dist+1)
          push(this.index.get(node.next),node,dist+1)
        }
      }else push(this.index.get(node.next),node,dist+1)
    }
    return found
  }
  nearby(limit=5):ScriptNode[]{
    return this.lookahead(limit,limit).map(s=>s.node)
  }
}
