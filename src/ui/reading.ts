import {props} from './props'
import {enlarged,thumbnails} from './photos'
import {icon,type Icon} from './icons'
import {clamp, dot, fade, font, gold, H, ink, label, line, linear, panel, peach, pearl, star, W, white,
  wrap, type Pen} from './ink'
import {character,colorOf,displayPlace,revealPending,thought,type Surface} from './screen'
import type {Option} from '../core/story'

export function topBar(s:Surface){
  const {v,c,hot}=s,{frame:f}=v
  const pictured=f.cg||(f.shot.reveal?.from.startsWith('cg_')&&revealPending(v))
  if(!pictured||f.cutaway){
    const place=displayPlace(f.location)
    const date=f.cutaway?'故事另一边':f.date
    font(c,27,600)
    const dw=Math.min(328,c.measureText(date).width)
    font(c,26,500)
    const pw=Math.min(634,c.measureText(place).width)
    const w=dw+pw+(place?129:77)
    panel(c,43,33,w,62,31,'#10172ec9','#e8deee59',1.15)
    icon(c,f.cutaway?'spark':/[夜晚暮宵晨前]|凌晨/.test(date)?'moon':'sun',82,64,30,gold)
    label(c,date,111,66,27,gold,620,'left',dw)
    if(place){
      line(c,135+dw,51,135+dw,77,'#ffffff62',1)
      label(c,place,153+dw,66,26,white,500,'left',pw)
    }
  }
  const canSkip=(v.prevPageRead||v.skip)&&!v.story.options.length&&!f.node.endingId
  const actions:[string,string,string,Icon,boolean][]=[
    ['history','对话回顾','回顾  L','history',false],
    ['auto',v.auto?'停止自动阅读':'自动阅读',v.auto?'停止自动  A':'自动阅读  A',v.auto?'pause':'play',v.auto],
    ...(canSkip?[['skip',v.skip?'停止快进':'快进已读',v.skip?'停止快进  S':'快进已读  S','skip',v.skip] as [string,string,string,Icon,boolean]]:[]),
    ['pause','游戏菜单','菜单  Esc','menu',false]
  ]
  const slotW=v.small?78:62,pillH=v.small?74:62,padX=10
  const pillW=actions.length*slotW+padX*2
  const pillX=1877-pillW,pillY=v.small?27:33,cy=pillY+pillH/2
  panel(c,pillX,pillY,pillW,pillH,pillH/2,'#10172ec9','#e8deee54',1.15)
  let tip:[string,number]|undefined
  actions.forEach(([id,aria,hint,kind,active],i)=>{
    const sx=pillX+padX+i*slotW,cx=sx+slotW/2
    if(i===actions.length-1)line(c,sx,cy-14,sx,cy+14,'#ffffff38',1)
    const over=hot.add(id,aria,sx,pillY-4,slotW,pillH+8)
    if(over||active){
      dot(c,cx,cy,pillH*.39,over?'#fff3e8':active?'#ff9ca42b':'transparent',
        over?'#fff9f5':active?peach:'transparent',1.4)
    }
    icon(c,kind,cx,cy,v.small?34:28,over?ink:active?peach:white)
    if(over&&!v.small)tip=[hint,cx]
  })
  if(tip){
    const [text,cx]=tip
    font(c,22,560)
    const tw=c.measureText(text).width+34
    const tx=clamp(cx-tw/2,1200,1877-tw)
    panel(c,tx,pillY+pillH+10,tw,40,20,'#10152eeb','#ffe6cf59',1)
    label(c,text,tx+tw/2,pillY+pillH+31,22,pearl,560,'center')
  }
  if(f.node.metaEffect){
    const message=v.game.manifest.banners[f.node.metaEffect]
    if(message){
      const text=message.replace(/^\S+\s/,'')
      font(c,26,560)
      const width=clamp(c.measureText(text).width+108,345,1110)
      panel(c,960-width/2,112,width,60,17,'#30182fe6','#ff98a1bd',2)
      icon(c,'info',960-width/2+40,142,29,peach)
      label(c,text,980,143,26,white,560,'center',width-86)
    }
  }
}

export interface CueBadge {
  kind:'thought'|'channel'|'action'
  label:string
  rawText:string
  rawStart:number
  typed:boolean
}
export interface RichRun {
  kind:'speech'|'thought'|'action'
  chip:boolean
  text:string
  rawStart:number
  textWidth:number
  padX:number
  gapLeft:number
}
export interface RichRow {
  block?:'action'|'thought'
  runs:RichRun[]
  width:number
}
export interface TextBox {
  size:number
  rows:string[]
  offsets:number[]
  step:number
  top:number
  badge?:CueBadge
  richRows:RichRow[]
}
interface Atom {ch:string;raw:number;chip:boolean;kind:'speech'|'thought'|'action'}
type ParsedParagraph =
  | {kind:'plain';text:string;rawStart:number}
  | {kind:'block';blockKind:'action'|'thought';text:string;rawStart:number}
  | {kind:'mixed';atoms:Atom[]}
interface ParsedDialogue {
  badge?:CueBadge
  tone:'speech'|'thought'|'action'
  paragraphs:ParsedParagraph[]
}

const openPunct=/[（「『【《〈“‘(【\[]$/u
const closePunct=/^[，。！？、；：”’）】』」》〉…～,.!?:;)\]]/u
const thoughtTagRe=/^(?:心里|独白|内心|心想|暗想|自言自语)$/u
const channelTagRe=/^(?:(?:左|右|双)?耳(?:机)?(?:里|中)?(?:，群语音)?|电话里?|手机(?:上|里)?|回信|私信|语音(?:条|消息)?|群语音|群消息|发消息|消息|回复|邮件|录音里?|重播|(?:对着|凑近|打开)?桌麦|隔着屏幕|通话中?|免提|扬声器|(?:主|副)?屏幕?里?)$/u

export function parseDialogue(text:string,speaker='',limit=1642):ParsedDialogue|null{
  if(!text.includes('（'))return null
  const chars=[...text]
  let endIdx=chars.length-1
  while(endIdx>0&&/\s/u.test(chars[endIdx]))endIdx--
  const closeIdx=chars.indexOf('）')
  let badge:CueBadge|undefined
  let tone:'speech'|'thought'|'action'='speech'
  let bodyStart=0,bodyEnd=chars.length
  if(chars[0]==='（'&&closeIdx===endIdx){
    const nonPlayer=!!speaker&&speaker!=='player'
    badge=nonPlayer?{kind:'action',label:'无声动作',rawText:'',rawStart:0,typed:false}:
      {kind:'thought',label:'心声',rawText:'',rawStart:0,typed:false}
    tone=nonPlayer?'action':'thought'
    bodyStart=1;bodyEnd=closeIdx
  }else if(chars[0]==='（'&&closeIdx>1&&closeIdx<=15&&(limit>=900||closeIdx<=7)){
    const tag=chars.slice(1,closeIdx).join('')
    if(!/[。！？\n]/u.test(tag)){
      let next=closeIdx+1
      while(next<chars.length&&(chars[next]===' '||chars[next]==='\t'))next++
      if(chars[next]==='\n')next++
      if(next<chars.length&&chars.slice(next).some(ch=>!/\s/u.test(ch))){
        if(thoughtTagRe.test(tag)){
          badge={kind:'thought',label:tag==='自言自语'?'低语':'心声',rawText:tag,rawStart:1,typed:false}
          tone=tag==='自言自语'?'speech':'thought'
        }else if(closeIdx<=11&&channelTagRe.test(tag)){
          badge={kind:'channel',label:tag,rawText:tag,rawStart:1,typed:false}
        }else{
          badge={kind:'action',label:tag,rawText:tag,rawStart:1,typed:true}
        }
        bodyStart=next
      }
    }
  }
  const paragraphs:ParsedParagraph[]=[]
  let pStart=bodyStart,inParen=false
  for(let idx=bodyStart;idx<=bodyEnd;idx++){
    if(idx<bodyEnd&&chars[idx]!=='\n')continue
    const pEnd=idx
    const slice=chars.slice(pStart,pEnd)
    let ts=pStart,te=pEnd
    while(ts<te&&chars[ts]===' ')ts++
    while(te>ts&&chars[te-1]===' ')te--
    const trimmed=chars.slice(ts,te)
    if(!inParen&&trimmed.length>=2&&trimmed[0]==='（'&&trimmed.at(-1)==='）'&&trimmed.indexOf('）')===trimmed.length-1){
      paragraphs.push({kind:'block',blockKind:'action',text:trimmed.slice(1,-1).join(''),rawStart:ts+1})
    }else if(!inParen&&!slice.includes('（')&&!slice.includes('）')){
      const sliceText=slice.join('')
      if(tone==='thought'||tone==='action')paragraphs.push({kind:'block',blockKind:tone,text:sliceText,rawStart:pStart})
      else paragraphs.push({kind:'plain',text:sliceText,rawStart:pStart})
    }else{
      const atoms:Atom[]=[]
      for(let k=pStart;k<pEnd;k++){
        const ch=chars[k]
        if(ch==='（'){inParen=true;continue}
        if(ch==='）'){inParen=false;continue}
        atoms.push({ch,raw:k,chip:inParen,kind:inParen?'action':tone==='thought'?'thought':'speech'})
      }
      if(atoms.length&&atoms.every(a=>a.chip)){
        paragraphs.push({kind:'block',blockKind:'action',text:atoms.map(a=>a.ch).join(''),rawStart:atoms[0].raw})
      }else paragraphs.push({kind:'mixed',atoms})
    }
    pStart=idx+1
  }
  return {badge,tone,paragraphs}
}

export function formatHistoryText(text:string,speaker=''):{
  badge?:CueBadge
  clean:string
  kinds:('speech'|'thought'|'action')[]
}{
  const parsed=parseDialogue(text,speaker,1137)
  if(!parsed)return {clean:text,kinds:[...text].map(()=>'speech')}
  const out:string[]=[],kinds:('speech'|'thought'|'action')[]=[]
  parsed.paragraphs.forEach((p,pi)=>{
    if(pi>0){out.push('\n');kinds.push('speech')}
    if(p.kind==='plain'){
      for(const ch of p.text){out.push(ch);kinds.push('speech')}
    }else if(p.kind==='block'){
      for(const ch of p.text){out.push(ch);kinds.push(p.blockKind)}
    }else{
      for(const a of p.atoms){out.push(a.ch);kinds.push(a.kind)}
    }
  })
  return {badge:parsed.badge,clean:out.join(''),kinds}
}

const textCache=new Map<string,TextBox>()
function dialogueLines(c:Pen,text:string,limit:number){
  return text.split('\n').flatMap(paragraph=>{
    const rows=wrap(c,paragraph,limit)
    if(rows.length<2||c.measureText(rows.at(-1)!).width>limit*.42)return rows
    // Do not strand the last word below a full line. Prefer a sentence or
    // clause boundary, without disturbing authored breaks or adding a row.
    let tail=paragraph
    for(const line of rows.slice(0,-2))tail=tail.trimStart().slice(line.trimStart().length)
    tail=tail.trim()
    const width=c.measureText(tail).width
    let best=Infinity,parts:string[]|undefined
    for(const match of tail.matchAll(/[。！？…；，、：][」』”）】》]*/gu)){
      const pos=match.index!+match[0].length
      const left=tail.slice(0,pos),right=tail.slice(pos).trimStart()
      const w=c.measureText(left).width
      if(w>limit)break
      if(w<width*.43||w>width*.74||/^[，。！？…；、：]/u.test(right))continue
      const score=Math.abs(w/width-.57)+(/[，、：]/u.test(match[0])?.064:0)
      if(score<best&&c.measureText(right).width<=limit){best=score;parts=[left,right]}
    }
    if(!parts)parts=wrap(c,tail,Math.min(limit,Math.ceil(width*.63)))
    return parts.length===2?[...rows.slice(0,-2),...parts]:rows
  })
}

function wrapMixedAtoms(c:Pen,atoms:Atom[],size:number,limit:number):RichRow[]{
  if(!atoms.length)return [{runs:[],width:0}]
  const chipSize=Math.max(26,size-3)
  const buildRow=(start:number,stop:number):RichRow=>{
    let end=stop
    while(end>start&&atoms[end-1].ch===' ')end--
    const runs:RichRun[]=[]
    let i=start
    while(i<end){
      let j=i+1
      while(j<end&&atoms[j].chip===atoms[i].chip&&atoms[j].kind===atoms[i].kind)j++
      const slice=atoms.slice(i,j)
      const text=slice.map(a=>a.ch).join('')
      if(atoms[i].chip)font(c,chipSize,500);else font(c,size,500)
      const textWidth=c.measureText(text).width
      const padX=atoms[i].chip?10:0
      const gapLeft=runs.length>0&&(atoms[i].chip||runs.at(-1)!.chip)?5:0
      runs.push({kind:atoms[i].kind,chip:atoms[i].chip,text,rawStart:atoms[i].raw,textWidth,padX,gapLeft})
      i=j
    }
    const width=runs.reduce((sum,r)=>sum+r.gapLeft+r.padX*2+r.textWidth,0)
    return {runs,width}
  }
  const rows:RichRow[]=[]
  let start=0
  while(start<atoms.length){
    let left=start+1,right=atoms.length
    while(left<right){
      const mid=Math.ceil((left+right)/2)
      if(buildRow(start,mid).width>limit)right=mid-1
      else left=mid
    }
    let stop=left
    if(stop<atoms.length){
      if(/[a-zA-Z0-9]/.test(atoms[stop].ch)&&/[a-zA-Z0-9]/.test(atoms[stop-1].ch)){
        let end=stop
        while(end>start&&/[a-zA-Z0-9]/.test(atoms[end-1].ch))end--
        if(end>start+2)stop=end
      }
      while(stop>start+1&&(openPunct.test(atoms[stop-1].ch)||closePunct.test(atoms[stop].ch)))stop--
    }
    rows.push(buildRow(start,stop))
    start=stop
    while(start<atoms.length&&atoms[start].ch===' ')start++
  }
  return rows
}

function layoutParsed(c:Pen,parsed:ParsedDialogue,size:number,limit:number):RichRow[]{
  const out:RichRow[]=[]
  const indent=20
  for(const p of parsed.paragraphs){
    if(p.kind==='plain'){
      font(c,size,500)
      const lines=dialogueLines(c,p.text,limit)
      let cursor=0
      for(const rowText of lines){
        const idx=Math.max(cursor,p.text.indexOf(rowText,cursor))
        cursor=idx+rowText.length
        const rawStart=p.rawStart+[...p.text.slice(0,idx)].length
        const w=c.measureText(rowText).width
        out.push({runs:rowText?[{kind:'speech',chip:false,text:rowText,rawStart,textWidth:w,padX:0,gapLeft:0}]:[],width:w})
      }
    }else if(p.kind==='block'){
      const bSize=p.blockKind==='action'?Math.max(27,size-2):Math.max(28,size-1)
      font(c,bSize,480)
      const lines=dialogueLines(c,p.text,limit-indent)
      let cursor=0
      for(const rowText of lines){
        const idx=Math.max(cursor,p.text.indexOf(rowText,cursor))
        cursor=idx+rowText.length
        const rawStart=p.rawStart+[...p.text.slice(0,idx)].length
        const w=c.measureText(rowText).width
        out.push({block:p.blockKind,
          runs:rowText?[{kind:p.blockKind,chip:false,text:rowText,rawStart,textWidth:w,padX:0,gapLeft:0}]:[],
          width:indent+w})
      }
    }else{
      out.push(...wrapMixedAtoms(c,p.atoms,size,limit))
    }
  }
  return out
}

export function textLayout(c:Pen,text:string,fontSize:number,small:boolean,illustration=false,limit=1642,speaker=''):TextBox{
  const key=fontSize+'-'+small+'-'+illustration+'-'+limit+'-'+speaker+'-'+text
  const known=textCache.get(key)
  if(known)return known
  const parsed=parseDialogue(text,speaker,limit)
  let size=[34,39,46][fontSize]+(small?4:0)
  if(!parsed){
    let rows:string[]=[]
    for(;size>=30;size--){
      font(c,size,500)
      rows=dialogueLines(c,text,limit)
      if(rows.length<=4&&rows.length*size<168)break
    }
    const step=Math.min(64,Math.round(size*1.4))
    const top=illustration?967-step*rows.length:Math.min(842,996-step*rows.length)
    let cursor=0
    const offsets=rows.map(row=>{
      const start=Math.max(cursor,text.indexOf(row,cursor))
      cursor=start+row.length
      return [...text.slice(0,start)].length
    })
    font(c,size,500)
    const richRows:RichRow[]=rows.map((row,i)=>{
      const w=c.measureText(row).width
      return {runs:row?[{kind:'speech',chip:false,text:row,rawStart:offsets[i],textWidth:w,padX:0,gapLeft:0}]:[],width:w}
    })
    const item:TextBox={size,rows,offsets,step,top,richRows}
    if(textCache.size>512)textCache.clear()
    textCache.set(key,item)
    return item
  }
  let richRows:RichRow[]=[]
  for(;size>=30;size--){
    richRows=layoutParsed(c,parsed,size,limit)
    if(richRows.length<=4&&richRows.length*size<168)break
  }
  const step=Math.min(64,Math.round(size*1.4))
  const top=illustration?967-step*richRows.length:Math.min(842,996-step*richRows.length)
  const rows=richRows.map(r=>r.runs.map(u=>u.text).join(''))
  const offsets=richRows.map(r=>r.runs[0]?.rawStart??0)
  const item:TextBox={size,rows,offsets,step,top,badge:parsed.badge,richRows}
  if(textCache.size>512)textCache.clear()
  textCache.set(key,item)
  return item
}

function words(s:Surface,box:TextBox){
  const {c,v}=s,{frame:f}=v
  const {size,step,richRows,top,badge}=box
  const name=character(v)?.displayName||''
  const showName=f.speaker!=='narrator'
  const tint=showName?colorOf(v):gold
  const p=v.saves.prefs
  c.save()
  const depth=.5+p.panel*.0048
  const shade=(alpha:number)=>'rgba(12,16,38,'+clamp(depth*alpha)+')'
  const hasVoice=!!f.voice||!!f.sound.replay
  const captionOnly=f.cg&&!showName&&!hasVoice&&!thought(v)&&!badge
  const startY=top-(captionOnly?61:f.cg?117:143)
  const anchor=(top-(captionOnly?-6:28)-startY)/(H-startY)
  const aside=f.shot.captionWidth
  const l=aside?(f.shot.captionSide==='right'?W-aside-131:91):139
  if(aside){
    // Keep the opposite side of the illustration lit down to the toolbar.
    c.save()
    const r=aside*.5+209
    const x=l+aside*.5,y=top+(967-top)*.65
    c.translate(x,y)
    c.scale(1,(967-top+116)/r)
    const under=c.createRadialGradient(0,0,0,0,0,r)
    under.addColorStop(0,shade(1.09))
    under.addColorStop(.72,shade(.94))
    under.addColorStop(1,shade(0))
    fade(c,-r,-r,r*2,r*2,under)
    c.restore()
    fade(c,0,944,W,136,linear(c,0,944,0,H,shade(0),[.6,shade(.89)],shade(1.14)))
  }else{
    fade(c,0,startY,W,H-startY,linear(c,0,startY,0,H,
      '#10132a00',[anchor*.48,shade(.26)],[anchor,shade(.87)],[(anchor+1)/2,shade(1.04)],shade(1.16)))
  }
  const n=showName?name:''
  font(c,35,670)
  const len=c.measureText(n).width
  star(c,l-25,captionOnly?top+step*.5+7:top-14,captionOnly?8:11,tint)
  let end=l
  if(n){
    c.shadowColor='#101226aa';c.shadowBlur=9;c.shadowOffsetY=1
    label(c,n,l,top-13,35,tint,670)
    c.shadowColor='transparent'
    end=l+len+18
  }
  if(hasVoice){
    const over=s.hot.add('voice',f.voice?'重听本句':'重听现场声',end-2,top-50,69,68)
    const led=f.sound.lamp,t=v.voiceTime
    if(led&&t!==undefined&&t>=led[0]&&t<led[1]){
      c.save()
      c.shadowColor=led[2];c.shadowBlur=17
      dot(c,end+25,top-14,10,led[2],white,1.4)
      c.restore()
    }else if(v.voicePlaying&&!(t!==undefined&&t<0)){
      for(let i=0;i<5;i++){
        const a=p.motion?Math.abs(Math.sin(v.time*8+i*.88)):.44
        const y=(i%2?8:3)+a*9
        line(c,end+12+i*7,top-15-y,end+12+i*7,top-15+y,over?white:tint,3.6)
      }
    }else if(v.voicePlaying){
      for(let i=0;i<3;i++){
        const r=p.motion?3.6+Math.sin(v.time*6-i*1.25):3.6
        dot(c,end+12+i*13,top-14,r,over?white:tint)
      }
    }else icon(c,'replay',end+25,top-14,34,over?white:tint)
    end+=68
  }
  const heart=!!thought(v)
  const u=aside?l+aside:heart?1573:1808
  if(badge){
    font(c,22,560)
    const bw=Math.ceil(c.measureText(badge.label).width)+46,bh=36,bx=end+2,by=top-15
    if(bx+bw<=u-20){
      const [bg,edge,fg,mark]=badge.kind==='thought'?['#20264ae3','#aebef08c','#dce6ff','#c5d4ff']:
        badge.kind==='channel'?['#152d3be3','#7be0c38c','#cdfaf0','#7ef2c9']:
        ['#26223ee3','#f0c48a88','#f4e4cd','#f3c68b']
      panel(c,bx,by-bh/2,bw,bh,18,bg,edge,1.25)
      if(badge.kind==='thought')star(c,bx+18,by,6.5,mark)
      else dot(c,bx+18,by,4.5,mark)
      const letters=[...badge.label]
      const shown=badge.typed&&!v.full?letters.slice(0,clamp(Math.floor(v.visible-badge.rawStart),0,letters.length)).join(''):badge.label
      label(c,shown,bx+31,by+1,22,fg,560)
      end=bx+bw+14
    }
  }
  if(!captionOnly&&end<u-8)line(c,end,top-15,u,top-15,linear(c,end,0,u,0,tint+'bf',tint+'21','#ffd8cc4f'),1.35)
  if(heart){
    const hot=s.hot.add('heart','倾听心声',1597,top-48,205,67)
    panel(c,1599,top-42,200,54,28,hot?'#fff6ed':'#29243fca',tint,1.5)
    icon(c,'heart',1634,top-15,25,hot?ink:tint)
    label(c,'倾听心声',1717,top-14,25,hot?ink:tint,600,'center')
  }else if(!captionOnly)star(c,u+3,top-15,6,tint)
  const visible=v.full?Infinity:v.visible
  for(const [i,row] of richRows.entries()){
    const firstRaw=row.runs[0]?.rawStart
    if(firstRaw===undefined||visible<=firstRaw)continue
    const cy=top+step*(.5+i)+7
    let curX=l
    if(row.block){
      const barH=Math.round(size*.86)
      c.shadowColor='transparent'
      panel(c,l+1,cy-barH/2-1,3.6,barH,2,row.block==='action'?'#f0c48ab8':'#b4c5f6b8')
      curX=l+20
    }
    for(const run of row.runs){
      const letters=[...run.text]
      const count=visible===Infinity?letters.length:clamp(Math.floor(visible-run.rawStart),0,letters.length)
      if(count<=0)break
      curX+=run.gapLeft
      const copy=count===letters.length?run.text:letters.slice(0,count).join('')
      if(run.chip){
        const chipSize=Math.max(26,size-3)
        font(c,chipSize,500)
        const copyW=count===letters.length?run.textWidth:c.measureText(copy).width
        const boxW=copyW+run.padX*2,boxH=Math.round(size*.96)
        c.shadowColor='transparent'
        panel(c,curX,cy-boxH/2-1,boxW,boxH,10,'#1d2648de','#e8c48e66',1.2)
        c.shadowColor='#06081b99';c.shadowBlur=3;c.shadowOffsetY=1
        label(c,copy,curX+run.padX,cy,chipSize,'#eadcc7',500)
        curX+=run.padX*2+run.textWidth
      }else{
        const runSize=row.block==='action'?Math.max(27,size-2):row.block==='thought'?Math.max(28,size-1):size
        const runWeight=row.block?480:500
        const runColor=run.kind==='action'?'#cfd9f0':run.kind==='thought'?'#d8e4fb':'#fffcfb'
        c.shadowColor='#06081bba';c.shadowBlur=4;c.shadowOffsetY=2
        label(c,copy,curX,cy,runSize,runColor,runWeight)
        curX+=run.textWidth
      }
    }
  }
  c.restore()
  if(v.auto||v.skip){
    const badgeText=v.auto?'自动阅读中':'快进已读中'
    star(c,1702,1028,7,peach)
    label(c,badgeText,1720,1029,23,peach,560)
  }else if(v.full&&!v.story.options.length){
    const dy=p.motion?Math.sin(v.time*3.72)*4:0
    icon(c,'next',1833,top+step*richRows.length+10+dy,32,tint)
  }
}

export function optionLayout(c:Pen,options:Option[],compact:boolean,small:boolean,portrait=false,artBand?:'lower'|'upper'){
  const w=compact?662:artBand==='upper'?880:814
  const x=1870-w
  const split=(o:Option,size:number)=>{
    font(c,size,600)
    const rows=wrap(c,o.label,w-130)
    const secondary=o.lock||o.preview||o.hint||''
    font(c,Math.max(23,size-5),500)
    const details=secondary?wrap(c,secondary,w-130):[]
    const h=Math.max(portrait?93:105,rows.length*(size+11)+details.length*(size+4)+(details.length?50:40)-(portrait?12:0))
    return {o,rows,details,h}
  }
  let size=small?36:34
  let items=options.map(o=>split(o,size))
  if(artBand==='upper'&&!compact&&items.length===2){
    while(size>30&&items.some(i=>i.h>145)){size--;items=options.map(o=>split(o,size))}
  }
  const height=()=>items.reduce((total,b)=>total+b.h+18,-18)
  const prompt=options.some(o=>o.preview)
  const limit=portrait?364:prompt?480:534
  while(size>26&&height()>limit){size--;items=options.map(o=>split(o,size))}
  const y=portrait?554-height()/2:Math.min(prompt?446:435,686-height()/2)-height()/2
  // Keep a centered handwritten message legible while the player considers both responses.
  const pair=artBand&&items.length===2&&!prompt&&!compact&&items.every(b=>b.h<=(artBand==='upper'?145:132))
  const h=pair?Math.max(...items.map(i=>i.h)):height()
  const bandY=artBand==='upper'?Math.min(111,250-h):680-h
  return {x:pair?(W-w*2-26)/2:x,y:pair?bandY:y,w,size,items,h,stride:pair?w+26:0}
}
export const unlockedOptions=(options:Option[])=>options.map((o,index)=>({o,index})).filter(x=>!x.o.lock)

function branches(s:Surface){
  const {v,c,hot}=s
  const visible=unlockedOptions(v.story.options)
  if(!visible.length)return
  const portrait=v.frame.desk&&v.frame.actors.length>0
  const artBand=v.frame.shot.choiceBand||(v.frame.cg?'lower':undefined)
  const {x:origin,y,w,items,size,stride}=optionLayout(c,visible.map(x=>x.o),v.frame.desk,v.small,portrait,artBand)
  const prompt=v.frame.node.promptChallenge
  if(!stride)fade(c,origin-170,105,W-origin+170,690,linear(c,origin-170,105,W,105,'#12133000','#13153630'))
  let top=y
  if(prompt){
    const x=origin
    panel(c,x,top-97,w,81,22,'#211e3eda','#ffd7ad99')
    icon(c,'pen',x+44,top-57,30,gold)
    font(c,25,520)
    const intent=wrap(c,prompt.baseIntent,w-96)
    intent.forEach((t,i)=>label(c,t,x+79,top-55+(i-(intent.length-1)/2)*32,25,white,530))
  }
  for(const [i,{o,rows,details,h}] of items.entries()){
    const x=origin+i*stride
    const id='choice-'+visible[i].index
    const over=hot.add(id,[o.label,o.preview||o.hint].filter(Boolean).join(' '),x,top,w,h,false)
    const p=over?ink:white
    const warn=/⚠|不可逆|提前结束/.test(o.hint||'')
    const accent=over?'#934854':warn?peach:gold
    c.save()
    c.shadowColor='#04092466';c.shadowBlur=22;c.shadowOffsetY=7
    panel(c,x,top,w,h,20,over?linear(c,x,top,x+w,top+h,'#fff8ef','#ffd5c6'):
      linear(c,x,top,x+w,top+h,'#1a2143f0','#2c2d53f0'),over?white:'#ffedcfce',2)
    c.shadowColor='transparent'
    dot(c,x+48,top+h/2,24,over?'#ffcfb4':'#ffdec811',accent,1.5)
    label(c,String(i+1),x+48,top+h/2+2,27,accent,520,'center')
    const heading=rows.length*(size+11)
    const sum=heading+details.length*(size+4)+(details.length?9:0)
    const start=top+(h-sum)*.5
    rows.forEach((t,j)=>label(c,t,x+93,start+(j+.5)*(size+11)+1,size,p,600))
    details.forEach((t,j)=>label(c,t,x+93,start+heading+10+(j+.5)*(size+4),Math.max(23,size-5),
      over?'#613844':warn?'#ffb59f':'#cbd6ed',warn?600:500))
    if(over)star(c,x+w-24,top+h/2,9,'#be6871')
    c.restore()
    if(!stride)top+=h+18
  }
}

export function reading(s:Surface) {
  const {v,c}=s
  if(v.inspection!==undefined){enlarged(s);return}
  if(v.clip){
    panel(c,1598,959,247,70,35,'#10152bca','#ffffff77')
    label(c,'跳过片段',1704,996,30,white,600,'center')
    icon(c,'skip',1798,994,30,white)
    s.hot.add('advance','跳过片段',0,0,W,H)
    return
  }
  if(v.hidden){
    if(v.frame.shot.device?.photo)props(s,815)
    s.hot.add('hide','显示界面',0,0,W,H)
    return
  }
  if(!v.full||!v.story.options.length)s.hot.add('advance',v.full?'继续阅读':'显示完整台词',0,0,W,H)
  const box=textLayout(c,v.frame.text,v.saves.prefs.font,v.small,!!v.frame.cg,v.frame.shot.captionWidth,v.frame.speaker)
  if(v.frame.shot.photos)thumbnails(s,box.top)
  props(s,box.top)
  topBar(s)
  words(s,box)
  if(v.full)branches(s)
}
