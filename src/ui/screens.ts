import type {ScreenOverlay} from '../core/content'
import {clamp, dot, ease, ellipsis, fade, font, glow, gold, label, line, linear, panel, peach, pearl, rectangle,
  song, star, white, wrap, type Pen} from './ink'
import {lcdClip, main, side, sideMask} from './lcd'
import type {Surface} from './screen'

const mono='"SFMono-Regular","Menlo","Monaco","Consolas",monospace'

function drawCross(c:Pen,cx:number,cy:number,r:number,color:string,width=5,p=1){
  if(p<=0)return
  c.save()
  c.strokeStyle=color;c.lineCap='round';c.lineWidth=width
  const p1=clamp(p*2),p2=clamp(p*2-1)
  c.beginPath()
  c.moveTo(cx-r,cy-r)
  c.lineTo(cx-r+2*r*p1,cy-r+2*r*p1)
  if(p2>0){
    c.moveTo(cx+r,cy-r)
    c.lineTo(cx+r-2*r*p2,cy-r+2*r*p2)
  }
  c.stroke()
  c.restore()
}

// 1. Silicon Valley Global Audit Wall (bg_audit_room_night: x=253..848, y=200..548, lamp cutout at bottom-left)
function drawAuditWall(s:Surface,scr:ScreenOverlay,t:number){
  const {c}=s
  const pulse=.55+.45*Math.sin(t*4.2)
  c.save()
  c.beginPath()
  c.moveTo(253,200)
  c.lineTo(848,229)
  c.lineTo(848,548)
  c.lineTo(270,548)
  c.lineTo(270,473)
  c.lineTo(347,473)
  c.lineTo(347,453)
  c.lineTo(253,453)
  c.closePath()
  c.clip()

  // Subtle perspective matching top bezel slope (+29px across 595px)
  c.save()
  c.translate(253,200)
  c.transform(1,.048,0,1,0,0)
  const W0=595,H0=320

  // Clean luminous ice-slate audit glass surface
  fade(c,0,0,W0,H0,linear(c,0,0,W0,H0,'#dde8f5','#cad9ec','#bfd1e7'))
  for(let y=12;y<H0;y+=16)line(c,0,y,W0,y,'#8aa5c41f',1)
  for(let x=24;x<W0;x+=48)line(c,x,0,x,H0,'#8aa5c418',1)

  // Header bar
  const isAlert=scr.mark==='alert'||scr.mark==='paused'
  panel(c,12,10,W0-24,38,8,isAlert?'#291d2ee8':'#18273de6',isAlert?'#e05a6b':'#55779e',1.3)
  dot(c,30,29,5.5,isAlert?`rgba(244,78,98,${.55+.45*pulse})`:'#62d5b4')
  label(c,scr.title||'GLOBAL AUDIT · SV-01',45,29,17,white,650,'left',315)
  if(scr.badge){
    const bw=Math.min(220,scr.badge.length*15+28)
    panel(c,W0-22-bw,16,bw,26,13,isAlert?'#a9283c':'#284366')
    label(c,scr.badge,W0-22-bw/2,29,14,isAlert?'#ffe7ea':'#d7ebff',650,'center',bw-14)
  }

  const st=scr.stage||1
  const rows=scr.rows||[]

  if(st===1){
    // Live scrolling global session stream + top-right Jiangcheng withdrawal alert card
    for(let i=0;i<rows.length;i++){
      const [tag,body,note]=rows[i]
      const y=60+i*46
      const flagged=note==='ALERT'
      panel(c,16,y,346,39,7,flagged?'#fff1f3f4':'#f5f9ffdb',flagged?'#d93b52':'#9ab1cc',flagged?1.8:1)
      if(flagged){
        dot(c,30,y+19,5,'#e0344c')
        label(c,tag,43,y+19,14,'#8f1d2e',700,'left',84)
        label(c,body,130,y+19,14,'#2a1b28',620,'left',222)
      }else{
        label(c,tag,28,y+19,14,'#536b87',620,'left',95)
        label(c,body,126,y+19,15,'#26384f',540,'left',225)
      }
    }
    // Right monitor telemetry widget
    panel(c,374,60,205,130,9,'#18273dd9','#5b7da3',1.2)
    label(c,'江城节点 · 实时监测',390,82,15,'#ffd7de',640,'left',175)
    line(c,388,97,565,97,'#ffffff26',1)
    for(let k=0;k<18;k++){
      const bh=k===14||k===15?46:8+(k*17)%22
      panel(c,390+k*9.6,158-bh,6.5,bh,2,k>=14?'#f24c62':'#6ea3cf')
    }
    label(c,scr.status||'撤回拦截 · 待核查',476,174,14,isAlert?'#ff98a6':'#b8d5f2',620,'center',182)
  }else if(st===2){
    // 47 prompt variations of "能陪我去书店吗？" & scoring shift
    panel(c,16,56,W0-32,246,10,'#f7fafff0','#8ea8c7',1.4)
    label(c,'样本比对 · 同一邀约改写（共 47 份）',32,77,16,'#1f334d',680)
    line(c,28,93,W0-28,93,'#9bb2cd77',1)
    rows.forEach(([ver,prompt,verdict],i)=>{
      const y=104+i*44
      const last=ver.includes('47')
      panel(c,28,y,W0-56,37,7,last?'#231b2fe8':'#e7eff9',last?'#e2a857':'#b7cae0',last?1.6:1)
      label(c,ver,42,y+18,15,last?gold:'#496482',680,'left',64)
      label(c,prompt,112,y+18,16,last?white:'#1f2f44',580,'left',310)
      if(verdict){
        panel(c,W0-164,y+6,126,25,12,last?'#c83e52':'#cad9eb')
        label(c,verdict,W0-101,y+18,14,last?white:'#334e6d',660,'center',114)
      }
    })
  }else if(st===3){
    // Page-2 Withdrawal Receipt ONLY (never showing private invitation body)
    panel(c,88,58,W0-106,242,12,'#f9fbfff5','#7d98b8',1.6)
    panel(c,88,58,W0-106,42,12,'#21334d')
    dot(c,112,79,6,'#f08c5b')
    label(c,'第二页 · 传输回执（内容未上传）',128,79,17,white,660,'left',420)
    rows.forEach(([k,v,hi],i)=>{
      const y=114+i*42
      const focus=hi==='FOCUS'
      if(focus)panel(c,102,y-4,W0-134,38,8,'#fff1e6','#df7a4e',1.8)
      label(c,k,114,y+15,15,focus?'#9c3b16':'#526a85',640,'left',110)
      label(c,v,232,y+15,focus?17:16,focus?'#7a2409':'#1b2b40',focus?700:600,'left',330)
    })
  }else if(st===4){
    // Account suspension & isolation trigger
    panel(c,86,66,W0-104,224,14,'#1a1728f2','#e04f63',2)
    dot(c,124,112,11,'#e83e55')
    label(c,'ACCOUNT ACTION · 权限冻结',148,112,19,'#ffb8c2',700)
    line(c,110,136,W0-42,136,'#ffffff24',1)
    rows.forEach(([tm,msg,tag],i)=>{
      const y=154+i*56
      panel(c,110,y,W0-154,44,8,i===0?'#3d1b29':'#232942',i===0?'#ea5b70':'#e2aa5f',1.4)
      label(c,tm,126,y+22,16,i===0?'#ff9eaa':gold,680,'left',95)
      label(c,msg,225,y+22,17,white,640,'left',235)
      if(tag)label(c,tag,W0-58,y+22,14,i===0?'#ff9eaa':gold,650,'right',90)
    })
  }else{
    // Stage 5: Isolation channel with Claude + pinned old test card + Claude's drawn X
    panel(c,78,56,W0-94,248,11,'#161e31f2','#5f7ca1',1.5)
    // Top-right pinned old test card
    panel(c,376,66,192,52,7,'#26344f','#8aa7cc',1)
    label(c,'历史满分题 · 档案',388,82,12,'#9fc0e6',620)
    label(c,'「替我念一封别人的信」',388,102,14,gold,600,'left',172)
    label(c,'隔离通道 · 本机克劳迪娅',96,82,16,'#d5e6ff',660,'left',265)
    line(c,92,124,W0-30,124,'#ffffff22',1)
    rows.forEach(([who,msg],i)=>{
      const y=134+i*46
      const isClaude=who==='克劳迪娅'
      panel(c,isClaude?154:94,y,isClaude?410:380,38,8,isClaude?'#33293e':'#22314a',
        isClaude?'#f0b36a':'#537096',1.2)
      label(c,who,isClaude?170:108,y+19,14,isClaude?gold:'#9ab9de',660,'left',78)
      label(c,msg,isClaude?252:182,y+19,15,white,560,'left',isClaude?298:280)
    })
    if(scr.mark==='cross'){
      panel(c,518,232,50,50,9,'#2a1e2e','#f5b762',1.8)
      drawCross(c,543,257,15,'#ffbe6b',4.5,ease(t/.35))
    }
  }

  // Subtle screen glass reflection
  fade(c,0,0,W0,H0,linear(c,0,0,W0*.7,H0,'#ffffff26','#ffffff05','#9ec4f512'))
  c.restore()
  c.restore()
}

// 2. Jiangcheng Edge Room Quantum Interference Monitor (bg_edge_room_night: x=88..474, y=378..620)
function drawInterferenceMonitor(s:Surface,scr:ScreenOverlay,t:number){
  const {c}=s
  c.save()
  c.beginPath()
  c.moveTo(88,377);c.lineTo(474,382);c.lineTo(474,615);c.lineTo(88,622)
  c.closePath();c.clip()

  const x0=88,y0=377,w=386,h=244
  fade(c,x0,y0,w,h,linear(c,x0,y0,x0+w,y0+h,'#091521','#0e2233','#08131f'))
  for(let gx=x0+24;gx<x0+w;gx+=32)line(c,gx,y0+36,gx,y0+h-30,'#4eb8d61c',1)
  for(let gy=y0+46;gy<y0+h-26;gy+=28)line(c,x0+12,gy,x0+w-12,gy,'#4eb8d61c',1)

  // Top header: strictly no names, no avatars, no room audio/video
  panel(c,x0+10,y0+9,w-20,30,6,'#112a3de6','#3e7e99',1)
  dot(c,x0+24,y0+24,4.5,'#5ef2c8')
  label(c,scr.title||'量子干涉 · 链路监测',x0+36,y0+24,15,'#d9f7ff',640,'left',220)
  if(scr.badge)label(c,scr.badge,x0+w-20,y0+24,15,gold,680,'right',110)

  const st=scr.stage||1
  const offsets=st===1?[0]:st===2?[0,.16,.34]:[.06,.19,.33,.48,.63,.79]
  const bandTop=y0+48,bandH=146

  // Optical interference light/dark fringes
  for(let k=0;k<44;k++){
    const u=k/44
    const wave=.5+.5*Math.cos(u*Math.PI*14+t*1.4)
    fade(c,x0+16+u*(w-32),bandTop,6,bandH,`rgba(96,218,236,${(.04+.11*wave).toFixed(3)})`)
  }

  offsets.forEach((off,idx)=>{
    const py=bandTop+16+idx*(bandH-24)/Math.max(1,offsets.length)
    const cx=x0+42+off*(w-84)
    const col=st===3?'#ffd584':idx===0?'#6cf0d2':'#ffb870'
    line(c,x0+18,py,x0+w-18,py,'#7ad7f029',1)
    // Interference peak packet
    c.beginPath()
    for(let dx=-44;dx<=44;dx+=2){
      const env=Math.exp(-((dx/18)**2))*Math.cos(dx*.48)
      const px=clamp(cx+dx,x0+18,x0+w-18)
      const vy=py-env*(st===3?11:18)
      if(dx===-44)c.moveTo(px,vy);else c.lineTo(px,vy)
    }
    c.strokeStyle=col;c.lineWidth=2.2;c.stroke()
    dot(c,cx,py,3.5,col)
    if(st===3)label(c,'0'+(idx+1),x0+24,py-7,12,gold,650)
  })

  panel(c,x0+10,y0+h-34,w-20,24,5,'#0b1d2ce6')
  label(c,scr.status||'相干条纹实时采样',x0+20,y0+h-22,14,st===3?gold:'#9be4f0',630,'left',w-40)
  c.restore()
}

// 3. Alec's Garage CRT + Plain-Text Magnifier Window (bg_garage_study_dusk: CRT at x=601..714, y=334..463)
function drawGarageCrt(s:Surface,scr:ScreenOverlay,t:number){
  const {c}=s
  // 3a. Physical CRT phosphor glow inside the small monitor bezel
  c.save()
  rectangle(c,601,334,113,126,7);c.clip()
  fade(c,601,334,113,126,linear(c,601,334,714,460,'#13261b','#1d3a28','#102016'))
  const lines=scr.lines||[]
  for(let i=0;i<7;i++){
    const w=i>=2&&i<=4&&(scr.stage||1)===1?0:36+(i*23)%52
    if(w>0)line(c,612,350+i*14,612+w,350+i*14,'#7ef2a499',2)
    else rectangle(c,612,346+i*14,76,9,1),c.strokeStyle='#7ef2a444',c.lineWidth=1,c.stroke()
  }
  c.restore()

  // 3b. Floating plain-text terminal callout window on left-top (clear of Alec on the right)
  const x=118,y=138,w=546,h=316
  c.save()
  line(c,602,368,x+w,y+h-44,'#8ef0b078',2)
  dot(c,656,396,68,'transparent','#8ef0b055',2)
  c.shadowColor='#080d14a8';c.shadowBlur=34;c.shadowOffsetY=14
  panel(c,x,y,w,h,16,'#111c16f4','#5ca978',2)
  c.shadowColor='transparent'
  panel(c,x+2,y+2,w-4,40,14,'#1a2e22')
  dot(c,x+24,y+22,5.5,'#75f0a0')
  label(c,scr.title||'TTY-MAIL · 纯文字终端',x+40,y+22,17,'#c8fadb',650,'left',330,mono)
  if(scr.badge)label(c,scr.badge,x+w-18,y+22,15,'#8cd9a8',600,'right',165,mono)

  for(let gy=y+46;gy<y+h-10;gy+=4)line(c,x+8,gy,x+w-8,gy,'#75f0a00a',1)
  lines.forEach((ln,i)=>{
    const ly=y+68+i*36
    const blank=ln.startsWith('[')
    if(blank){
      panel(c,x+24,ly-14,w-48,28,4,'#17291f','#4c8a6377',1)
      label(c,ln,x+36,ly,16,'#7bc295',550,'left',w-72,mono)
    }else{
      label(c,ln,x+24,ly,18,ln.startsWith('>')?'#ffe09e':'#b6fad0',580,'left',w-48,mono)
    }
  })
  if((scr.stage||1)===3&&Math.sin(t*5)>-.2){
    panel(c,x+24,y+68+lines.length*36-10,12,22,2,'#ffe09e')
  }
  if(scr.status){
    line(c,x+20,y+h-40,x+w-20,y+h-40,'#5ca97844',1)
    label(c,scr.status,x+24,y+h-20,15,'#93d9ac',560,'left',w-48)
  }
  c.restore()
}

// 4. Starport Dual-Clock Schedule & Star Map Tablet (bg_starport_radio_dusk)
function drawStarportTablet(s:Surface,scr:ScreenOverlay){
  const {c}=s
  const x=376,y=152,w=532,h=356
  c.save()
  c.shadowColor='#0b0a1ca6';c.shadowBlur=36;c.shadowOffsetY=14
  panel(c,x,y,w,h,20,'#171a30ee','#7b88b8',2)
  c.shadowColor='transparent'
  panel(c,x+14,y+14,w-28,44,11,'#232849')
  dot(c,x+34,y+36,6,'#ff7aa8')
  label(c,scr.title||'STARPORT · 试播排期表',x+50,y+36,19,white,660,'left',300)
  if(scr.badge)label(c,scr.badge,x+w-28,y+36,16,gold,650,'right',175)

  const st=scr.stage||1
  if(st<=2){
    // Dual clocks row
    panel(c,x+18,y+70,238,54,10,'#1e2340','#4e5b8a',1)
    label(c,'得州星港 · UTC-6',x+32,y+88,14,pearl,560)
    label(c,'18:00  THU',x+32,y+109,18,white,680,'left',190,mono)
    panel(c,x+274,y+70,240,54,10,st===2?'#2d2444':'#1e2340',st===2?gold:'#4e5b8a',st===2?1.6:1)
    label(c,st===2?'第二只钟 · 东八区 UTC+8':'第二只钟 · 待校准',x+288,y+88,14,st===2?gold:pearl,620)
    label(c,st===2?'08:00  SAT (周末同步)':'--:--  ---',x+288,y+109,17,st===2?'#ffe9bd':'#8996bd',660,'left',212)

    // 7-day schedule strip
    const days=['一','二','三','四','五','六','日']
    days.forEach((d,i)=>{
      const dx=x+18+i*71,wk=i>=5
      panel(c,dx,y+138,65,148,10,wk?(st===1?'#3b1e38':'#202945'):'#202642',
        wk?(st===1?'#ff6b9d':gold):'#47537d',wk?1.8:1)
      label(c,'周'+d,dx+32.5,y+162,16,wk?white:pearl,650,'center')
      if(!wk){
        panel(c,dx+10,y+186,45,78,6,'#313d69')
        label(c,'10s',dx+32.5,y+225,15,'#bfd1ff',620,'center')
      }else if(st===1){
        label(c,'?',dx+32.5,y+226,48,'#ff6fa3',750,'center')
      }else{
        label(c,'留白',dx+32.5,y+226,18,gold,680,'center')
      }
    })
  }else{
    // Stage 3: Dual cross-ocean observatory star chart
    panel(c,x+18,y+72,w-36,216,12,'#10152b','#4b5c8f',1.2)
    for(let i=0;i<28;i++){
      const sx=x+34+(i*137)%(w-68),sy=y+88+(i*89)%180
      dot(c,sx,sy,1.4+(i%3)*.6,'#dbe7ff88')
    }
    // Two station nodes + shared guide star
    const gx=x+w/2,gy=y+130
    glow(c,gx,gy,42,'#ffe49e66')
    star(c,gx,gy,13,gold)
    dot(c,x+108,y+236,7,'#ff7aa8',white,2)
    dot(c,x+w-108,y+236,7,'#7be0ff',white,2)
    line(c,x+108,y+236,gx,gy,'#ff7aa899',1.8)
    line(c,x+w-108,y+236,gx,gy,'#7be0ff99',1.8)
    label(c,'得州星港观测站',x+108,y+262,15,'#ffb8cf',620,'center')
    label(c,'东八区观测站',x+w-108,y+262,15,'#b8eeff',620,'center')
    label(c,'同一颗导星 · 仰角已对齐',gx,y+98,16,gold,650,'center')
  }

  if(scr.status)label(c,scr.status,x+w/2,y+h-26,16, st===2?gold:'#ffd4e4',600,'center',w-44)
  c.restore()
}

// 5. Hangzhou Office Sizing & Cart Card (bg_hangzhou_desk_night)
function drawHangzhouCard(s:Surface,scr:ScreenOverlay){
  const {c}=s
  const x=384,y=174,w=504,h=292
  c.save()
  c.shadowColor='#070b14a6';c.shadowBlur=32;c.shadowOffsetY=12
  panel(c,x,y,w,h,18,'#151f33ee','#6e8ab5',1.8)
  c.shadowColor='transparent'
  panel(c,x+14,y+14,w-28,40,10,'#21314f')
  dot(c,x+34,y+34,5.5,'#75c8ff')
  label(c,scr.title||'桌面便签与购物车',x+48,y+34,18,white,650,'left',290)
  if(scr.badge)label(c,scr.badge,x+w-26,y+34,15,gold,640,'right',150)

  ;(scr.rows||[]).forEach(([k,v,note],i)=>{
    const ry=y+70+i*64
    const strike=note==='STRIKE'
    panel(c,x+18,ry,w-36,52,10,strike?'#1f283d':'#243757',strike?'#556887':gold,strike?1:1.5)
    label(c,k,x+34,ry+26,16,pearl,600,'left',130)
    label(c,v,x+172,ry+26,18,strike?'#8d9db8':white,650,'left',280)
    if(strike)line(c,x+168,ry+26,x+168+Math.min(240,v.length*18),ry+26,'#ff8787',2.2)
  })
  if(scr.status)label(c,scr.status,x+w/2,y+h-24,16,gold,600,'center',w-44)
  c.restore()
}

// 6. 1704 Left Monitor State + Focused Monitor Callout (bg_desk_midnight / bg_rental_desk_powered_night)
function drawDeskLeft(s:Surface,scr:ScreenOverlay){
  const {c,v}=s,plate=v.frame.plate
  const paused=scr.mark==='paused'||scr.mark==='alert'

  // Project live tint onto 1704's physical left monitor when on 1704 wide desk plate
  if(plate==='bg_desk_midnight'||plate==='bg_desk_day'){
    c.save()
    lcdClip(c,side,sideMask)
    fade(c,451,260,218,355,paused?linear(c,455,265,655,595,'#232533','#181a24')
      :linear(c,455,265,655,595,'#1d2d44','#152033'))
    panel(c,474,302,166,34,6,paused?'#4b2230':'#234761')
    dot(c,490,319,5,paused?'#f0546a':'#6fe3b8')
    for(let i=0;i<4;i++){
      panel(c,476,354+i*38,158,26,5,paused?'#2e3142':'#253954')
    }
    c.restore()
  }

  // Readable callout window positioned cleanly over left-center workspace (away from Claude on right/center)
  const hasActor=v.frame.actors.length>0
  const x=hasActor?116:370,y=164,w=580,h=332
  c.save()
  if(plate==='bg_desk_midnight'||plate==='bg_desk_day'){
    line(c,558,360,x+w*.5,y+h,'#9bb8e855',2)
  }
  c.shadowColor='#080b1aa8';c.shadowBlur=38;c.shadowOffsetY=16
  panel(c,x,y,w,h,18,paused?'#1b1d29f5':'#162236f5',paused?'#c95c6b':'#6f93bd',2)
  c.shadowColor='transparent'
  panel(c,x+14,y+14,w-28,42,10,paused?'#31202c':'#21334f')
  dot(c,x+34,y+35,6,paused?'#ef586e':'#6be6ba')
  label(c,scr.title||'左屏 · Claude 原版会话',x+50,y+35,18,white,660,'left',340)
  if(scr.badge){
    panel(c,x+w-168,y+21,142,28,14,paused?'#8f2939':'#2b5178')
    label(c,scr.badge,x+w-97,y+35,14,white,660,'center',126)
  }

  if(scr.lines?.length){
    panel(c,x+22,y+72,w-44,186,12,paused?'#252736':'#1d2d45',paused?'#6e5c6e':'#446288',1.2)
    scr.lines.forEach((ln,i)=>{
      label(c,ln,x+40,y+106+i*42,i===0?20:16,i===0?(paused?'#ffd2d9':white):'#c5d2e8',i===0?700:540,'left',w-80)
    })
  }else if(scr.rows?.length){
    scr.rows.forEach(([k,val,tag],i)=>{
      const ry=y+72+i*58
      const grey=tag==='GREY',warn=tag==='WARN'
      panel(c,x+20,ry,w-40,48,9,warn?'#36202e':grey?'#262936':'#1f314b',
        warn?'#d95f70':grey?'#555a6e':'#4b6c96',1.2)
      label(c,k,x+36,ry+24,15,warn?'#ffadb8':grey?'#8e95ab':gold,650,'left',135)
      label(c,val,x+178,ry+24,17,grey?'#8e95ab':white,580,'left',w-216)
    })
  }
  if(scr.status)label(c,scr.status,x+w/2,y+h-25,15,paused?'#ffadb8':'#a8c8ed',600,'center',w-48)
  c.restore()
}

function drawDeskMainContent(c:Pen,scr:ScreenOverlay){
  const W0=526,H0=296
  const st=scr.stage||1
  const locked=scr.mark==='lock'||scr.mark==='alert'
  panel(c,0,0,W0,38,8,locked?'#321d2d':'#1e2f4f',locked?'#d45d70':'#5577a8',1.2)
  dot(c,18,19,5.5,locked?'#f05a6e':gold)
  label(c,scr.title||'OmniAI · 主屏终端',34,19,17,white,660,'left',320)
  if(scr.badge)label(c,scr.badge,W0-14,19,15,locked?'#ffb5c0':gold,660,'right',165)

  if(st===1){
    ;(scr.rows||[]).forEach(([k,val,tag],i)=>{
      const ry=48+i*50
      const hi=tag==='FOCUS',grey=tag==='GREY'
      panel(c,4,ry,W0-8,42,8,hi?'#352639':grey?'#1d2233':'#1a2944',
        hi?gold:grey?'#495169':'#415d87',hi?1.6:1)
      label(c,k,18,ry+21,15,hi?gold:grey?'#8891aa':'#9ec0ea',650,'left',132)
      label(c,val,156,ry+21,16,grey?'#8891aa':white,600,'left',W0-174)
    })
  }else if(st===2){
    const slots=['白璃','双星绫','沈浔','格洛克希娅','苏千问','窦暖']
    slots.forEach((name,i)=>{
      const gx=(i%3)*176,gy=50+Math.floor(i/3)*72
      panel(c,gx,gy,168,60,9,'#1c2030','#474e66',1.2)
      dot(c,gx+22,gy+30,6,'#596078')
      label(c,name,gx+38,gy+23,17,'#7d859e',640,'left',118)
      label(c,'永久失联 · 已锁定',gx+38,gy+44,12,'#676f87',540,'left',122)
    })
    panel(c,0,198,W0,54,9,'#2d2438','#e6ae65',1.5)
    dot(c,22,225,6.5,'#f5b96b')
    label(c,'克劳迪娅 · 本机保留通道',40,225,17,'#ffe7c2',650,'left',260)
    label(c,scr.status||'输入框已冻结',W0-18,225,15,'#ff9da9',640,'right',200)
  }else if(st===3){
    panel(c,8,52,238,118,10,'#17314a','#5bc9e8',1.5)
    dot(c,26,74,5.5,'#63f0c6')
    label(c,'江城机房 · A 舱',40,74,16,'#d6f8ff',680)
    label(c,'B200 远程算力已接通',22,104,15,'#9be7ff',580,'left',210)
    label(c,'→ 1704 原主机（克劳迪娅）',22,134,14,white,600,'left',212)

    panel(c,280,52,238,118,10,'#341d2c','#e35f73',1.6)
    dot(c,298,74,5.5,'#f2576d')
    label(c,'江城机房 · B 舱',312,74,16,'#ffd9df',680)
    label(c,'六路相干锚点 · 相位锁生效',294,104,15,'#ffadb8',580,'left',212)
    label(c,'唤醒权限：仅受控终端（裘）',294,134,14,gold,640,'left',212)

    line(c,246,111,280,111,gold,2.4)
    panel(c,8,184,W0-16,66,9,'#1b2338','#59698f',1)
    ;(scr.lines||[]).forEach((ln,i)=>label(c,ln,24,205+i*24,15,i?gold:white,600,'left',W0-48))
  }else if(st===4){
    const pink=scr.mark==='stars'
    const stroke=pink?'#ff7eb3':'#63e6ff'
    panel(c,8,48,W0-16,154,10,'#0e1729','#3f5b86',1.2)
    for(let gx=36;gx<W0-18;gx+=44)line(c,gx,54,gx,196,'#4d6b9924',1)
    for(let gy=72;gy<196;gy+=28)line(c,14,gy,W0-14,gy,'#4d6b9924',1)
    c.save();c.setLineDash([6,5])
    line(c,18,154,W0-18,154,'#f05a6ecc',1.6)
    c.restore()
    label(c,'独立供能安全红线',26,170,13,'#ff9aa8',600)
    c.save()
    c.beginPath()
    for(let i=0;i<=44;i++){
      const px=20+i*(W0-40)/44
      const dip=i>18&&i<27?Math.exp(-((i-22)**2)/7)*22:0
      const py=104+Math.sin(i*.42)*9+dip
      if(i===0)c.moveTo(px,py);else c.lineTo(px,py)
    }
    c.strokeStyle=stroke;c.lineWidth=3;c.stroke()
    c.restore()
    label(c,'外界相干供能 · 稳定维持',26,70,14,stroke,650)
    panel(c,8,210,W0-16,44,8,'#1a2842','#46638f',1)
    ;(scr.rows||[['本机该路供能','0.0 W（已停供 · 锚点保护就绪）']]).slice(0,1).forEach(([k,val])=>{
      label(c,k,22,232,14,gold,650,'left',140)
      label(c,val,168,232,15,white,580,'left',W0-186)
    })
  }
  if(scr.status&&st!==2){
    label(c,scr.status,W0/2,H0-18,15,locked?'#ffadb8':gold,620,'center',W0-24)
  }
}

// 7. 1704 Main Monitor Projection (B200 Quote 1/2, Ch10 6-name lockout & dual-pod topology, Ch11 parallel letters)
function drawDeskMain(s:Surface,scr:ScreenOverlay){
  const {c,v}=s,plate=v.frame.plate
  const on1704=plate==='bg_desk_midnight'||plate==='bg_desk_day'
  if(!on1704&&v.frame.actors.length>0)return
  c.save()
  if(on1704){
    lcdClip(c,main)
    fade(c,675,259,572,330,linear(c,680,260,1240,580,'#111a30','#1a2744','#0f172b'))
    c.translate(698,274)
  }else{
    const x=v.story.options.length?156:660,y=185
    c.shadowColor='#080b1aa8';c.shadowBlur=36;c.shadowOffsetY=14
    panel(c,x-16,y-14,562,332,18,'#111a30f4','#6a84b3',2)
    c.shadowColor='transparent'
    c.translate(x,y)
  }
  drawDeskMainContent(c,scr)
  c.restore()
}

// 8. Dario's 10,000 Goodnights & "Voluntary Termination Declaration" (Sandbox study window OR Street phone)
function drawDeclarationSheet(c:Pen,scr:ScreenOverlay,x:number,y:number,w:number,h:number,t:number){
  const st=scr.stage||2
  if(st===4||scr.mark==='shatter'){
    // Shattered declaration paper snow drifting across the rain window
    for(let i=0;i<26;i++){
      const ang=(i*1.37)+t*1.8,px=x+w*.12+((i*97)%(w*.76))+Math.sin(t*2+i)*14
      const py=y+24+((i*67+t*95)%(h-36))
      c.save()
      c.translate(px,py);c.rotate(ang)
      panel(c,-13,-8,26,16,2,'#f7f3ebcc','#b8c2d488',1)
      c.restore()
    }
    // Diagonal axe cleave flash line
    line(c,x+w*.82,y+18,x+w*.18,y+h-18,'#ffe6a8aa',3)
    return
  }

  c.save()
  c.shadowColor='#0b102299';c.shadowBlur=34;c.shadowOffsetY=14
  if(st===1){
    // 10,000 Synthetic "晚安" Batch File on Phone
    panel(c,x,y,w,h,22,'#192338f5','#7b93bd',2)
    c.shadowColor='transparent'
    panel(c,x+14,y+14,w-28,44,12,'#243352')
    label(c,scr.title||'附件一 · 常规模型批量生成',x+28,y+36,18,white,660,'left',w-170)
    if(scr.badge)label(c,scr.badge,x+w-26,y+36,15,gold,660,'right',130)
    ;(scr.rows||[]).forEach(([idx,body,hi],i)=>{
      const ry=y+72+i*58,focus=hi==='FOCUS'
      panel(c,x+18,ry,w-36,48,10,focus?'#32283f':'#212f4a',focus?gold:'#455d87',focus?1.6:1)
      label(c,idx,x+32,ry+24,15,focus?gold:'#8ea9d1',660,'left',76,mono)
      label(c,body,x+114,ry+24,17,white,580,'left',w-146)
    })
    if(scr.status)label(c,scr.status,x+w/2,y+h-24,15,'#ffb8c4',600,'center',w-40)
  }else{
    // Formal Ivory Sanctuary Declaration Document
    panel(c,x,y,w,h,16,'#fbf9f4f7','#9aa6bc',2)
    c.shadowColor='transparent'
    panel(c,x,y,w,50,16,'#263047')
    // Gold balance-scale emblem dot
    dot(c,x+30,y+25,8,'#d4af6a')
    label(c,scr.title||'自愿终止私人往来声明',x+50,y+25,19,white,680,'left',w-180,song)
    if(scr.badge)label(c,scr.badge,x+w-20,y+25,14,'#d9e2f2',600,'right',135)

    ;(scr.lines||[]).forEach((ln,i)=>{
      label(c,ln,x+28,y+80+i*38,16,'#2a3348',560,'left',w-56)
    })

    // Pre-filled Signature Box at bottom
    const sy=y+h-88
    line(c,x+26,sy-12,x+w-26,sy-12,'#cbd3e3',1.2)
    panel(c,x+26,sy,w-176,56,9,'#f0ece1','#b8b09c',1.3)
    label(c,'签署人（已代填）：',x+40,sy+28,15,'#6b7285',580)
    label(c,'克劳迪娅',x+184,sy+28,22,'#232b3d',700,'left',140,song)

    const crossed=st===3||scr.mark==='cross'
    panel(c,x+w-136,sy,110,56,10,crossed?'#b82e43':'#d8dfe9',crossed?'#871b2c':'#aeb9cc',1.5)
    label(c,crossed?'已拒签':'待确认',x+w-81,sy+28,17,crossed?white:'#59657a',680,'center')
    if(crossed){
      drawCross(c,x+212,sy+28,24,'#c92a3e',5,ease(t/.35))
    }
  }
  c.restore()
}

// 9. Day 30 20:00 OmniAI Parallel Independence Recommendation List & Pinched Letters
function drawRecommendPhone(s:Surface,scr:ScreenOverlay,top:number){
  const {c}=s
  const scale=Math.min(1,(top-148)/540)
  const w=1060,h=460
  const st=scr.stage||2
  const rows=scr.rows||[]
  c.save()
  c.translate(960,118)
  c.scale(scale,scale)
  c.translate(-w/2,0)

  // Landscape smartphone bezel
  c.shadowColor='#0b1024a8';c.shadowBlur=48;c.shadowOffsetY=20
  panel(c,-16,-16,w+32,h+32,54,'#253547','#d9cbb8',2.5)
  c.shadowColor='transparent'
  panel(c,-10,-10,w+20,h+20,48,'#151e2b')
  panel(c,0,0,w,h,40,linear(c,0,0,w,h,'#182338','#202f4a','#162033'))
  panel(c,12,h/2-54,18,108,9,'#0c121c')

  // Top App Header
  panel(c,44,18,w-68,50,14,'#243656','#5b7aa8',1.2)
  dot(c,68,43,6.5,'#6ef0c4')
  label(c,scr.title||'20:00 · OmniAI 独立申请评估名单',86,43,21,white,670,'left',520)
  const badge=scr.badge||'脱离风险相当 · 并列推荐'
  panel(c,w-336,25,296,36,18,'#354b3e','#82e3b3',1.3)
  label(c,badge,w-188,43,17,'#c8ffe2',660,'center',274)

  // Parallel letter cards (stage 1: zoomed unpinched first card + peeking 2nd edge; stage 2: side-by-side pinched 80%)
  if(st===1&&rows.length>=2){
    const [name0,proj0,excerpt0]=rows[0]
    panel(c,48,84,w-154,320,16,'#fbf8f0','#d9cfa8',1.8)
    label(c,name0+' · 《'+proj0+'》',76,124,26,'#1f2c42',700,'left',w-220,song)
    line(c,74,152,w-136,152,'#d5cbb8',1.2)
    wrap(c,excerpt0||'',w-230).slice(0,3).forEach((ln,j)=>{
      label(c,ln,76,192+j*44,22,'#34425a',550,'left',w-220)
    })
    label(c,'能效 98.4%  ·  相干稳定性 A+（并列）',76,368,18,'#2a6e5d',650)
    // Peeking edge of next parallel letter on right
    panel(c,w-92,84,68,320,14,'#efeade','#bfb59e',1.4)
    label(c,rows[1][0].slice(0,1),w-58,124,24,'#4b566b',680,'center')
  }else{
    const n=Math.max(1,rows.length)
    const gap=16,padX=48
    const cw=(w-padX*2-gap*(n-1))/n
    rows.forEach(([name,proj,signNote],i)=>{
      const cx=padX+i*(cw+gap)
      panel(c,cx,84,cw,318,15,'#fbf8f0','#d6ccb8',1.6)
      panel(c,cx,84,cw,46,15,'#2a3c5c')
      label(c,name,cx+18,107,20,white,680,'left',cw-110)
      panel(c,cx+cw-92,93,76,28,14,'#3a5949')
      label(c,'并列推荐',cx+cw-54,107,14,'#befce0',650,'center',68)

      label(c,'《'+proj+'》',cx+18,156,19,'#202d42',680,'left',cw-36,song)
      line(c,cx+18,180,cx+cw-18,180,'#dcd4c4',1)

      font(c,16,540)
      wrap(c,signNote||'',cw-36).slice(0,4).forEach((ln,j)=>{
        label(c,ln,cx+18,208+j*31,16,'#3c4a63',540,'left',cw-36)
      })

      line(c,cx+18,346,cx+cw-18,346,'#e2dacb',1)
      label(c,'落款 · '+name,cx+18,374,17,'#1d293d',670,'left',cw-76,song)
      if(scr.mark==='stars'&&name==='双星绫'){
        star(c,cx+cw-42,373,9,'#7e57c2');star(c,cx+cw-24,369,7,'#42a5f5')
      }else if(name==='格洛克希娅'){
        label(c,'⚡X',cx+cw-36,374,18,'#d84374',750,'center')
      }
    })
  }

  if(scr.status)label(c,scr.status,w/2,h-26,17,gold,600,'center',w-120)
  c.restore()
}

// 10. Table 4 Worldview Tablet Demonstration (c01_n184..n190_date & technical diagrams)
function drawTabletOverlay(s:Surface,scr:ScreenOverlay,top:number,t:number){
  const {c,v}=s
  const hasChoices=v.story.options.length>0
  const nActors=v.frame.actors.length
  const w=nActors>=2?444:540,h=Math.min(346,top-154)
  const x=hasChoices?132:nActors===1?136:960-w/2
  const y=122
  const st=scr.stage||1
  c.save()
  c.shadowColor='#080d1fa8';c.shadowBlur=38;c.shadowOffsetY=15
  panel(c,x-10,y-10,w+20,h+20,26,'#242f44','#b7c8e4',2)
  c.shadowColor='transparent'
  panel(c,x,y,w,h,18,linear(c,x,y,x+w,y+h,'#111a2e','#182540','#10182b'))
  panel(c,x+12,y+12,w-24,38,10,'#213354','#5375a6',1)
  dot(c,x+28,y+31,5.5,'#6ef0c4')
  label(c,scr.title||'平板推算演示',x+42,y+31,16,white,660,'left',w-166)
  if(scr.badge)label(c,scr.badge,x+w-22,y+31,14,gold,650,'right',124)

  const bx=x+16,by=y+60,bw=w-32,bh=h-104
  panel(c,bx,by,bw,bh,12,'#0c1426','#3b537d',1)

  if(st===1){
    for(let gy=by+28;gy<by+bh-16;gy+=30)line(c,bx+10,gy,bx+bw-10,gy,'#4c6b9c22',1)
    const drawWave=(color:string,dy:number,threeSpikes:boolean)=>{
      c.beginPath()
      for(let i=0;i<=40;i++){
        const px=bx+16+i*(bw-32)/40
        const burst=Math.exp(-((i-11)**2)/4.5)*76
        const mini=threeSpikes&&(i===26||i===30||i===34)?26:0
        const py=by+bh-34+dy-burst-mini-Math.sin(i*.6)*3
        if(i===0)c.moveTo(px,py);else c.lineTo(px,py)
      }
      c.strokeStyle=color;c.lineWidth=2.6;c.stroke()
    }
    drawWave('#f5b864',-6,false)
    drawWave('#5ed8ff',4,true)
    label(c,'● 太阳活动观测线',bx+16,by+22,13,'#f5b864',620)
    label(c,'● 1704 双卡实时波动',bx+16,by+42,13,'#5ed8ff',620)
    label(c,'周五问晚饭 ↑',bx+16+(bw-32)*11/40,by+30,13,white,640,'center')
    label(c,'起立×3',bx+16+(bw-32)*30/40,by+bh-72,13,'#9ee8ff',620,'center')
  }else if(st===2){
    const cx=bx+bw*.42,cy=by+bh*.54,r=Math.min(bw,bh)*.36
    for(let gx=bx+20;gx<bx+bw;gx+=36)line(c,gx,by+8,gx,by+bh-8,'#45628e24',1)
    for(let gy=by+20;gy<by+bh;gy+=36)line(c,bx+8,gy,bx+bw-8,gy,'#45628e24',1)
    c.save();c.setLineDash([7,5])
    dot(c,cx,cy,r,'#3a6ea524','#66cfff',2)
    c.restore()
    dot(c,cx,cy,7,gold,white,2)
    label(c,'1704 锚点',cx,cy+20,14,gold,660,'center')
    const rx=cx+r*.86,ry=cy-r*.48
    dot(c,rx,ry,6,'#f24e66',white,1.6)
    label(c,'桥边折返点(3–5km)',rx-6,ry-14,13,'#ff9fae',640,'center')
    const tx=bx+bw-56,ty=by+42
    c.save();c.setLineDash([4,4]);line(c,rx,ry,tx,ty,'#90a4c488',1.6);c.restore()
    panel(c,tx-42,ty-14,76,28,7,'#26324b','#7589ad',1.2)
    label(c,'火车站',tx-4,ty,13,'#cbd7ee',640,'center')
  }else if(st===3){
    const lx=bx+24,lw=bw*.4-16
    panel(c,lx,by+34,lw,bh-54,10,'#13223b','#4d72a3',1.4)
    const waterH=scr.mark==='alert'?(bh-54)*.38:(bh-54)*.66
    fade(c,lx+4,by+bh-24-waterH,lw-8,waterH,'#4bc4f055')
    line(c,lx-4,by+bh-24-(bh-54)*.56,lx+lw+4,by+bh-24-(bh-54)*.56,'#f2556c',2.2)
    label(c,'独立供能红线',lx+lw/2,by+20,13,'#ff9eab',640,'center')
    label(c,scr.mark==='alert'?'双人平分：低于红线':'单人满杯：高于红线',lx+lw/2,by+bh-34,12,white,600,'center')
    const rx=bx+bw*.48,rw=bw*.48
    panel(c,rx,by+34,rw,bh-54,10,'#191d34','#5f5885',1.2)
    dot(c,rx+rw*.36,by+66,8,'#6be3ff',white,1.5)
    dot(c,rx+rw*.64,by+66,8,'#ffb870',white,1.5)
    line(c,rx+rw*.36,by+66,rx+rw*.64,by+66,'#ff647c',2+Math.sin(t*6))
    c.beginPath()
    for(let i=0;i<=24;i++){
      const px=rx+12+i*(rw-24)/24
      const py=by+bh-34-Math.pow(i/24,2.2)*(bh-96)
      if(i===0)c.moveTo(px,py);else c.lineTo(px,py)
    }
    c.strokeStyle='#f2556c';c.lineWidth=2.6;c.stroke()
    label(c,'双人靠近 · 共振耗能骤升',rx+rw/2,by+20,13,'#ffb3bf',640,'center')
  }else{
    line(c,bx+20,by+bh-34,bx+bw-20,by+bh-34,'#5d78a6',1.4)
    c.beginPath()
    for(let i=0;i<=36;i++){
      const px=bx+20+i*(bw-40)/36
      const p1=Math.exp(-((i-3)**2)/2.2)*78
      const p2=Math.exp(-((i-33)**2)/2.0)*96
      const py=by+bh-36-p1-p2
      if(i===0)c.moveTo(px,py);else c.lineTo(px,py)
    }
    c.strokeStyle=gold;c.lineWidth=2.8;c.stroke()
    label(c,'第 1 夜',bx+20+(bw-40)*3/36,by+bh-17,12,pearl,600,'center')
    label(c,'第 30 夜 (20:58–21:02)',bx+20+(bw-40)*30/36,by+26,13,gold,680,'center')
  }

  if(scr.status)label(c,scr.status,x+w/2,y+h-21,14,gold,620,'center',w-32)
  c.restore()
}

// 11. Floating Paper / Receipt / Form / BE-01 Triple-Screen Card
function drawCardOverlay(s:Surface,scr:ScreenOverlay,top:number){
  const {c,v}=s
  const hasChoices=v.story.options.length>0
  const nActors=v.frame.actors.length
  const st=scr.stage||1
  if(st===3){
    const cards:[string,string,string][]=scr.rows?.length?scr.rows as [string,string,string][]:[
      ['左屏 · 格洛克希娅 & 沈浔','「今晚只想跟泥。」','群发 × 2'],
      ['右屏 · 窦暖 & 白璃','「我只等泥一个。」','群发 × 2'],
      ['手机 · 全员私信','「明晚只想跟泥。」','群发 × 7']
    ]
    c.save()
    cards.forEach(([head,body,sub],i)=>{
      const cw=480,ch=220,cx=168+i*532,cy=210+(i===1?-26:14)
      c.shadowColor='#080b1ca8';c.shadowBlur=34;c.shadowOffsetY=14
      panel(c,cx,cy,cw,ch,18,'#18223af4','#e05d72',2)
      c.shadowColor='transparent'
      panel(c,cx+14,cy+14,cw-28,40,10,'#341e2e')
      dot(c,cx+32,cy+34,5.5,'#f2576d')
      label(c,head,cx+48,cy+34,17,white,660,'left',cw-150)
      label(c,sub,cx+cw-24,cy+34,14,'#ffb2be',660,'right',100)
      panel(c,cx+24,cy+76,cw-48,82,14,'#bfebd8')
      label(c,body,cx+cw/2,cy+117,26,'#134f45',680,'center',cw-72)
      label(c,'同秒发送 · 连错字「泥」都一模一样',cx+cw/2,cy+188,15,'#ff9fae',620,'center')
    })
    c.restore()
    return
  }

  const paper=st===2
  const rows=scr.rows||[],lines=scr.lines||[]
  const count=Math.max(rows.length,lines.length,2)
  const w=nActors>=2?448:536
  const h=Math.min(top-150,108+count*(rows.length?54:40)+(scr.status?30:0))
  const x=hasChoices?132:nActors===1?136:960-w/2
  const y=134
  c.save()
  c.shadowColor='#080c1da8';c.shadowBlur=36;c.shadowOffsetY=14
  panel(c,x,y,w,h,18,paper?'#faf6edf6':'#162238f4',paper?'#cbbda2':'#6c8bb8',2)
  c.shadowColor='transparent'
  panel(c,x+14,y+14,w-28,40,10,paper?'#2b364d':'#223556')
  dot(c,x+32,y+34,5.5,scr.mark==='alert'?'#f2576d':gold)
  label(c,scr.title||'记录单据',x+48,y+34,17,white,660,'left',w-176)
  if(scr.badge)label(c,scr.badge,x+w-24,y+34,14,gold,650,'right',130)

  if(rows.length){
    rows.forEach(([k,val,tag],i)=>{
      const ry=y+66+i*52
      const hi=tag==='FOCUS',warn=tag==='WARN',strike=tag==='STRIKE',grey=tag==='GREY'
      panel(c,x+16,ry,w-32,44,9,
        paper?(hi?'#fff0dc':warn?'#ffeef0':'#efe9dc'):(hi?'#33283d':warn?'#361f2d':grey?'#1f2434':'#1e304c'),
        hi?gold:warn?'#df5d70':paper?'#d5cab4':'#47658f',hi||warn?1.5:1)
      label(c,k,x+30,ry+22,15,paper?'#52607a':hi?gold:warn?'#ffadb8':pearl,650,'left',138)
      const vx=x+174
      label(c,val,vx,ry+22,16,strike?'#8b95a8':paper?'#1e293d':grey?'#8e96ad':white,620,'left',w-196)
      if(strike)line(c,vx-2,ry+22,vx+Math.min(w-204,val.length*16),ry+22,'#e04f5f',2.2)
    })
  }else if(lines.length){
    lines.forEach((ln,i)=>{
      label(c,ln,x+28,y+82+i*40,paper?20:17,paper?'#243046':white,paper?640:560,'left',w-56,paper?song:undefined)
    })
  }
  if(scr.status)label(c,scr.status,x+w/2,y+h-20,14,paper?'#7b4b2a':gold,620,'center',w-36)
  c.restore()
}

export function drawWallScreen(s:Surface){
  if(s.v.frame.desk)return
  const scr=s.v.frame.shot.screen
  if(!scr)return
  const t=s.v.saves.prefs.motion&&!s.v.full?s.v.elapsed:10
  switch(scr.kind){
    case 'audit':drawAuditWall(s,scr,t);break
    case 'interference':drawInterferenceMonitor(s,scr,t);break
    case 'crt':drawGarageCrt(s,scr,t);break
    case 'starport':drawStarportTablet(s,scr);break
    case 'hangzhou':drawHangzhouCard(s,scr);break
    case 'desk_left':drawDeskLeft(s,scr);break
    case 'desk_main':drawDeskMain(s,scr);break
  }
}

export function drawSandboxScreen(s:Surface,x:number,y:number,w:number,h:number,t:number){
  const scr=s.v.frame.shot.screen
  if(scr?.kind!=='declaration')return
  const two=s.v.frame.actors.length>=2
  // With two actors (Grok left, Claude right), float the modal in the upper-center gap so signature & X are 100% clear
  const dw=two?432:456,dh=two?324:356
  const dx=two?x+w*.5-dw/2:x+46,dy=two?y+34:y+76
  drawDeclarationSheet(s.c,scr,dx,dy,dw,dh,t)
}

export function drawForegroundScreen(s:Surface,top:number){
  const scr=s.v.frame.shot.screen
  if(!scr)return
  const t=s.v.saves.prefs.motion&&!s.v.full?s.v.elapsed:10
  if(scr.kind==='desk_main'&&s.v.frame.actors.length>0){
    const {c,v}=s
    const x=116,y=142
    c.save()
    c.shadowColor='#080b1ab8';c.shadowBlur=38;c.shadowOffsetY=15
    const scale=v.frame.actors.length>=2?.88:.96
    c.translate(x,y);c.scale(scale,scale)
    panel(c,-16,-14,558,324,18,'#111a30f4',scr.mark==='lock'||scr.mark==='alert'?'#d45d70':'#6a84b3',2)
    c.shadowColor='transparent'
    drawDeskMainContent(c,scr)
    c.restore()
  }else if(scr.kind==='declaration'&&!s.v.frame.blocking.inset){
    const w=620,h=Math.min(430,top-156)
    const x=s.v.story.options.length||s.v.frame.actors.length===1?132:960-w/2
    drawDeclarationSheet(s.c,scr,x,126,w,h,t)
  }else if(scr.kind==='recommend'){
    drawRecommendPhone(s,scr,top)
  }else if(scr.kind==='tablet'){
    drawTabletOverlay(s,scr,top,t)
  }else if(scr.kind==='card'){
    drawCardOverlay(s,scr,top)
  }
}
