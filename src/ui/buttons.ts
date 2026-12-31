import {icon,type Icon} from './icons'
import {ink, label, panel, white, peach, gold, pearl, dot, line, linear, type Pen} from './ink'
import type {Surface} from './screen'

export function circleButton(s:Surface,id:string,name:string,kind:Icon,x:number,y:number,d=68,chosen=false) {
  const {c,hot}=s
  if(s.v.small)d=Math.max(84,d)
  const over=hot.add(id,name,x-d*.57,y-d*.57,d*1.14,d*1.14)
  dot(c,x,y,d/2,over?'#fff1e7':chosen?'#5c3d5de6':'#101833a3',over?'#fff9f5':chosen?peach:'#f0eeff70',1.6)
  icon(c,kind,x,y,d*.5,over?ink:chosen?peach:white)
}
export function button(s:Surface,id:string,name:string,x:number,y:number,w:number,h=70,
  kind?:Icon,marked=false,locked=false,sz=29){
  const {c,hot}=s
  if(s.v.small)sz=Math.max(32,sz)
  const focus=hot.add(id,name,x,y,w,h,locked)
  const p=locked?'#9aa6bd':focus||marked?ink:white
  panel(c,x,y,w,h,14,focus?'#fff8eb':marked?linear(c,x,y,x+w,y+h,gold,'#ffb1b1'):locked?'#131c3522':'#344063ac',
    focus?white:marked?'#ffdfbf':locked?'#b6c8ed24':'#adbee752')
  if(kind)icon(c,kind,x+w/2-sz*[...name].length/2-10,y+h/2,sz,p)
  label(c,name,x+w/2+(kind?22:0),y+h/2+2,sz,p,marked?650:550,'center',w-(kind?64:28))
}
export function plainButton(s:Surface,id:string,name:string,kind:Icon,x:number,y:number,w:number,
  enabled=false,locked=false){
  const {c,hot}=s
  const small=s.v.small
  const over=hot.add(id,name,x,y-(small?17:4),w,small?99:82,locked)
  const color=locked?'#b9c2d482':over?white:enabled?peach:pearl
  if(over||enabled)panel(c,x+1,y+6,w-2,58,12,enabled?'#fd98a021':'#d4e0ff22')
  icon(c,kind,x+w/2-(small?45:36),y+35,small?36:29,color)
  label(c,name,x+w/2+(small?23:19),y+37,small?34:27,color,enabled?650:500,'center',w-54)
}
export function smallRule(c:Pen,x:number,y:number,w:number){
  line(c,x,y,x+w,y,linear(c,x,y,x+w,y,'#bbcde64d','#bbcde61f'),1.4)
}
