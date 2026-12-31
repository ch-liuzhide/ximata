import {circleButton} from './buttons'
import {icon,type Icon} from './icons'
import {H, W, dot, ease, fade, font, glow, gold, ink, label, line, linear, peach, roman,
  sans, star, tracked, white, type Pen, type Paint} from './ink'
import type {Surface} from './screen'

function sky(c:Pen,t:number){
  c.save()
  c.globalCompositeOperation='lighter'
  for(let i=0;i<64;i++){
    const x=18+((i*317)%863),y=((i*463)%547)+Math.sin(i*5+t*.28)*8
    const r=.75+.7*(i%4)
    c.globalAlpha=(.48+.32*Math.cos(i+t*(i%3+1)*.66))*(1-y/845)
    if(i%6===0){
      glow(c,x,y,r*8,'#cfd9ff40')
      star(c,x,y,3.1*r,i%5===0?gold:white)
    }else dot(c,x,y,r*.72,'#fff9e6')
  }
  const dt=(t+2)%16-6
  if(dt>0&&dt<1.8){
    const x=930-510*dt,y=20+dt*193
    c.globalAlpha=Math.sin(dt*Math.PI/1.8)
    line(c,x,y,x+224,y-85,linear(c,x,y,x+224,y-85,'#fff3cdce','#b4bcff00'),2.3)
    glow(c,x,y,16,'#fff3dd75')
  }
  c.restore()
}

function letter(c:Pen,text:string,x:number,y:number,sz:number,p:Paint,face=sans){
  c.save()
  font(c,sz,900,face)
  c.textAlign='left';c.lineJoin='round'
  c.lineWidth=sz*.116;c.strokeStyle='#242448';c.strokeText(text,x,y+6)
  c.lineWidth=sz*.094;c.strokeStyle='#292448';c.strokeText(text,x,y-1)
  c.strokeStyle=p;c.fillStyle=p;c.lineWidth=sz*.022
  c.strokeText(text,x,y);c.fillText(text,x,y)
  c.restore()
}

function titleMark(c:Pen,title:string,subtitle:string,t:number){
  const [first,second]=title.split('！')
  const [before,after]=(second||'').split('AI')
  c.save();c.translate(104,146);c.rotate(-.058);c.transform(1,0,-.095,1,0,0)
  c.strokeStyle='#ffc9ac';c.lineWidth=2.6
  c.beginPath();c.ellipse(265,133,311,88,-.30,3.32,6.72);c.stroke()
  star(c,445,3,19,'#ffce9d');star(c,467,-17,8,peach);star(c,38,33,8,white)
  const main=linear(c,0,20,0,143,'#fffef1','#ffeddb','#ffc4ad')
  letter(c,first,45,61,138,main)
  c.save();c.translate(326,66);c.rotate(.16)
  letter(c,'!',0,-8,145,'#ff978e',sans);c.restore()
  c.lineWidth=3.6;c.strokeStyle='#ffd6a6'
  c.beginPath();c.ellipse(286,147,325,89,-.27,.0,2.91);c.stroke()
  const pearl=linear(c,0,135,0,254,'#ffffff','#fffbfa','#ffead2')
  letter(c,before,0,190,82,pearl)
  letter(c,'AI',167,188,129,linear(c,0,135,9,220,'#ffdcc3','#ff8d99'),sans)
  letter(c,after,298,190,82,pearl)
  c.save();c.translate(546,191);c.rotate(.13)
  letter(c,'!',0,-4,103,'#ffbd97',sans);c.restore()
  c.beginPath();c.moveTo(19,260);c.quadraticCurveTo(182,242,463,243)
  c.quadraticCurveTo(138,252,19,260);c.fillStyle='#fff4cb';c.fill()
  star(c,10,130,14,gold);star(c,261,131,10,'#fffad8')
  glow(c,569,232,38,'#ffaa876a')
  star(c,569,232,19+Math.sin(t*2)*2,white)
  star(c,597,206,9,peach)
  c.restore()
  c.save()
  c.shadowColor='#100c2a';c.shadowBlur=9;c.shadowOffsetY=2
  const x=222
  c.translate(0,23)
  line(c,117,410,200,410,'#fedfd5af',1.8);star(c,200,410,6,gold)
  tracked(c,subtitle,x,411,29,6,'#fff7ea',600)
  star(c,507,410,6,gold);line(c,507,410,591,410,'#fedfd5af',1.8)
  c.restore()
}

function titleAction(s:Surface,id:string,name:string,kind:Icon,x:number,y:number,primary:boolean) {
  const {c,hot}=s
  const hover=hot.add(id,name,x-20,y-40,440,81)
  const lit=primary||hover
  c.save();c.translate(x+(hover?9:0),y)
  const paint=lit?ink:'#fff9f8'
  if(lit){
    const g=linear(c,0,-40,391,40,hover?'#ffffff':'#fff3dd',hover?'#ffd6b5':'#ffb8ad')
    c.fillStyle=g
    c.beginPath();c.moveTo(24,-37);c.lineTo(363,-37);c.quadraticCurveTo(388,-37,399,-14)
    c.lineTo(404,-3);c.quadraticCurveTo(406,0,404,4);c.lineTo(395,19)
    c.quadraticCurveTo(386,37,365,37);c.lineTo(24,37);c.quadraticCurveTo(14,37,10,26)
    c.lineTo(-2,5);c.quadraticCurveTo(-5,0,-2,-5);c.lineTo(10,-26)
    c.quadraticCurveTo(15,-37,24,-37);c.closePath()
    c.shadowColor='#f59ab443';c.shadowBlur=19;c.fill();c.shadowBlur=0
    c.strokeStyle='#fff0da';c.lineWidth=1.7;c.stroke()
    star(c,-2,0,10,white)
    line(c,314,0,353,0,'#7d455b',2);icon(c,'right',351,0,24,'#7d455b')
  }else{
    fade(c,1,-36,407,72,linear(c,1,0,410,0,'#10133300','#14183866','#131a3500'))
    c.shadowColor='#0f1131';c.shadowBlur=11;c.shadowOffsetY=3
    line(c,30,40,383,40,linear(c,30,0,383,0,'#fce1cf08','#ffead973','#fff1f700'),1)
  }
  icon(c,kind,66,0,33,lit?'#784259':'#ffe5c9')
  tracked(c,name,117,2,35,7,paint,lit?750:600)
  c.restore()
}

export function drawTitle(s:Surface) {
  const {c,v,get}=s,{game,saves}=v
  const art=get(game.backgrounds[game.shots.cover])
  const t=saves.prefs.motion?v.time:0
  if(art)c.drawImage(art,0,0,W,H)
  else fade(c,0,0,W,H,linear(c,0,0,W,H,'#141c47','#805a80'))
  fade(c,0,0,925,H,linear(c,0,0,925,0,'#10102f61','#200e322e','#34123800'))
  const base=c.createRadialGradient(135,1170,40,135,1170,818)
  base.addColorStop(0,'#11142d95');base.addColorStop(1,'#11153100')
  fade(c,0,330,960,750,base)
  const shade=c.createRadialGradient(271,762,0,267,768,571)
  shade.addColorStop(0,'#101534c9');shade.addColorStop(.59,'#0c12345a');shade.addColorStop(1,'#0c133200')
  fade(c,0,180,864,900,shade)
  sky(c,t)
  const progress=saves.prefs.motion?ease(v.elapsed/.62):1
  c.save();c.globalAlpha=progress;c.translate(0,14*(1-progress))
  titleMark(c,game.manifest.title,game.shots.subtitle,t)
  const resume=saves.slots[0]
  let y=resume?530:565
  if(resume){titleAction(s,'continue','继续故事','play',146,y,true);y+=91}
  titleAction(s,'new','新的故事','begin',146,y,!resume);y+=91
  titleAction(s,'load','读取存档','load',146,y,false);y+=91
  titleAction(s,'album','回忆手册','album',146,y,false);y+=91
  titleAction(s,'settings','游戏设置','settings',146,y,false)
  c.restore()
  circleButton(s,'help','操作说明','help',1646,73)
  const locked=!v.running&&!saves.prefs.muted
  circleButton(s,locked?'unlock':'mute',saves.prefs.muted||locked?'打开声音':'静音',saves.prefs.muted||locked?'mute':'sound',1746,73)
  circleButton(s,'full',v.fullscreen?'退出全屏':'全屏',v.fullscreen?'collapse':'expand',1846,73)
  c.save();c.shadowColor='#101529';c.shadowBlur=5
  label(c,'v '+game.manifest.version.replace(/-.*/,'')+'    /    WEB',55,1034,21,'#ffefe7de',500,'left',260,roman)
  if(!v.running&&!saves.prefs.muted)label(c,'点击开启声音',1746,138,23,white,500,'center')
  c.restore()
}
