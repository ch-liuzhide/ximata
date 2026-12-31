import type {Device} from '../core/content'
import {clamp,dot,ease,font,glow,gold,ink,label,line,linear,panel,rectangle,star,white,wrap,type Pen} from './ink'
import {icon} from './icons'
import {artwork} from './stage'
import {drawForegroundScreen} from './screens'
import type {Surface} from './screen'

export function deviceCopy(d?:Device){
  if(!d)return ''
  const rows=[d.heading,d.detail,...d.entries.map(([,name,body])=>name+'「'+body+'」')]
  if(d.capture)rows.push(d.capture.from+'「'+d.capture.text+'」')
  return rows.join('　')
}

const pine='#176659', dark='#24334b', mist='#5b7180'
const amber='#e99a5d'
function tag(c:Pen,x:number,y:number,owner:boolean){
  c.save()
  c.translate(x,y)
  const fill=owner?'#1e7f75':'#ed9b6c'
  dot(c,0,0,35,fill,white,3.5)
  c.lineCap='round'
  if(owner){
    // Folded paper plane
    c.fillStyle='#fffaf1'
    c.beginPath()
    c.moveTo(-21,0);c.lineTo(22,-16);c.lineTo(8,20);c.lineTo(-1,9);c.lineTo(-8,16)
    c.lineTo(-9,5);c.closePath();c.fill()
    c.beginPath()
    c.moveTo(-9,5);c.lineTo(16,-12);c.lineTo(-2,9);c.lineTo(-8,16)
    c.fillStyle='#92e3ce';c.fill()
    star(c,-12,-14,5,'#ffda91')
  }else{
    // The book club host uses the same cat in every message.
    c.fillStyle='#fff3d9'
    c.beginPath();c.moveTo(-19,-1);c.lineTo(-17,-21);c.lineTo(-7,-12)
    c.quadraticCurveTo(0,-14,7,-12);c.lineTo(17,-21);c.lineTo(20,-1)
    c.bezierCurveTo(24,22,-24,22,-19,-1);c.fill()
    dot(c,-8,0,2.8,dark);dot(c,9,0,2.8,dark)
    line(c,-1,4,1,4,'#ee9872',3)
    line(c,0,6,4,8,'#b86141',1.5);line(c,0,6,-4,8,'#b86141',1.5)
    for(const sign of [-1,1])for(const y of [4,8])line(c,15*sign,y,24*sign,y+1,'#7c523c',1.6)
  }
  c.restore()
}
function thread(c:Pen,d:Device,t:number){
  panel(c,200,155,232,42,21,'#d9e6e5')
  label(c,d.detail,316,178,24,'#416061',550,'center',217)
  let y=d.bedside?201:211
  for(const [index,[own,from,text]] of d.entries.entries()){
    const a=ease((t-index*.21)/.28)
    font(c,35,550)
    const wide=wrap(c,text,420)
    const rows=wide.length===2&&[...wide[1]].length<=3?wrap(c,text,312):wide
    const w=Math.max(...rows.map(line=>c.measureText(line).width))+53
    const x=own?510-w:122
    const h=rows.length*46+30
    c.save();c.globalAlpha=a;c.translate(0,y+(1-a)*16)
    tag(c,own?565:67,62,!!own)
    label(c,from,own?507:125,11,24,mist,580,own?'right':'left')
    const bg=own?'#bfebd8':'#fff'
    c.shadowColor='#2b5e681b';c.shadowOffsetY=5;c.shadowBlur=10
    panel(c,x,35,w,h,23,bg)
    c.shadowColor='transparent'
    const side=own?x+w:x
    c.beginPath();c.moveTo(side,53);c.lineTo(side+(own?11:-11),61);c.lineTo(side,74);c.fillStyle=bg;c.fill()
    rows.forEach((s,j)=>label(c,s,x+26,75+j*46,35,own?'#134f45':dark,550,'left',w-50))
    c.restore()
    y+=h+(d.bedside?53:64)
  }
  if(d.capture){
    c.save()
    c.globalAlpha=ease((t-.46)/.3)
    panel(c,122,y-9,408,112,17,'#e1eaef','#c7d4e3')
    panel(c,141,y+8,64,70,16,'#eab177')
    icon(c,'book',173,y+44,40,white)
    label(c,d.capture.from,222,y+24,24,mist,580)
    label(c,d.capture.text,222,y+66,32,dark,570)
    c.restore()
    y+=122
  }
  const by=Math.max(y+9,553)
  line(c,31,by,596,by,'#95adae4e')
  panel(c,101,by+24,418,65,32,'#ffffffaa')
  icon(c,'mic',61,by+56,37,mist);icon(c,'gift',562,by+56,37,mist)
}
function streets(c:Pen,t:number){
  const a=ease(t/1.1)
  panel(c,35,153,562,210,27,'#cde4df')
  c.save()
  c.beginPath();c.rect(47,158,536,197);c.clip()
  for(let i=0;i<7;i++){
    const x=i*105-42
    line(c,x,150,x-59,365,'#fff9ec',10)
    for(let row=0;row<2;row++)panel(c,66+i*111,174+row*104,54,51,9,'#a0cec7')
  }
  line(c,30,240,620,270,'#fff9ec',24)
  line(c,53,320,652,201,'#fff9ec',14)
  line(c,147,311,205,252,pine,6)
  line(c,205,252,409,261,pine,6)
  line(c,409,261,452,222,pine,6)
  dot(c,453,221,25,'#fc986d',white,3)
  icon(c,'home',453,220,28,white)
  const x=205+158*a,y=252+7*a
  dot(c,x,y,31,pine,white,4)
  for(const side of [-1,1])dot(c,x+side*13,y+6,4,pine,white,2.5)
  line(c,x-15,y+1,x+8,y+1,white,4)
  line(c,x+12,y+5,x+5,y-12,white,3)
  line(c,x+5,y-12,x,y-12,white,3)
  panel(c,x-15,y-11,13,11,2,gold)
  c.restore()
}
function delivery(c:Pen,d:Device,t:number){
  if(d.view==='rider')streets(c,t)
  else {
    panel(c,35,153,562,210,27,linear(c,0,153,536,361,'#15655e','#319086'))
    c.save();c.translate(321,251)
    for(let i=-1;i<=1;i++){
      c.beginPath();c.moveTo(i*33,-9)
      c.bezierCurveTo(i*33+16,-30,i*33-22,-39,i*33,-61+Math.sin(t*2+i)*6)
      c.strokeStyle='#ffffffcc';c.lineWidth=5;c.stroke()
    }
    c.beginPath();c.arc(0,2,75,0,Math.PI);c.fillStyle='#fff5da';c.fill()
    line(c,-35,77,35,77,gold,8)
    line(c,4,1,98,-54,gold,6);line(c,20,1,108,-48,gold,6)
    line(c,-70,21,70,21,amber,5)
    for(const x of [-119,118,-169,165])star(c,x,Math.sin(x)*56,Math.abs(x)>120?6:13,'#f9e3a4')
    c.restore()
  }
  icon(c,d.view==='rider'?'place':'clock',74,410,37,pine)
  label(c,d.detail,113,411,34,pine,660)
  for(const [i,[,key,value]]of d.entries.entries()){
    const y=486+90*i
    panel(c,38,y-35,554,78,22,'#fffefa')
    label(c,key,61,y+6,32,dark,580,'left',230)
    label(c,value,570,y+6,31,i?mist:'#b65c31',630,'right',270)
  }
}
// Origin is the top left corner of the inner glass. Keep the hinge and
// the gap beyond the railing visible to the left of the delivery screen.
function phone(c:Pen,d:Device,t:number,shiftLeft=false){
  const talk=d.view==='group'
  c.save()
  if(d.bedside){
    // The desk is still on, just outside the POV, until the last reply.
    glow(c,1632,603,1328,'#a3caff46')
    glow(c,668,611,878,'#8bc6fb46')
  }
  c.translate(d.bedside?372:shiftLeft?196:talk?744:817,d.bedside?130:shiftLeft?98:61)
  if(d.bedside)c.scale(.935,.935)
  else if(shiftLeft)c.scale(.86,.86)
  c.translate(316,415);c.rotate(talk?.037:-.035);c.translate(-316,-415)
  c.shadowBlur=66;c.shadowOffsetY=28;c.shadowColor='#0d16286e'
  panel(c,-23,-24,678,1244,88,'#253646')
  c.shadowColor='transparent'
  panel(c,-20,-22,672,1237,86,linear(c,-25,26,642,0,'#86644c','#ffecd2','#7d6a5d','#ead5be','#9a856e'))
  panel(c,-15,-17,662,1226,81,'#19252e')
  panel(c,0,0,632,1200,67,linear(c,0,58,630,701,'#fdfbf1','#edf4f1','#d8e9ea'))
  panel(c,238,16,156,38,19,'#19252e')
  dot(c,371,35,8,'#273c4d','#10202c');dot(c,373,33,3,'#52718b')
  label(c,d.time,70,40,25,dark,670)
  for(let i=0;i<4;i++)panel(c,468+i*9,45-(9+4*i),6,9+4*i,2,dark)
  panel(c,517,27,47,20,6,'#f7fbef',dark,1.5)
  panel(c,521,31,33,12,3,pine);panel(c,566,32,3,9,2,dark)
  icon(c,'left',56,103,34,dark)
  label(c,d.heading,316,104,36,dark,670,'center',442)
  for(let i=-1;i<=1;i++)dot(c,565+i*13,103,3.8,dark)
  line(c,19,140,613,140,'#234a5a21')
  if(talk)thread(c,d,t)
  else delivery(c,d,t)
  if(d.bedside)panel(c,0,0,632,1200,67,linear(c,0,49,532,670,'#1624530c','#192a530e','#111e3d25'))
  c.restore()
}

function attachment({c,v,get}:Surface,d:Device,top:number){
  if(!d.photo)return
  const {plate,crop:[u,w,edge]}=d.photo
  const image=get(v.game.backgrounds[plate])
  if(!image)return
  // The crop and its outline share one transform. Never invent a second
  // sample or a blinking light from a still photograph.
  const scale=Math.min(1,(top-174)/592)
  const [left,y,width]=[69,89,768],k=width/1920
  const ax=left+(u+edge/2)*k,ay=y+(w+edge/2)*k
  const [[,name,detail]]=d.entries
  const accent='#ffcf99'
  c.save()
  c.translate(960,105)
  c.scale(scale,scale)
  c.translate(-600,20)
  c.shadowBlur=54;c.shadowOffsetY=24;c.shadowColor='#1218319c'
  panel(c,-19,-19,1238,590,79,'#253646')
  c.shadowColor='transparent'
  panel(c,-17,-17,1234,586,77,linear(c,53,0,986,575,'#ffe4c8','#877463','#f9e3c7','#847365'))
  panel(c,-12,-12,1224,576,73,'#19252e')
  panel(c,0,0,1200,552,61,linear(c,9,26,1123,502,'#303b53','#151c2d','#222c45'))
  panel(c,15,194,36,164,18,'#0e1321')
  dot(c,33,221,8,'#273c4d','#10202c');dot(c,35,219,3,'#52718b')
  icon(c,'left',82,47,35,white)
  label(c,d.heading,124,49,35,white,650,'left',380)
  label(c,d.detail,827,49,31,'#e3edff',560,'right',300)
  c.save()
  rectangle(c,left,y,width,432,21);c.clip()
  c.drawImage(image,left,y,width,432)
  c.restore()
  const radius=edge*k*.5
  line(c,ax+radius*.8,ay-radius*.5,905,238,accent,3)
  dot(c,ax,ay,radius,'transparent',accent,4)
  c.save()
  c.beginPath();c.arc(1019,263,140,0,Math.PI*2);c.clip()
  const sx=image.naturalWidth/1920,sy=image.naturalHeight/1080
  c.drawImage(image,u*sx,w*sy,edge*sx,edge*sy,879,123,280,280)
  c.restore()
  dot(c,1019,263,140,'transparent',accent,4)
  label(c,name,1019,73,34,accent,600,'center',285)
  label(c,detail,1019,464,34,white,600,'center',286)
  panel(c,450,536,300,6,3,'#ffffff93')
  c.restore()
}

function local(c:Pen,d:Device,t:number){
  c.save();c.translate(687,267)
  // Match the right LCD's corners on the morning plate.
  c.transform(.988,-.012,.042,1,0,4)
  panel(c,0,0,538,292,4,'#192638')
  panel(c,0,0,538,65,4,'#23364c')
  dot(c,33,32,7,'#74deb6')
  label(c,d.heading,56,33,28,'#def6ff',630)
  label(c,d.detail,511,35,24,'#83d9c1',520,'right')
  for(const [index,[me,from,reply]] of d.entries.entries()){
    c.globalAlpha=ease((t-index*.67)/.25)
    const y=111+91*index
    label(c,from,me?493:27,y,26,'#b5c6df',500,me?'right':'left')
    panel(c,me?349:167,y-29,me?82:154,61,22,me?'#96d9bf':'#394e6e')
    label(c,reply,me?390:244,y+2,32,me?pine:white,550,'center')
  }
  c.restore()
}

export function props(s:Surface,top:number){
  const {v,c,hot}=s
  const {device:d,action,foreground}=v.frame.shot
  if(foreground){
    const {key,x,y,scale,angle,edge}=foreground
    const t=v.saves.prefs.motion?v.elapsed:0
    const tremor=Math.sin(t*27)*.57+Math.sin(t*35)*.43
    c.save()
    c.translate(x+1.4*tremor,Math.min(y,top-203)+2.7*tremor)
    c.rotate((angle+.26*tremor)*Math.PI/180)
    c.scale(scale,scale)
    c.beginPath()
    for(const [u,w] of edge)c.lineTo(u,w)
    c.closePath()
    c.clip()
    artwork(c,s.get,v.game,key,'')
    c.restore()
  }
  const t=v.saves.prefs.motion&&!v.full?v.elapsed:10
  if(d){
    if(d.view==='local')local(c,d,t)
    else if(d.view==='attachment')attachment(s,d,top)
    else phone(c,d,t,!!v.story.options.length||v.frame.actors.length>0)
  }
  if(v.frame.shot.screen)drawForegroundScreen(s,top)
  if(!action||!v.full||v.hidden||v.story.options.length)return
  const {x,label:copy}=action
  // Let the triangle on the monitor itself be the button.
  if(action.icon==='play'&&v.frame.shot.record){
    const {y}=action
    const over=hot.add('interact',copy,x-63,y-63,126,126)
    const pulse=v.saves.prefs.motion?Math.sin(v.elapsed*3.2)*3:0
    dot(c,x,y,44+pulse,over?'#ffda9d59':'#ffffff0e',over?gold:'#f8f6eed6',3)
    return
  }
  const size=v.small?36:32
  font(c,size,620)
  const w=Math.ceil(c.measureText(copy).width)+131,h=v.small?87:78
  const y=clamp(action.y,182,top-119)
  const over=hot.add('interact',copy,x-w/2,y-h/2,w,h)
  c.save()
  c.shadowColor='#17142a40';c.shadowBlur=19;c.shadowOffsetY=7
  panel(c,x-w/2,y-h/2,w,h,h/2,over?'#ffdfad':'#fcf7eefe','#ffffffdb',2)
  c.shadowColor='transparent'
  dot(c,x-w/2+43,y,25,over?'#884c3d':pine)
  icon(c,action.icon,x-w/2+43,y,31,white)
  label(c,copy,x+10,y+2,size,ink,620,'center',w-118)
  icon(c,'right',x+w/2-32,y+1,24,over?'#a45d44':pine)
  c.restore()
}
