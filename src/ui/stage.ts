import type {Lettering,ScriptCutaway} from '../core/types'
import type {Frame, GameContent} from '../core/content'
import {dot, ease, face, fade, fit, font, glow, gold, H, label, line, linear, panel, rectangle,
  song, star, W, white, type ImageGetter, type Pen, clamp} from './ink'
import {colorOf, revealPending, type Surface} from './screen'
import {lcdClip,main,side,sideMask} from './lcd'
import {folio,paper,tableEdge,wishCards} from './paper'
import {drawSandboxScreen,drawWallScreen} from './screens'

function lettering(c:Pen,print:Lettering,copy:string){
  c.save()
  c.translate(print.x,print.y);c.rotate(print.angle*Math.PI/180)
  const lines=copy.split('\n')
  const pen=print.retrace?'"Kaiti SC","STKaiti","KaiTi",'+song:song
  c.globalCompositeOperation='multiply'
  lines.forEach((s,j)=>{
    const y=(j-(lines.length-1)*.5)*(print.spacing||print.size*1.46)
    label(c,s,0,y,print.size,'#313645',550,'center',print.width||1090,pen)
    if(print.retrace&&!j){
      const {offset,index}=print.retrace
      const width=c.measureText(s).width
      const x=c.measureText(s.slice(0,index)).width-width/2+offset
      // The nervous pen has traced just this one downstroke three times.
      for(const sign of [-1,1]){
        c.strokeStyle='#35415cf0'
        c.lineCap='round';c.lineWidth=print.size*.029
        c.beginPath()
        c.moveTo(x+sign*print.size*.046,y-print.size*.33)
        c.quadraticCurveTo(x+sign*print.size*.07,y,x+sign*print.size*.044,y+print.size*.4)
        c.stroke()
      }
    }
  })
  c.restore()
}

function inkProgress(text:string,after:string|false|undefined,visible:number){
  if(after===false)return 0
  if(!after)return 1
  const i=text.indexOf(after)
  return i<0?0:clamp((visible-[...text.slice(0,i)].length)/[...after].length)
}

export function artwork(c:Pen,get:ImageGetter,game:GameContent,key:string,text:string,
                        pen?:Frame['shot']['pen'],visible=Infinity) {
  const insert=game.manifest.cutaways?.[key]
  if(!insert)return false
  const image=get(game.backgrounds[insert.plate])
  if(!image)return false
  c.drawImage(image,0,0,W,H)
  const print=insert.inscription
  if(print)lettering(c,print,print.fromText?text.replace(/^「|」$/g,''):print.text)
  for(const note of insert.notes||[])lettering(c,note,note.text)
  if(insert.circled){
    const {x,y,rx,ry,angle,text:copy}=insert.circled
    const stroke=inkProgress(text,pen?.circleAfter,visible)
    const letters=inkProgress(text,pen?.writeAfter,visible)
    c.save()
    c.translate(x,y);c.rotate(angle*Math.PI/180)
    c.globalCompositeOperation='multiply'
    c.strokeStyle='#214992'
    c.lineCap='round';c.lineWidth=Math.max(1.45,rx*.055)
    c.beginPath()
    // A single stroke starting just above the box. Let the ends overlap.
    for(let j=0;j<=Math.floor(stroke*92);j++){
      const a=-1.24-j*.072
      const x=rx*(Math.cos(a)+.025*Math.sin(a*3)+j*.00037)
      const y=ry*(Math.sin(a)-.041*Math.cos(a*2)-j*.00034)
      c.lineTo(x,y)
    }
    c.stroke()
    if(copy&&letters){
      const chars=[...copy],size=Math.min(ry*1.25,rx*1.58/chars.length)
      for(let i=0;i<Math.round(chars.length*letters);i++){
        label(c,chars[i],(i-(chars.length-1)*.5)*size,0,size,'#214992',560,'center',size,'"Kaiti SC","STKaiti","KaiTi",'+song)
      }
    }
    c.restore()
  }
  if(insert.recording){
    const {x,y,w,h}=insert.recording
    c.save();c.translate(x,y)
    recording(c,insert.recording,w,h,0,true,false)
    c.restore()
  }
  return true
}

type Recording=NonNullable<ScriptCutaway['recording']>
function recording(c:Pen,data:Recording,w:number,h:number,position:number,loop=false,playing=false){
  const {title,detail,repeat,peaks}=data
  panel(c,0,0,w,h,13,'#15273ff5')
  c.save()
  c.scale(w/600,h/294)
  if(playing){
    for(const x of [33,52])panel(c,x,25,11,35,3,white)
  }else{
    c.beginPath();c.moveTo(34,20);c.lineTo(34,65);c.lineTo(71,42);c.fillStyle=white;c.fill()
  }
  label(c,title,96,45,37,white,600)
  label(c,detail,31,99,30,'#cdddf6',500,'left',537)
  for(const [j,level] of peaks.entries()){
    const h=2.4+level*.39,p=j/(peaks.length-1),x=35+530*p
    line(c,x,177-h,x,177+h,p<position?gold:'#a5c4d9',3.25)
  }
  const head=35+530*position
  const right=loop?505:565,thumb=35+(right-35)*position
  if(position>0)line(c,head,133,head,220,'#fff2c6ce',2.5)
  line(c,35,251,right,251,'#99b0c474',4)
  line(c,35,251,thumb,251,'#ffdfad',5)
  dot(c,thumb,251,10,'#ffe3a5')
  if(loop){
    dot(c,551,251,23,'#504838',gold,2)
    label(c,repeat,551,252,29,gold,650,'center')
  }
  c.restore()
}

// The two small walnut cabinets under the main monitor also appear in
// the closer shot. Tilt about the foot that is still touching the desk.
function desktopSpeaker(c:Pen,x:number,y:number,turn:number){
  c.save()
  c.translate(x,y)
  c.rotate(-.019)
  c.save()
  c.scale(1,.17)
  glow(c,2,-9,56,'#110d23c4')
  c.restore()
  panel(c,-33,-6,67,7,3,'#170f23ae')
  c.translate(-31,0);c.rotate(-.137*turn);c.translate(31,0)
  c.transform(1,0,-.015,1,0,0)
  panel(c,-35,-70,64,66,2.5,'#322231','#1a192c',1.6)
  c.beginPath()
  c.moveTo(-35,-70);c.lineTo(28,-70);c.lineTo(33,-64);c.lineTo(-30,-64)
  c.closePath();c.fillStyle=linear(c,-30,-70,-30,-64,'#855047','#b47760','#744038');c.fill()
  panel(c,-31,-65,64,64,2.6,linear(c,-31,-50,34,-52,'#8c4c3d','#5c3535','#6c4039','#47242b'),'#241e33',1.85)
  for(const i of [-27,-25,-17,-10,-2,9,21,29]){
    line(c,i,-62,i-.75,-4,'#f9aa6326',i%3===0?2:.85)
  }
  line(c,-28,-64,30,-64,'#e3ae8669',1.7)
  dot(c,1,-35,25,'#0e0e20','#271927',2)
  dot(c,1,-35,22.6,linear(c,3,-57,1,-11,'#111124','#4e4851','#151625','#47485c'))
  dot(c,1,-35,18.5,linear(c,1,-53,1,-16,'#09091c','#272840','#414259'),'#0b0c18',1.4)
  const cap=c.createRadialGradient(-2,-40,.5,1,-35,9)
  cap.addColorStop(0,'#727383');cap.addColorStop(.47,'#2c2d4a');cap.addColorStop(1,'#090b18')
  dot(c,1,-35,9,cap,'#12111d',1)
  glow(c,1,-6,7,'#4a92fa9b')
  dot(c,1,-6,1.4,'#d6f6ff')
  c.restore()
}

function archive(s:Surface){
  const {v,c}=s,cue=v.frame.shot.record
  const data=cue&&v.game.manifest.cutaways?.[cue.key]?.recording
  if(!data)return
  const {cursor,view,labels}=cue
  const clock=cue.voice?(v.voiceTime??v.elapsed):v.elapsed
  const animated=v.saves.prefs.motion&&!v.hidden&&v.mode==='story'
  const t=animated&&(!v.full||cue.voice)?Math.max(0,clock):Infinity
  const cabinets=cue.speakers
  if(cabinets){
    const turn=Array.isArray(cabinets)?1-ease(clamp((t-cabinets[0])/(cabinets[1]-cabinets[0]))):
      cabinets==='tilted'?1:0
    desktopSpeaker(c,746,667,turn)
    desktopSpeaker(c,1130,656,0)
  }
  if(view==='dim')fade(c,0,0,W,H,'#11142b35')
  let progress=cursor?.[0][1]||0
  if(cursor)for(let i=1;i<cursor.length;i++){
    const [time,p]=cursor[i],[start,a]=cursor[i-1]
    if(t<time){
      const portion=clamp((t-start)/(time-start))
      progress=a+(p-a)*(cue.playing?portion:ease(portion))
      break
    }
    progress=p
  }
  c.save()
  lcdClip(c,main)
  fade(c,675,259,572,330,view==='dim'?'#080e1e':'#101933')
  c.translate(707,284)
  if(view==='contacts'&&cue.contacts&&labels){
    const names=cue.contacts.map(role=>v.game.manifest.characters[role]?.displayName||'')
    for(const [i,name] of names.slice(0,-1).entries()){
      const x=260*(i%2),y=Math.floor(i/2)*63
      panel(c,x,y,245,55,7,'#1b2943')
      c.beginPath();c.arc(x+31,y+25,8,Math.PI,2*Math.PI)
      c.strokeStyle='#9babc4';c.lineWidth=3;c.stroke()
      panel(c,x+19,y+24,24,18,3,'#a4b0c6')
      dot(c,x+31,y+32,2.8,'#2a3754')
      label(c,name,x+61,y+28,27,'#bfcbdd',540,'left',180)
    }
    panel(c,0,194,505,67,8,'#392b40','#b57272',1.5)
    label(c,names[names.length-1],25,228,29,'#ffe4d7',570)
    label(c,labels[0],481,228,27,'#ffb4ab',570,'right')
  }else if(view==='list'&&labels){
    for(const [i,entry] of labels.entries()){
      const y=i*89
      panel(c,0,y,507,78,12,i===2?'#335376':'#203357',i===2?'#f8db9d':undefined,2)
      label(c,entry,27,y+40,29,i===2?gold:'#b2c7dc',570)
      for(let k=0;k<48;k++){
        const r=2+data.peaks[(k*2+13*i)%data.peaks.length]*.23
        line(c,227+5.35*k,y+39-r,227+5.35*k,y+39+r,i===2?gold:'#7490ae',3)
      }
    }
  }else if(view==='status'&&labels){
    labels.forEach((l,j)=>label(c,l,253,97+71*j,34,j?gold:white,560,'center',465))
  }else{
    if(labels){
      label(c,labels[0],253,25,29,gold,550,'center',498)
      c.translate(0,54)
    }
    recording(c,data,506,labels?210:264,progress,cue.loop,cue.playing&&progress<1)
  }
  c.restore()
}

function plate(c:Pen,img:HTMLImageElement,scale:number,x:number,y:number){
  if(scale<=1)c.drawImage(img,0,0,W,H)
  else{
    const w=W/scale,h=H/scale
    const a=img.naturalWidth/W,b=img.naturalHeight/H
    c.drawImage(img,clamp(x-w/2,0,W-w)*a,clamp(y-h/2,0,H-h)*b,w*a,h*b,0,0,W,H)
  }
}

function reflection(s:Surface){
  const {v,c,get}=s,photo=v.frame.shot.reflection
  if(!photo)return
  const img=get(v.game.backgrounds[photo.plate])
  if(!img)return
  const [x,y,w,h]=photo.rect
  c.save()
  // Feather the edges inside the pane to retain the sill and skyline.
  c.globalCompositeOperation='screen'
  for(let i=0;i<6;i++){
    const m=(i+.5)*w/66
    c.save()
    c.beginPath()
    c.rect(x+m,y+m*.5,w-2*m,h-m)
    c.clip()
    c.globalAlpha=1-(1-photo.opacity)**(1/6)
    c.drawImage(img,x,y,w,h)
    c.restore()
  }
  c.restore()
}

// Departure times are in the sequence of the answers. Screen positions
// retain the same order as the on-switch at the other end of the move.
function sleepLights(s:Surface){
  const {v,c}=s,shutdown=v.frame.shot.reveal?.sleep
  if(!shutdown)return
  const {ends,off,rect:[x,y,w,h]}=shutdown
  const t=v.voiceTime??v.elapsed-(v.frame.sound.voiceDelay||0)
  if(t>=off)return
  c.save()
  c.translate(x,y)
  fade(c,0,0,w,h,linear(c,0,0,w,h,'#162342','#202941','#17213a'))
  const spacing=w/(ends.length+1)
  v.game.shots.lights.forEach((person,i)=>{
    const u=(i+1)*spacing,r=h/2
    const end=ends.find(([key])=>key===person)![1]
    const color=v.game.manifest.characters[person]?.color||colorOf(v,person)
    panel(c,u-13,r-24,26,48,9,'#141d31','#7280a08c',1.6)
    line(c,u-6,r,u+6,r,'#8190ae',3)
    if(t>=end)return
    c.save()
    if(v.saves.prefs.motion)c.globalAlpha=ease((end-t)/.14)
    glow(c,u,r,30,color+'98')
    dot(c,u,r,8.5,color)
    dot(c,u,r-1,4.2,colorOf(v,person))
    c.restore()
  })
  c.restore()
}

export function drawBackdrop(s:Surface) {
  const {c,get,v}=s,{frame:f,game}=v
  const img=get(game.backgrounds[f.plate])
  const reveal=f.shot.reveal
  if(reveal&&(!reveal.timer||v.saves.prefs.motion)&&!v.hidden&&!v.full&&v.mode==='story'){
    const index=f.text.indexOf(reveal.after)
    // Visible letters include authored line breaks, unlike wrapped rows.
    const passed=v.visible-[...f.text.slice(0,index+reveal.after.length)].length
    const before=get(game.backgrounds[reveal.from])
    if(index>=0&&before){
      // A camera counts real time even at the slowest typewriter setting.
      // Other reveals follow the spoken line and its authored marker.
      if(revealPending(v)){
        c.drawImage(before,0,0,W,H)
        reflection(s)
        sleepLights(s)
        if(reveal.timer){
          const remaining=Math.max(1,Math.ceil(reveal.timer-v.elapsed))
          const anim=(remaining-reveal.timer+v.elapsed)%1
          c.save()
          dot(c,184,284,66,'#13152885','#ffffff5f',3)
          c.strokeStyle=white;c.lineWidth=5;c.beginPath()
          c.arc(184,284,66,-Math.PI/2,(1-anim)*2*Math.PI-Math.PI/2);c.stroke()
          label(c,String(remaining),184,284,65,white,620,'center')
          c.restore()
        }
        return before
      }
      const lift=reveal.rise
      if(img&&lift&&v.saves.prefs.motion&&passed<lift.letters){
        // Translate only the figure behind the foreground edge. Neither the
        // surrounding artwork nor the opaque rim follows its movement.
        c.drawImage(before,0,0,W,H)
        c.save()
        c.beginPath()
        for(const [x,y] of lift.rim)c.lineTo(x,y)
        c.closePath();c.clip()
        c.translate(0,lift.distance*(1-ease(passed/lift.letters)))
        c.beginPath()
        for(const [x,y] of lift.outline)c.lineTo(x,y)
        c.closePath();c.clip()
        c.drawImage(img,0,0,W,H)
        c.restore()
        return img
      }
    }
  }
  if(!img){
    const room=f.cg&&f.room
    const backup=room&&get(game.backgrounds[room])
    if(backup)c.drawImage(backup,0,0,W,H)
    else fade(c,0,0,W,H,linear(c,0,0,W,H,'#19203f','#31395f','#1f2843'))
  }
  else if(!f.cg||!artwork(c,get,game,f.cg,f.text,f.shot.pen,v.full?Infinity:v.visible)){
    const [zoom,x,y]=f.blocking.crop||[1,960,540]
    // The desk renderer projects both LCDs in the plate's own coordinates.
    plate(c,img,f.desk?1:zoom,x,y)
  }
  if(!reveal)reflection(s)
  if(f.shot.record)archive(s)
  if(f.shot.screen)drawWallScreen(s)
  if(f.shot.cards)wishCards(c,f.shot.cards,v.saves.prefs.motion&&!v.full?v.elapsed:Infinity)
  const lights=f.shot.signal
  if(lights&&passed(s,lights.after)&&(!f.shot.enter||!passed(s,f.shot.enter.after))){
    const row=game.shots.indicators?.[f.plate]
    if(row){
      // Measure the top edge of each monitor on its own background. The
      // lights must stay behind the people already sitting at the desk.
      const [x,y,pitch]=row
      const [zoom,u,w]=f.blocking.crop||[1,960,540]
      const flicker=v.saves.prefs.motion&&!v.full ? .89+.11*Math.sin(3.45*v.elapsed) : 1
      c.save()
      c.translate(W/2,H/2)
      c.scale(zoom,zoom)
      c.translate(-u,-w)
      c.globalAlpha=flicker
      for(const [i,actor] of lights.lights.entries()){
        const cx=x+(i-(lights.lights.length-1)/2)*pitch
        const color=game.manifest.characters[actor]?.color||colorOf(v,actor)
        glow(c,cx,y,1.38*pitch,color+'67')
        glow(c,cx,y,.53*pitch,color+'da')
        panel(c,cx-.29*pitch,y-5,.58*pitch,10,5,color)
        panel(c,cx-.23*pitch,y-2,.46*pitch,4,2,colorOf(v,actor))
      }
      c.restore()
    }
  }
  if(f.shot.effect==='shutter'&&v.saves.prefs.motion&&!v.full&&!v.hidden&&v.mode==='story'){
    const t=v.elapsed-(f.sound.fxDelay||0)
    // A single soft exposure change, without flashing the reading controls.
    if(t>=0&&t<.39){
      c.save()
      c.globalAlpha=.34*(1-ease(t/.39))
      fade(c,0,0,W,H,'#fff3db')
      c.restore()
    }
  }
  if(f.cg||f.desk)return img
  const t=v.saves.prefs.motion?v.elapsed:20
  switch(f.shot.effect) {
    case 'dawn':{
      c.save();c.globalCompositeOperation='screen'
      glow(c,1504,140,930,'#ffcfa738')
      for(let i=0;i<68;i++) {
        const x=910+(i*129.66)%1066+Math.sin(t*.71+i)*26
        const y=1047-((i*219+t*(6+i%6))%1056)
        c.globalAlpha=.33+.25*Math.sin(i+t*.86)
        dot(c,x,y,1.3+i%4,'#fff6c7')
      }
      c.restore();break
    }
    case 'rice':lunch(s,t);break
    case 'wave':monitor(s,t);break
    case 'boot':{
      c.save()
      const tone=v.game.shots.lights
      const times=[0,.111,.222,.333,.444,.555,.845]
      fade(c,628,170,424,233,linear(c,630,166,1034,399,'#14223f','#14213a','#1b253d'))
      line(c,669,279,1009,279,'#94bfe642')
      for(let i=0;i<tone.length;i++){
        const count=t-times[i],x=672+56*i
        if(count<0){dot(c,x,279,6,'#506180');continue}
        const color=colorOf(v,tone[i])
        glow(c,x,279,34,color+'6f')
        dot(c,x,279,9,color)
        star(c,x,279,6+10*(1-ease(count/.4)),white)
      }
      c.restore();break
    }
    case 'rain':rain(c,t);break
  }
  return img
}

// The handset is a separate overlay. The access log contains no signal
// trace, and neither surface provides a view through the closed door.
function monitor(s:Surface,t:number){
  const {v,c}=s,{stage,caption,note}=v.frame.shot
  const log=stage===2
  const a=ease(t/.32)
  c.save()
  c.globalAlpha=a
  c.translate(1263,437+86*(1-a))
  c.rotate(-.05)
  c.shadowColor='#04091a97';c.shadowBlur=49;c.shadowOffsetY=26
  panel(c,-331,-182,662,364,48,'#060918','#a2a9c1',3)
  c.shadowBlur=c.shadowOffsetY=0
  panel(c,-318,-169,636,338,36,linear(c,-318,-170,300,170,'#14203b','#233450','#101a35'))
  panel(c,-310,-38,15,76,8,'#080d19')
  label(c,caption||'',-260,-104,42,white,650)
  dot(c,log?27:65,-105,7,log?gold:'#79edce')
  label(c,note||'',266,-101,30,log?gold:'#b6ffe7',530,'right')
  line(c,-258,-61,265,-61,'#e8edff45')
  if(log){
    c.beginPath();c.arc(0,38,45,0,Math.PI*2);c.strokeStyle=gold;c.lineWidth=3;c.stroke()
    line(c,0,10,0,38,gold,4);line(c,0,38,19,51,gold,4)
  }else{
    for(let i=0;i<5;i++)line(c,-258,-39+35*i,265,-39+35*i,'#d9f1ff1a')
    for(let i=0;i<13;i++)line(c,-249+42*i,-39,-249+42*i,101,'#d9f1ff15')
    const end=stage===1?ease((t-.15)/1.75):1
    const spike=stage===1?.61:.28
    c.beginPath()
    let x=-258,y=67
    for(let p=0;p<=end;p+=.002){
      x=-258+p*523
      y=67+3*Math.sin(38*p)+2*Math.sin(121*p)-89*Math.exp(-(((p-spike)/.042)**2))
      if(p===0)c.moveTo(x,y)
      else c.lineTo(x,y)
    }
    c.strokeStyle='#90e8fe';c.lineWidth=4;c.shadowColor='#50daff';c.shadowBlur=10;c.stroke()
    dot(c,x,y,7,white);c.shadowBlur=0
  }
  panel(c,-93,145,186,6,3,'#edf4fcbd')
  c.restore()
}

function rain(c:Pen,t:number){
  c.save()
  fade(c,0,0,W,H,'#151f430e')
  for(let i=0;i<340;i++){
    const speed=550+(i*171)%880
    const y=((i*389+t*speed)%1400)-148
    const x=i*16783%2376-y*.22
    const d=10+(i%9)*6
    line(c,x,y,x-d*.22,y+d,(i%9===0?'#eef3ff71':'#d0d5ff36'),i%4*.41+.63)
  }
  c.restore()
}

function lunch(s:Surface,t:number){
  const {v,c}=s,{stage=1}=v.frame.shot
  fade(c,0,0,W,H,'#18203f3b')
  c.save();c.translate(960,413+16*(1-ease(t/.4)))
  const count=stage===3?12:stage
  const size=count===1?354:count===2?310:173
  const cols=count===12?6:count
  for(let i=0;i<count;i++){
    const progress=ease((t-i*.068)/.28)
    if(!progress)continue
    c.save()
    c.translate((i%cols-(cols-1)/2)*size*1.2,((i<6?0:1)-(count>6?.5:0))*size*1.18+50*(1-progress))
    c.rotate(.036*(i%3-1))
    c.scale(size/220,size/220)
    c.globalAlpha=progress
    c.shadowColor='#11163455';c.shadowBlur=28;c.shadowOffsetY=11
    panel(c,-110,-110,220,220,24,'#fff6e8')
    c.shadowColor='transparent'
    panel(c,-99,-99,198,198,18,linear(c,0,-100,0,100,'#c4dcfa','#ffdbaf'))
    c.scale(1,.28);dot(c,2,213,75,'#47344833');c.scale(1,1/.28)
    c.scale(1,.58);dot(c,0,-45,72,white)
    for(let j=0;j<42;j++)dot(c,56*Math.cos(j*2.5)*Math.sqrt(j/42),-52+52*Math.sin(j*2.5)*Math.sqrt(j/42),6,j%3?'#fffdf2':'#f2e5d1')
    c.scale(1,1/.58)
    panel(c,-25,50,50,11,5,'#244972')
    c.beginPath();c.moveTo(-76,-18);c.bezierCurveTo(-71,81,71,81,76,-18)
    c.quadraticCurveTo(0,7,-76,-18);c.fillStyle=linear(c,-76,0,76,30,'#5983a6','#2b577d','#1e365a');c.fill()
    c.beginPath();c.moveTo(-74,-9);c.quadraticCurveTo(0,16,74,-9);c.strokeStyle='#fff6dc';c.lineWidth=5;c.stroke()
    c.restore()
  }
  c.restore()
}

type Actor=Frame['actors'][number]
function passed(s:Surface,after:string|undefined) {
  const {v}=s
  if(!after||v.hidden||v.full||v.mode!=='story')return true
  const at=v.frame.text.indexOf(after)
  return at>=0&&v.visible>=[...v.frame.text.slice(0,at+after.length)].length
}
// Default to leaving the screen and entering the room together. Someone
// walking in through the café door can go off-screen a few words earlier.
export function pendingSeats(s:Surface){
  const {enter:cue,beats}=s.v.frame.shot
  if(!cue||passed(s,cue.outAfter||cue.after))return
  const ready=passed(s,cue.knockAfter)
  // The text holds bound the light, not the rate the user reads at.
  // After the knock dies down, wait in the seat until the answer.
  const start=cue.knockAfter?beats?.find(([mark])=>mark===cue.knockAfter)?.[1]:0
  const end=beats?.[beats.length-1]?.[1]
  const lit=ready&&s.v.elapsed>=(start??0)&&(end==null||s.v.elapsed<end)
  return {ids:cue.seats||cue.actors,lit}
}
function bust(s:Surface,a:Actor,x:number,eyeY:number,k:number,emphasise:boolean,occluded=false) {
  const {get,c}=s,img=get(a.art.file)
  if(!img)return
  const [ex,ey]=a.art.eyes
  c.save()
  if(emphasise&&a.active){
    glow(c,x,eyeY,Math.min(415,510*k),colorOf(s.v,a.id)+'41')
  }
  const l=Math.round(x-ex*k),t=Math.round(eyeY-ey*k)
  const w=Math.round(img.naturalWidth*k),h=Math.round(img.naturalHeight*k)
  const end=Math.floor((a.art.bottom+1)*h/img.naturalHeight)
  if(occluded||t+end>=H||end<160)c.drawImage(img,l,t,w,h)
  else {
    // A short waist crop may end in frame, especially with the text hidden.
    // Map identical source and destination intervals so the seams stay closed.
    const feather=Math.min(144,Math.round(h*.145)),start=end-feather
    const band=(y:number,dy:number)=>c.drawImage(img,0,y*img.naturalHeight/h,
      img.naturalWidth,dy*img.naturalHeight/h,l,t+y,w,dy)
    band(0,start)
    const alpha=c.globalAlpha
    for(let y=start;y<end;y+=4){
      const m=clamp((end-y-2)/feather,0,1)
      c.globalAlpha=alpha*m*m*(3-2*m)
      band(y,Math.min(end-y,4))
    }
    c.globalAlpha=alpha
  }
  const {v}=s,{frame:f}=v,{sign,tabletop}=f.shot
  if(sign?.actor===a.id||tabletop?.actor===a.id){
    c.translate(l,t);c.scale(w/img.naturalWidth,h/img.naturalHeight)
    if(sign?.actor===a.id&&passed(s,sign.after)){
      const visible=v.full||v.hidden||v.mode!=='story'?Infinity:v.visible
      paper(c,a.art,sign,sign.erase?inkProgress(f.text,sign.erase.after,visible):0)
    }
    if(tabletop?.actor===a.id)tableEdge(c,img,tabletop.tips)
  }
  c.restore()
}

function monitorDetail(s:Surface,t:number){
  const {c,get,v}=s,{frame:f}=v
  const feed=f.shot.lcd
  if(!feed)return
  const img=get(v.game.sprites[feed.sprite].file)
  if(!img)return
  const [zoom,x,y]=f.blocking.crop||[1,960,540]
  const [u,w,width,height]=feed.box
  const [other]=f.actors
  c.save()
  c.translate(W/2,H/2)
  c.scale(zoom,zoom)
  c.translate(-x,-y)
  glow(c,975,431,381,'#7aabfc50')
  c.save()
  lcdClip(c,main)
  fade(c,680,260,565,320,linear(c,678,255,1222,594,'#22204a','#596294','#363561'))
  glow(c,912,515,352,'#91f4ff78')
  for(let j=0;j<22;j++)star(c,684+j*221%554,268+j*217%294,j%3+1,'#ebf3ff8b')
  c.save()
  if(feed.shake&&t<.32&&!v.full){
    const k=1-ease(t/.32)
    c.translate(12*k*Math.sin(t*77),9*k*Math.cos(t*60))
  }
  c.translate(683,264)
  c.scale(558/width,314/height)
  c.translate(-u,-w)
  c.drawImage(img,u,w,width,height,u,w,width,height)
  if(feed.crown){
    const [cx,cy,size,after]=feed.crown
    const p=inkProgress(f.text,after,v.hidden||v.full||!v.saves.prefs.motion?Infinity:v.visible)
    if(p){
      c.translate(cx,cy)
      c.rotate(.2);c.scale(size/100,size/100)
      c.beginPath()
      c.moveTo(-34,0);c.lineTo(-49,-51);c.lineTo(-18,-29);c.lineTo(1,-65)
      c.lineTo(16,-32);c.lineTo(49,-53);c.lineTo(32,0)
      c.quadraticCurveTo(0,-6,-34,0)
      c.lineWidth=6;c.lineJoin='round';c.strokeStyle='#ee5669'
      c.fillStyle='#ffe384'
      c.setLineDash([345*p,350]);c.stroke()
      c.setLineDash([])
      if(p>=.98){
        c.fill();c.stroke()
        for(const [x,y] of [[-49,-51],[1,-65],[49,-53]])dot(c,x,y,6,'#fff6bd','#ee5669',4)
        star(c,0,-22,9,'#ff8784')
        star(c,-65,-21,8,'#fff5bf');star(c,64,-28,10,'#fff5bf')
      }
    }
  }
  c.restore()
  fade(c,683,265,557,313,linear(c,715,234,1064,446,'#ffffff21','#c5d3ff05','#a4acf60e'))
  c.restore()
  c.save()
  lcdClip(c,side,sideMask)
  fade(c,451,260,218,355,linear(c,482,261,592,590,'#27345a','#181a35'))
  if(other){
    const [ex,ey]=other.art.eyes
    const [gx,gy]=other.art.action?.gesture||other.art.eyes
    const k=Math.min(.28,90/(ey-other.art.top),78/Math.max(1,Math.abs(gx-ex)),144/Math.max(1,gy-ey))
    bust(s,other,561,392,k,true,true)
  }else{
    for(let j=0;j<32;j++){
      const h=5+Math.pow(Math.sin(j*.34),2)*Math.sin(j*.94+t*2)**2*27
      line(c,486+4.6*j,431-h,486+4.6*j,431+h,'#87c6e5',2.5)
    }
  }
  for(let j=0;j<7;j++)dot(c,503+j*18,296,4.5,['#92e7ce','#f7a55f','#bd8ef2','#6db6eb','#fa8fcf','#8ccde3','#fd8b87'][j])
  c.restore()
  c.restore()
}

function remoteBadge(f:Frame):[string,string]{
  if(f.blocking.inset)return ['共鸣沙盒','#96f8e4']
  if(f.cutaway)return ['异地连线','#ffd59a']
  if(/视频/.test(f.location)||(f.actors.some(a=>a.id==='liang')&&/^c0[26]_/.test(f.node.id)))
    return ['视频通话','#7ef2c9']
  if(f.actors.some(a=>a.id==='huang'||a.id==='film-li')||/电话|连线贴膜/.test(f.location))
    return ['语音通话','#7ef2c9']
  if(/耳/.test(f.location)||/^bg_(overpass|crossing|metro|cafe|storefront|copyshop|bakery|building|home_landing|eighty_steps|tea|wonton|street_bench|chestnuts|newsstand|market|bun|hardware|fruit|fried_noodles|noodle_shop|corner_store|east_bay|rooftop|park|alley|bridge)/.test(f.plate))
    return ['耳机通话','#96f8e4']
  if(f.plate==='bg_office_day')return ['手机连线','#9cc8ff']
  return ['屏幕连线','#96f8e4']
}

function distant(s:Surface,actors:Actor[],t:number,waiting?:readonly Actor['id'][]){
  const {c,get,v}=s,{frame:f}=v
  const inset=f.blocking.inset
  const choice=!!v.story.options.length
  const w=choice?(inset||actors.length>1?940:710):inset?1230:actors.length>1?1080:696,h=620
  const x=(choice?554:960)-w/2,y=112+14*(1-ease(t/.3))
  c.save()
  fade(c,0,0,W,H,'#11112d59')
  c.shadowColor='#11132995';c.shadowBlur=42;c.shadowOffsetY=17
  panel(c,x,y,w,h,28,'#222640')
  c.shadowColor='transparent'
  rectangle(c,x,y,w,h,28);c.clip()
  const page=f.shot.page
  const sheet=page&&v.game.shots.pages?.[page.id]
  const open=page&&sheet&&passed(s,page.openAfter)&&
    (!page.turnAt||!v.full&&!v.hidden&&v.mode==='story'&&v.elapsed<page.turnAt)
  const leaf=open&&get(v.game.backgrounds[sheet.plate])
  const plate=leaf||inset&&get(v.game.backgrounds[inset])
  if(plate)fit(c,plate,x,y,w,h)
  else{
    fade(c,x,y,w,h,linear(c,x,y,x+w,y+h,'#262b51','#475183','#242646'))
    for(let i=0;i<actors.length;i++)glow(c,x+w*(i+.5)/actors.length,y+h*.7,410,colorOf(v,actors[i].id)+'79')
    for(let i=0;i<78;i++)star(c,x+34+i*349%(w-68),y+56+i*123%(h-76),1.9+i%5,'#f3eeff44')
  }
  if(leaf&&sheet&&page){
    const lift=page.lift===true?1:!page.lift?0:v.saves.prefs.motion?
      ease(inkProgress(f.text,page.lift,v.full||v.hidden?Infinity:v.visible)):Number(passed(s,page.lift))
    c.save()
    c.translate(x,y)
    folio(c,sheet.lines,lift)
    c.restore()
  }
  const pitch=leaf?w*.43:w/actors.length
  const poses=actors.map((a,i)=>{
    const rise=Math.max(1,a.art.eyes[1]-a.art.top)
    const target=a.art.action?.gesture||a.art.eyes
    const dx=target[0]-a.art.eyes[0],dy=Math.max(0,target[1]-a.art.eyes[1])
    // Reserve the lower lip of the call for the vignette and subtitles.
    // A hand, page or instrument can need as much space as a face.
    const hand=510,head=22
    const k=Math.min(pitch/825,.676,238/rise,(hand-head)/(rise+dy),
      (hand-158)/Math.max(1,dy),(.62*pitch-30)/Math.max(1,Math.abs(dx)))
    const edge=pitch/2-39
    const aim=dx*k
    const shift=clamp(aim,-edge,edge)-aim
    return {a,i,k,shift,eye:Math.min(260,hand-dy*k)}
  })
  const eyeLine=Math.min(...poses.map(p=>p.eye))
  const active=actors.some(o=>o.active)
  for(const {a,i,k,shift,eye} of poses){
    if(waiting?.includes(a.id))continue
    const eyeY=Math.min(eye,Math.max(eyeLine+34,22+(a.art.eyes[1]-a.art.top)*k))
    bust(s,a,x+(leaf?w*.804:pitch*(i+.5))+shift,y+eyeY,k,active,eyeY+(a.art.bottom-a.art.eyes[1])*k>=h)
  }
  if(inset)drawSandboxScreen(s,x,y,w,h,t)
  fade(c,x,y+h-172,w,172,linear(c,0,y+h-172,0,y+h,'#0b122400','#121431bf'))
  const [info,light]=remoteBadge(f)
  font(c,23,540)
  const bw=Math.max(168,Math.ceil(c.measureText(info).width)+82)
  panel(c,x+19,y+17,bw,48,20,'#11152fc4','#cbdaf240',1)
  dot(c,x+45,y+41,6,light);label(c,info,x+25+bw/2,y+42,23,white,540,'center')
  panel(c,x+1.5,y+1.5,w-3,h-3,27,'transparent','#cbdaf2b3',3)
  c.restore()
}

export function drawCast(s:Surface) {
  const {c,get,v}=s,{frame:f}=v
  const {enter,leave}=f.shot
  const waiting=enter&&!passed(s,enter.after)?enter.actors:
    leave&&passed(s,leave.after)?leave.actors:undefined
  const actors=f.actors
  const n=actors.length
  const t=v.saves.prefs.motion?v.elapsed:20
  if(f.shot.lcd){monitorDetail(s,t);return}
  if(!n&&!f.blocking.inset||waiting?.length===n)return
  const choice=!!v.story.options.length
  const emphasis=actors.some(a=>a.active&&!waiting?.includes(a.id))
  if(f.blocking.mode==='remote'&&!f.blocking.portrait){distant(s,actors,t,waiting);return}
  if(f.blocking.portrait) {
    for(const [i,a] of actors.entries()){
      const r=n<=2?174:n<=4?130:102
      const cx=(f.desk?1512:choice?638:960)+(i-(n-1)/2)*(r*2+30),cy=f.desk?427:418
      c.save();c.shadowColor='#0d102e88';c.shadowBlur=20
      dot(c,cx,cy,r+7,'#171934dc',a.active?gold:white,4)
      c.shadowColor='transparent'
      face(c,get(a.art.file),a.art.eyes,cx,cy,r,164)
      c.restore()
    }
    return
  }
  if(choice&&f.desk){
    // Leave the LCD controls and the magnifier clear. In a breakfast
    // conversation the person at the table is just above the answers.
    const a=actors[0]
    const r=116
    const cx=1539,cy=230
    dot(c,cx,cy,r+5,'#182346',colorOf(v,a.id),4)
    face(c,get(a.art.file),a.art.eyes,cx,cy,r,183)
    return
  }
  const rightStage=!f.desk&&!choice&&!f.blocking.crop&&n===1&&(
    f.plate==='bg_audit_room_night'?1410:
    f.plate==='bg_garage_study_dusk'?1390:
    f.plate==='bg_hangzhou_desk_night'?1390:
    f.plate==='bg_edge_room_night'?1350:
    f.plate==='bg_starport_radio_dusk'?1245:0)
  const core=rightStage||(f.desk?1541:choice?538:f.shot.photos?1445:960)
  const span=f.desk?690:choice?986:1820
  const pitch=n<2?0:Math.min(choice?[0,0,500,324,237][n]||266:n===2?710:n===3?582:470,(span-312)/(n-1))
  const frequent=n>3
  const top=n===1&&f.blocking.close?374:n<=2?353:frequent?331:349
  const caps=[0,.885,.83,.736,.66,.59,.53,.48]
  const settings=actors.map((a,i)=>{
    if(choice&&n>=5){
      const back=Math.ceil(n/2),row=i<back?0:1
      const slots=row?n-back:back
      const left=538-(slots-1)*133
      const eye=row?476:243
      return {a,x:left+(i-row*back)*266,y:eye,k:Math.min(.43+row*.065,(eye-28)/(a.art.eyes[1]-a.art.top))}
    }
    // Preserve both the eyes and the action target above the subtitles.
    const action=a.art.action
    const eye=top+(frequent&&i%2?56:0)
    const rise=Math.max(1,a.art.eyes[1]-a.art.top)
    const factor=choice&&n>1?.87:1
    const focus=f.shot.detail
    const target=focus?.actor===a.id?focus.point:action?.gesture
    const gesture=target?Math.max(1,target[1]-a.art.eyes[1]):0
    const hand=f.shot.hand??(640+clamp((gesture-680)*.22,0,44))
    const limit=action?Math.min((hand-38)/(rise+gesture),(hand-224)/gesture,f.shot.scale||.885):1
    const k=Math.min((eye-38)/rise,limit,Math.max(.445,(caps[n]??.48)*factor*(f.blocking.close?1.1:1)*(frequent&&i%2?1.045:1)))
    return {a,x:core+(i-(n-1)/2)*pitch,y:Math.min(eye,hand-k*gesture),k}
  })
  if(n===2){
    const line=Math.min(...settings.map(p=>p.y))
    for(const p of settings)p.y=Math.min(p.y,Math.max(line+55,38+p.k*(p.a.art.eyes[1]-p.a.art.top)))
  }
  if(!f.desk)fade(c,0,0,W,H,'#16113610')
  const edge=!f.desk&&!f.blocking.crop&&v.game.shots.edges?.[f.plate]
  if(edge){
    c.save()
    c.beginPath()
    c.moveTo(0,0)
    for(const [x,y] of edge)c.lineTo(x,y)
    c.lineTo(W,0)
    c.closePath()
    c.clip()
  }
  settings.sort((l,r)=>l.y-r.y||Number(l.a.active)-Number(r.a.active))
  // Derive seating from the entire cast so nobody slides into an empty
  // seat between the light, the player's acknowledgement and the arrival.
  for(const {a,x,y,k} of settings){
    if(!waiting?.includes(a.id))bust(s,a,x,y,k,emphasis,!!edge)
  }
  if(edge)c.restore()
}
