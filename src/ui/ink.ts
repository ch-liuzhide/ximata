export type Pen = CanvasRenderingContext2D
export type Paint = string | CanvasGradient
export type ImageGetter=(url?:string)=>HTMLImageElement|undefined
export const W=1920, H=1080
export const sans='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC","Hiragino Sans GB",sans-serif'
export const song='"Songti SC","STSong","Noto Serif CJK SC","SimSun",serif'
export const roman='Georgia,"Times New Roman",serif'
export const white='#fffaf6', peach='#ffb6aa', gold='#ffdfad', pearl='#bfcbe7', ink='#21223e'
export const clamp=(x:number,a=0,b=1)=>Math.max(a,Math.min(x,b))
export const ease=(x:number)=>1-(1-clamp(x))**3
export function font(c:Pen,size:number,bold=500,face=sans){
  c.font=bold+' '+size+'px '+face
  c.textBaseline='middle'
}
export function label(c:Pen,text:string,x:number,y:number,size=28,paint:Paint=white,
  weight=500,align:CanvasTextAlign='left',max?:number,face=sans) {
  font(c,size,weight,face)
  c.textAlign=align
  c.fillStyle=paint
  if(max!==undefined)c.fillText(text,x,y,max)
  else c.fillText(text,x,y)
}
export function tracked(c:Pen,s:string,x:number,y:number,size:number,spacing:number,paint:Paint=white,weight=600,face=sans) {
  font(c,size,weight,face)
  c.fillStyle=paint;c.textAlign='left'
  for(const chr of s){c.fillText(chr,x,y);x+=c.measureText(chr).width+spacing}
}
const open=/[（「『【《〈“‘(【\[]$/u
const close=/^[，。！？、；：”’）】』」》〉…～,.!?:;)\]]/u
// Keep both halves of Chinese punctuation together. Use actual glyph widths,
// so English messages and narrow Chinese punctuation are handled as written.
export function wrap(c:Pen,str:string,limit:number):string[]{
  const lines:string[]=[]
  for(const paragraph of str.split('\n')){
    const a=[...paragraph]
    if(!a.length)lines.push('')
    let start=0
    while(start<a.length){
      let left=start+1,right=a.length
      while(left<right){
        const mid=Math.ceil((left+right)/2)
        if(c.measureText(a.slice(start,mid).join('')).width>limit)right=mid-1
        else left=mid
      }
      let stop=left
      if(stop<a.length){
        if(/[a-zA-Z0-9]/.test(a[stop])&&/[a-zA-Z0-9]/.test(a[stop-1])){
          let end=stop
          while(end>start&&/[a-zA-Z0-9]/.test(a[end-1]))end--
          if(end>start+2)stop=end
        }
        while(stop>start+1&&(open.test(a[stop-1])||close.test(a[stop])))stop--
      }
      lines.push(a.slice(start,stop).join('').trimEnd())
      start=stop
      while(a[start]===' ')start++
    }
  }
  return lines
}
export function ellipsis(c:Pen,s:string,width:number) {
  const v=s.replace(/\s+/g,' ')
  if(c.measureText(v).width<=width)return v
  const a=[...v]
  while(a.length&&c.measureText(a.join('')+'…').width>width)a.pop()
  return a.join('')+'…'
}
export function linear(c:Pen,x:number,y:number,ex:number,ey:number,...colors:(string|[number,string])[]) {
  const g=c.createLinearGradient(x,y,ex,ey)
  colors.forEach((v,i)=>typeof v==='string'?g.addColorStop(i/(colors.length-1),v):g.addColorStop(v[0],v[1]))
  return g
}
export function fade(c:Pen,x:number,y:number,w:number,h:number,p:Paint) {
  c.fillStyle=p;c.fillRect(x,y,w,h)
}
export function glow(c:Pen,x:number,y:number,r:number,p:string) {
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,p);g.addColorStop(1,p.slice(0,7)+'00')
  fade(c,x-r,y-r,r*2,r*2,g)
}
export function dot(c:Pen,x:number,y:number,r:number,p:Paint,stroke?:Paint,thickness=1.5){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=p;c.fill()
  if(stroke){c.strokeStyle=stroke;c.lineWidth=thickness;c.stroke()}
}
export function rectangle(c:Pen,x:number,y:number,w:number,h:number,r=0){
  c.beginPath()
  if(!r)c.rect(x,y,w,h)
  else{
    const k=Math.min(r,w/2,h/2)
    c.moveTo(x+k,y);c.arcTo(x+w,y,x+w,y+h,k);c.arcTo(x+w,y+h,x,y+h,k)
    c.arcTo(x,y+h,x,y,k);c.arcTo(x,y,x+w,y,k);c.closePath()
  }
}
export function panel(c:Pen,x:number,y:number,w:number,h:number,r:number,p:Paint,edge?:Paint,stroke=1.5){
  rectangle(c,x,y,w,h,r);c.fillStyle=p;c.fill()
  if(edge){c.lineWidth=stroke;c.strokeStyle=edge;c.stroke()}
}
export function line(c:Pen,x:number,y:number,u:number,v:number,color:Paint,width=1.5){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v)
  c.strokeStyle=color;c.lineWidth=width;c.stroke()
}
export function star(c:Pen,x:number,y:number,r:number,color:Paint,ratio=.76) {
  c.save()
  c.translate(x,y);c.scale(r*ratio,r)
  c.beginPath();c.moveTo(0,-1)
  for(let i=0;i<4;i++){
    c.quadraticCurveTo(.13,-.13,1,0);c.rotate(Math.PI*.5)
  }
  c.fillStyle=color;c.fill();c.restore()
}
export function fit(c:Pen,im:HTMLImageElement,x:number,y:number,w:number,h:number){
  const k=Math.max(w/im.naturalWidth,h/im.naturalHeight)
  const sw=w/k,sh=h/k
  c.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-sh)/2,sw,sh,x,y,w,h)
}
export function face(c:Pen,im:HTMLImageElement|undefined,eyes:[number,number],x:number,y:number,r:number,source=196){
  if(!im)return
  c.save()
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.clip()
  c.drawImage(im,eyes[0]-source,eyes[1]-source*1.12,2*source,2*source,x-r,y-r,r*2,r*2)
  c.restore()
}

export interface Zone {
  id:string
  label:string
  x:number
  y:number
  w:number
  h:number
  locked:boolean
}
export class Hotspots {
  list:Zone[]=[]
  hover=''
  focus=''
  pressed=''
  suggested=''
  reset(){this.list.length=0}
  hit(x:number,y:number){
    for(let i=this.list.length-1;i>=0;i--){
      const a=this.list[i]
      if(x>=a.x&&x<a.x+a.w&&y>=a.y&&y<a.y+a.h)return a
    }
  }
  add(id:string,label:string,x:number,y:number,w:number,h:number,locked=false){
    this.list.push({id,label,x,y,w,h,locked})
    return !locked&&(this.hover===id||this.focus===id||this.pressed===id||this.suggested===id)
  }
  active(id:string){return this.list.find(v=>v.id===id&&!v.locked)}
  step(sign:number){
    const actions=this.list.filter(z=>!z.locked)
    if(!actions.length)return
    const index=actions.findIndex(z=>z.id===this.focus)
    this.focus=actions[index===-1?(sign>0?0:actions.length-1):(index+sign+actions.length)%actions.length].id
  }
}
