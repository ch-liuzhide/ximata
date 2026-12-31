import {deviceCopy} from './props'
import {HEROINE_IDS} from '../core/constants'
import {SLOT_COUNT} from '../core/saves'
import {button, circleButton, smallRule} from './buttons'
import {icon,type Icon} from './icons'
import {clamp,dot,ellipsis,face,fade,fit,font,glow,gold,H,ink,label,line,linear,panel,peach,
  pearl,rectangle,song,star,tracked,W,white,wrap,type Pen} from './ink'
import {character,colorOf,dateString,displayPlace,latestChoice,pad,pageSize,thought,type Screen,type Surface} from './screen'
import {formatHistoryText,type CueBadge} from './reading'
import {artwork,drawBackdrop,drawCast} from './stage'

function heading(s:Surface,title:string,meta=''){
  const {c,hot}=s
  hot.reset()
  fade(c,0,0,W,H,linear(c,0,0,W,H,'#10152df7','#171c39f5','#202445f6'))
  glow(c,1438,126,770,'#7860af2a')
  glow(c,211,1012,800,'#475b9138')
  for(let i=0;i<20;i++)star(c,1243+i*342.3%641,9+i*389%690,i%6+1,'#eeddf942')
  circleButton(s,'back','返回','back',104,96,74)
  tracked(c,title,181,99,51,4,white,650,song)
  if(meta)label(c,meta,1809,98,27,pearl,500,'right',920)
  line(c,78,164,1838,164,linear(c,78,164,1838,164,'#c3ccf351','#b4c6ff30','#ffccac73'))
  star(c,1837,164,8,gold)
}

function central(s:Surface,x:number,y:number,w:number,h:number){
  const {c,hot}=s
  hot.reset()
  fade(c,0,0,W,H,'#070a1cbb')
  c.save();c.shadowColor='#0d0e35bb';c.shadowBlur=55
  panel(c,x,y,w,h,29,linear(c,x,y,x+w,y+h,'#283259','#191d3c'),'#c9d7ff73',2);c.restore()
  glow(c,x+w/2,y+h,390,'#ff85a219')
  star(c,x+w/2,y,18,gold)
}

function slider(s:Surface,key:string,name:string,value:number,x:number,y:number,w:number){
  const {hot,c}=s
  label(c,name,x,y+1,31,white,550)
  const a=x+179,b=x+w-69
  const focus=hot.add('set-'+key,name,a,y-37,b-a,74)
  panel(c,a,y-5,b-a,10,5,'#b8c3e030')
  const end=a+(b-a)*value/100
  if(value)panel(c,a,y-5,end-a,10,5,linear(c,a,0,b,0,'#ffc2a0','#ff95a4'))
  if(focus)dot(c,end,y,25,'#ffafb642')
  dot(c,end,y,13.5,white,focus?peach:'#eac7b4',3)
  label(c,String(value),x+w,y+1,28,focus?gold:pearl,500,'right')
}

function settings(s:Surface) {
  const {c,v}=s,p=v.saves.prefs
  heading(s,'游戏设置','设置会保存在当前浏览器')
  const x=130,b=1023
  const section=(name:string,x:number,y:number)=>{
    star(c,x+6,y-2,10,gold);label(c,name,x+32,y,36,gold,600)
  }
  section('声音',x,246);section('阅读',b,246)
  line(c,945,225,945,872,'#d6dfff26')
  slider(s,'music','背景音乐',p.music,x,356,695)
  slider(s,'voice','人物语音',p.voice,x,464,695)
  slider(s,'effects','操作音效',p.effects,x,572,695)
  slider(s,'ambience','环境声音',p.ambience,x,680,695)
  button(s,'mute',p.muted?'打开声音':'全部静音',x,765,267,75,p.muted?'mute':'sound',p.muted)
  label(c,p.muted?'已静音，音量设置仍保留':'对白播放时，配乐自动放轻',x+298,804,26,pearl,500,'left',437)
  slider(s,'speed','文字速度',p.speed,b,356,720)
  slider(s,'autoDelay','自动间隔',p.autoDelay,b,464,720)
  slider(s,'panel','对话底色',p.panel,b,572,720)
  label(c,'正文字号',b,681,31,white,550)
  for(let i=0;i<3;i++)button(s,'font-'+i,['小','中','大'][i],b+177+i*174,642,155,73,undefined,p.font===i)
  label(c,'场景动效',b,804,31,white,550)
  button(s,'motion',p.motion?'动态':'静止',b+178,765,170,74,p.motion?'play':'pause',p.motion)
  label(c,p.motion?'含短片与转场':'跳过短片，使用静帧',b+386,804,26,pearl,500,'left',335)
  smallRule(c,123,911,1650)
  label(c,'文字速度调至 100 即可整句显示。自动阅读会等人物说完。',130,983,26,pearl)
  button(s,'defaults','恢复默认',1396,946,180,74)
  button(s,'back-done','完成',1596,946,192,74,'check',true)
}

function folders(s:Surface,save:boolean) {
  const {v,c,hot,get}=s,{slots}=v.saves
  heading(s,save?'保存进度':'读取存档',v.saves.unavailable?'浏览器存储不可用，请导出存档码':'每次翻页会自动保存，手动存档单独保留')
  const current=slots[0]
  smallRule(c,114,318,1686)
  label(c,'自动存档',118,241,32,gold,600)
  if(current){
    label(c,current.day+'   '+displayPlace(current.place),309,224,27,white,550,'left',755)
    font(c,25);label(c,ellipsis(c,current.text,755),309,267,25,pearl)
    if(!save)button(s,'slot-0','继续',1083,208,174,72,'play',true)
  }else label(c,'还没有阅读记录',315,241,28,pearl)
  button(s,'export','导出存档码',1306,208,232,72,'upload',false,!current,26)
  button(s,'import','导入存档码',1561,208,231,72,'down',false,false,26)
  for(let i=1;i<=SLOT_COUNT;i++){
    const x=108+(i-1)%3*578,y=361+Math.floor((i-1)/3)*222,w=548,h=200
    const slot=slots[i]
    const hover=hot.add('slot-'+i,(save?'保存到':'载入')+'位置 '+i+(slot?' '+slot.day:''),x,y,w,h,!slot&&!save)
    panel(c,x,y,w,h,16,hover?'#403e61':slot?'#283254':'#1a244066',hover?peach:slot?'#929ed663':'#7c98d733',hover?2.3:1.5)
    label(c,pad(i),x+26,y+36,28,hover?peach:gold,650)
    if(!slot){
      label(c,save?'保存到这里':'空位',x+w/2,y+h/2,30,hover?gold:'#8791b3',500,'center')
      continue
    }
    const im=get(v.game.backgrounds[slot.plate])
    if(im){
      c.save();rectangle(c,x+22,y+75,180,102,10);c.clip()
      fit(c,im,x+22,y+75,180,102);c.restore()
    }
    label(c,dateString(slot.mark.saved),x+w-21,y+37,23,pearl,500,'right')
    label(c,slot.day,x+223,y+89,25,white,600,'left',300)
    font(c,23)
    label(c,ellipsis(c,displayPlace(slot.place),299),x+223,y+127,23,pearl)
    label(c,ellipsis(c,slot.text,296),x+223,y+165,23,pearl)
  }
}

function pages(s:Surface,total:number,extra='') {
  const {v,c}=s
  if(extra)label(c,extra,122,983,26,pearl,500,'left',1095)
  button(s,'prev','上一页',1287,943,171,74,'left',false,v.index<=0,26)
  label(c,pad(v.index+1)+'   /   '+pad(total),1540,982,27,white,550,'center')
  button(s,'next','下一页',1624,943,171,74,'right',false,v.index>=total-1,26)
}
export function albumKeys(v:Screen){
  return Object.keys(v.tab==='pictures'?v.game.manifest.cutaways||{}:v.tab==='music'?v.game.score.music:v.game.manifest.endings)
}
function album(s:Surface) {
  const {c,v,hot,get}=s
  const {game,tab,saves}=v,{gallery,ends,songs}=saves.shelf
  const keys=albumKeys(v)
  const registered=(key:string)=>tab==='pictures'?Object.hasOwn(gallery,key):tab==='endings'?key in ends:songs.includes(key)
  const n=keys.filter(registered).length
  heading(s,'回忆手册','已收集    '+n+'  /  '+keys.length)
  const tabs=['pictures','endings','music']
  tabs.forEach((key,i)=>button(s,'tab-'+key,['插画','结局','音乐'][i],114+i*216,189,192,65,
    (['album','end','music'] as Icon[])[i],tab===key))
  const index=v.index*pageSize(v)
  for(const [i,key] of keys.slice(index,index+pageSize(v)).entries()){
    const found=registered(key),num=pad(i+index+1)
    if(tab==='pictures'){
      const item=game.manifest.cutaways![key]
      const x=114+(i%3)*575,y=276+Math.floor(i/3)*323
      const hover=hot.add('picture-'+key,found?item.title||item.alt:'未解锁的插画 '+num,x,y,542,302,!found)
      const im=found&&get(game.backgrounds[item.plate])
      panel(c,x,y,542,302,18,'#1c264650','#626d954f')
      c.save();rectangle(c,x,y,542,302,18);c.clip()
      if(im){
        c.save()
        c.translate(x,y-1.44);c.scale(542/W,542/W)
        artwork(c,get,game,key,gallery[key])
        c.restore()
        fade(c,x,y+185,542,117,linear(c,x,y+185,x,y+302,'#10142700','#101427ef'))
        font(c,26);label(c,ellipsis(c,item.title||item.alt,468),x+29,y+264,26,white,550)
      }else{
        glow(c,x+285,y+171,183,'#434d7747')
        icon(c,'lock',x+272,y+148,38,'#7781a4')
        label(c,num,x+24,y+34,24,'#8a96b6')
      }
      c.restore()
      if(hover)panel(c,x,y,542,302,18,'transparent',peach,4)
    }else if(tab==='endings'){
      const end=game.manifest.endings[key],x=114+i%2*860,y=283+Math.floor(i/2)*159
      const hover=hot.add('end-'+key,found?end.title:'未解锁的结局 '+num,x,y,822,138,!found)
      panel(c,x,y,822,138,17,hover?'#403b62':found?'#2c3356':'#20284580',hover?peach:'#c4dbff38')
      label(c,num,x+41,y+69,27,found?gold:'#8691ba',500,'center')
      if(found){
        label(c,end.title,x+90,y+44,30,white,620)
        font(c,24);label(c,ellipsis(c,end.tagline,647),x+90,y+92,24,pearl)
        icon(c,'right',x+775,y+68,29,gold)
      }else{line(c,x+89,y+70,x+324,y+70,'#6979a14e');icon(c,'lock',x+771,y+68,28,'#818caf')}
    }else{
      const title=game.score.music[key],x=114+i%2*860,y=288+Math.floor(i/2)*121
      const playing=v.track===key
      const hover=hot.add('track-'+key,found?(playing?'停止 ':'播放 ')+title:'未解锁的音乐 '+num,x,y,823,103,!found)
      panel(c,x,y,823,103,15,hover?'#413b5d':playing?'#3e375b':'#232947',playing||hover?peach:'#a8c5ff33')
      icon(c,found?(playing?'pause':'play'):'lock',x+55,y+52,31,found?gold:'#7882a2')
      label(c,num,x+105,y+54,25,pearl)
      label(c,found?title:'尚未听到',x+165,y+54,30,found?white:'#818eaf',530,'left',564)
      if(playing)for(let j=0;j<5;j++){
        const high=saves.prefs.motion?8+Math.abs(Math.sin(v.time*5+j))*20:16
        line(c,x+738+j*10,y+52-high,x+738+j*10,y+52+high,peach,4)
      }
    }
  }
  pages(s,Math.ceil(keys.length/pageSize(v)),tab==='music'?'在故事里听过的音乐，可以在这里循环播放。':tab==='endings'?'打开已收集的结局，可以重读最后一幕。':'看过的插画会自动收进手册。打开后轻触画面即可隐藏按钮。')
}

export interface HistoryRowSpan {text:string;kind:'speech'|'thought'|'action'}
export function historyRows(c:Pen,v:Screen,index=v.index) {
  const result:{i:number;lines:string[];spans:HistoryRowSpan[][];badge?:CueBadge;decision?:string[];y:number;h:number}[]=[]
  let y=910
  for(let i=v.story.pages.length-index-1;i>=0;i--){
    const page=v.story.pages[i]
    font(c,30,510)
    const onScreen=deviceCopy(v.game.shots.nodes[page.key]?.device)
    const formatted=formatHistoryText(page.text,page.speaker)
    const fullClean=onScreen?onScreen+'\n'+formatted.clean:formatted.clean
    const fullKinds:('speech'|'thought'|'action')[]=onScreen?[...[...onScreen].map(()=>'action' as const),'speech' as const,...formatted.kinds]:formatted.kinds
    const lines=wrap(c,fullClean,1137)
    const fullChars=[...fullClean]
    let cursor=0
    const spans:HistoryRowSpan[][]=lines.map(row=>{
      const rowChars=[...row]
      while(cursor<fullChars.length&&(fullChars[cursor]===' '||fullChars[cursor]==='\n')&&rowChars[0]!==fullChars[cursor])cursor++
      const rowSpans:HistoryRowSpan[]=[]
      let j=0
      while(j<rowChars.length){
        const kind=fullKinds[cursor+j]||'speech'
        let k=j+1
        while(k<rowChars.length&&(fullKinds[cursor+k]||'speech')===kind)k++
        rowSpans.push({text:rowChars.slice(j,k).join(''),kind})
        j=k
      }
      cursor+=rowChars.length
      return rowSpans
    })
    font(c,26,550)
    const decision=page.selection?wrap(c,'已选  '+page.selection,1100):undefined
    const h=Math.max(122,54+lines.length*43+(decision?decision.length*36+15:0))
    y-=h
    if(y<190)break
    result.unshift({i,lines,spans,badge:formatted.badge,decision,y,h})
  }
  return result
}
function history(s:Surface){
  const {v,c}=s
  heading(s,'对话回顾','回到先前的选择时，进度和数值会一起回到当时')
  const rows=historyRows(c,v)
  for(const {i,lines,spans,badge,decision,y,h} of rows){
    const p=v.story.pages[i],speaker=character(v,p.speaker,p.node)
    line(c,122,y+h,1787,y+h,'#a0b0d530')
    label(c,speaker?.displayName||'',120,y+48,30,colorOf(v,p.speaker),600,'left',190)
    if(badge){
      font(c,19,540)
      const tag=ellipsis(c,badge.label,158)
      const bw=Math.ceil(c.measureText(tag).width)+24
      const [bg,edge,fg]=badge.kind==='thought'?['#202648d8','#aebef070','#d8e4ff']:
        badge.kind==='channel'?['#152d3bd8','#7be0c370','#c8faf0']:
        ['#26223ed8','#f0c48a70','#f2e2ca']
      panel(c,120,y+72,bw,28,14,bg,edge,1)
      label(c,tag,120+bw/2,y+87,19,fg,540,'center')
    }
    spans.forEach((rowSpans,k)=>{
      let cx=326
      const ry=y+48+k*43
      const pureBlock=rowSpans.length===1&&rowSpans[0].kind!=='speech'
      if(pureBlock){
        panel(c,326,ry-13,3,26,1.5,rowSpans[0].kind==='action'?'#f0c48aa8':'#b4c5f6a8')
        cx=340
      }
      for(const sp of rowSpans){
        const color=sp.kind==='action'?'#e7d3b4':sp.kind==='thought'?'#d4e1fb':white
        label(c,sp.text,cx,ry,30,color,sp.kind==='speech'?510:480)
        font(c,30,sp.kind==='speech'?510:480)
        cx+=c.measureText(sp.text).width
      }
    })
    if(decision)decision.forEach((t,k)=>label(c,t,326,y+61+lines.length*43+k*36,26,gold,550))
    if(v.game.voice[p.key]||v.game.score.nodes[p.key]?.replay)circleButton(s,'again-'+i,'重听 '+p.text,'replay',1530,y+h/2,59)
    if(i<v.story.pages.length-1)button(s,'jump-'+i,'回到这里',1604,y+h/2-31,171,62,undefined,false,false,26)
    else label(c,'当前页',1686,y+h/2,26,pearl,500,'center')
  }
  const last=latestChoice(v)
  if(last!==-1)button(s,'last-'+last,'上次选择',115,952,218,68,'rewind')
  label(c,'可滚动或上下滑动',395,987,25,pearl)
  button(s,'prev','更早',1389,951,183,68,'left',false,!rows.length||rows[0].i===0)
  button(s,'next','更晚',1597,951,187,68,'right',false,v.index===0)
}

function status(s:Surface){
  const {v,c,get}=s,stats=v.story.state
  heading(s,'当前状态',v.frame.date+'    '+displayPlace(v.frame.location))
  label(c,'资源',131,256,40,gold,600)
  label(c,'好感',779,256,40,gold,600)
  function meter(x:number,y:number,w:number,amount:number,paint:string) {
    panel(c,x,y-6,w,12,6,'#aabff129')
    if(amount)panel(c,x,y-6,w*amount/100,12,6,paint)
    label(c,String(amount),x+w+34,y+1,32,white,640)
  }
  const info:[string,number,string][]=[['算力',stats.compute,'#a6d8ff'],['心态',stats.sanity,'#ffbea9']]
  const mentor=['liang','musk'] as const
  for(const id of mentor)info.push([character(v,id)!.displayName+'的认可',stats.respect[id],colorOf(v,id)])
  info.forEach(([title,n,p],i)=>{
    const y=341+i*143
    label(c,title,132,y,30,white,580)
    meter(133,y+60,420,n,p)
  })
  line(c,701,244,701,959,'#adbeea41')
  HEROINE_IDS.forEach((id,i)=>{
    const a=gameFace(s,id),y=346+i*96
    const tint=colorOf(v,id)
    dot(c,821,y,38,'#38395e',tint,2)
    if(a)face(c,get(a.file),a.eyes,821,y,36,179)
    label(c,character(v,id)!.displayName,890,y+1,31,white,600)
    meter(1115,y,560,stats.affection[id],tint)
  })
  label(c,'故事进度    '+v.story.pages.length+' 页',133,973,27,pearl)
}
function gameFace(s:Surface,id:string){return s.v.game.sprites[id+'_base']}

function thoughts(s:Surface){
  const {v,c}=s,b=thought(v)
  if(!b)return
  central(s,338,165,1244,748)
  const tint=colorOf(v)
  star(c,434,261,16,tint)
  label(c,character(v)?.displayName+'的心声',475,263,42,tint,650)
  circleButton(s,'back','返回','close',1499,241,63)
  font(c,35,530)
  let y=381
  for(const [index,part] of [b.surface,b.deep].entries()){
    if(!part)continue
    if(index===1){smallRule(c,442,y,1032);y+=78}
    font(c,35,530)
    for(const row of wrap(c,part,1027)){
      label(c,row,444,y,35,index===0?white:tint,530)
      y+=60
    }
    y+=12
  }
  label(c,'未说出口的心里话',959,850,25,pearl,500,'center')
}

function help(s:Surface){
  heading(s,'操作说明','触屏 · 鼠标 · 键盘')
  const {c}=s
  const hints=[
    ['轻触画面','显示整句，再轻触一次继续。遇到选择会停下。'],
    ['1   2   3','按画面编号作出选择，也可直接点击选项。'],
    ['空格 / 回车','继续阅读或确定，播放短片时可直接跳过。'],
    ['方向键','移动焦点。也可用 Tab 或 Shift + Tab 切换。'],
    ['A / S','自动阅读或已读快进。遇到新内容，快进自动停止。'],
    ['D','放大或收起可互动的电脑与手机，查看窗口和记录。'],
    ['滚轮上滑 / L','回顾对话或返回选择。按 V 重听当前语音或现场声。'],
    ['H / M / F','隐藏界面、静音、全屏。轻触即可重新显示界面。'],
    ['Esc / 右键','打开菜单，或关闭当前窗口。']
  ]
  hints.forEach(([keys,explain],i)=>{
    const y=231+i*83
    label(c,keys,165,y,29,gold,600)
    label(c,explain,509,y,31,white,530)
    smallRule(c,163,y+43,1575)
  })
  label(c,'存档保存在本浏览器。切换设备或清理浏览器数据前，可从读档页导出存档码。',167,1004,26,pearl)
}

function pause(s:Surface){
  const {c,v}=s,p=v.saves.prefs
  central(s,520,148,880,784)
  label(c,'游戏菜单',960,224,46,white,600,'center',530,song)
  circleButton(s,'back-done','关闭菜单','close',1332,220,60)
  const canSkip=(v.prevPageRead||v.skip)&&!v.story.options.length&&!v.frame.node.endingId
  const quick:[string,string,Icon,boolean?,boolean?][]=[
    ['hide','隐藏界面','eye'],
    ['mute',p.muted?'打开声音':'全部静音',p.muted?'mute':'sound',p.muted],
    ['skip','快进已读','skip',v.skip,!canSkip],
    ['full',v.fullscreen?'退出全屏':'切换全屏',v.fullscreen?'collapse':'expand',v.fullscreen]
  ]
  quick.forEach(([id,name,kind,marked,locked],i)=>{
    button(s,id,name,580+i*194,276,178,64,kind,marked,locked,25)
  })
  smallRule(c,580,364,760)
  button(s,'back','继续阅读',580,388,760,72,'play',true)
  const grid:[string,string,Icon][]=[
    ['save','保存进度','save'],['load','读取存档','load'],
    ['status','当前状态','heart'],['album','回忆手册','album'],
    ['settings','游戏设置','settings'],['help','操作说明','help']
  ]
  grid.forEach(([id,name,kind],i)=>{
    const col=i%2,row=Math.floor(i/2)
    button(s,id,name,580+col*392,482+row*88,368,72,kind)
  })
  button(s,'home','返回标题画面',580,762,760,68,'home')
}

function confirmation(s:Surface) {
  const {c,v}=s,p=v.confirm!
  central(s,510,297,900,486)
  label(c,p.title,960,401,43,white,650,'center',786)
  font(c,30)
  wrap(c,p.body,715).forEach((row,i)=>label(c,row,960,492+i*47,30,pearl,500,'center'))
  button(s,'no','取消',662,620,276,79)
  button(s,'yes',p.yes,981,620,276,79,'check',true)
}

export function loadingBadge(c:Pen,time:number,text='正在加载资源…',done=0,total=0){
  c.save()
  const hasBar=total>1
  const w=hasBar?436:360,h=hasBar?104:82
  const x=960-w/2,y=540-h/2
  c.shadowColor='#05081bba';c.shadowBlur=38;c.shadowOffsetY=12
  panel(c,x,y,w,h,h/2,linear(c,x,y,x+w,y+h,'#182042f0','#10152ef2'),'#ffdcb87a',1.8)
  c.shadowColor='transparent'
  const cx=x+50,cy=y+(hasBar?42:h/2)
  glow(c,cx,cy,32,'#ffcf9e3d')
  star(c,cx,cy,13+2.8*Math.sin(time*5.2),gold)
  for(let i=0;i<3;i++){
    const a=time*3.4+i*(Math.PI*2/3)
    dot(c,cx+Math.cos(a)*21,cy+Math.sin(a)*21,2.4,i===0?white:peach)
  }
  label(c,text,x+88,cy+1,27,white,580,'left',w-168)
  if(hasBar){
    const ratio=clamp(done/total)
    label(c,Math.min(done,total)+' / '+total,x+w-34,cy+1,23,pearl,540,'right')
    const bx=x+36,by=y+76,bw=w-72
    panel(c,bx,by,bw,7,3.5,'#b8c5e62b')
    const fill=Math.max(14,bw*ratio)
    panel(c,bx,by,fill,7,3.5,linear(c,bx,0,bx+bw,0,gold,peach))
  }
  c.restore()
}

function viewer(s:Surface) {
  const {v,c,get}=s,key=v.viewer!
  s.hot.reset()
  fade(c,0,0,W,H,'#101835')
  const drawn=artwork(c,get,v.game,key,v.saves.shelf.gallery[key])
  if(!drawn){
    const plate=v.game.backgrounds[v.game.manifest.cutaways?.[key]?.plate||'']
    if(s.missing?.(plate))label(c,'插画暂时无法显示',960,540,36,pearl,540,'center')
    else loadingBadge(c,v.time,'正在加载插画…')
  }
  s.hot.add('hide',v.hidden?'显示按钮':'隐藏按钮',0,0,W,H)
  if(v.hidden)return
  circleButton(s,'back','返回手册','back',97,84,75)
  circleButton(s,'prev','上一张','left',859,996,71)
  circleButton(s,'next','下一张','right',1061,996,71)
}

export function ending(s:Surface,key:string,revisit=false){
  const {v,c}=s,meta=v.game.manifest.endings[key]
  s.hot.reset()
  if(revisit&&v.recalled){
    const last={...s,v:{...v,frame:v.recalled,elapsed:30}}
    drawBackdrop(last)
    drawCast(last)
  }
  if(v.hidden){
    s.hot.add('hide','显示结局与操作',0,0,W,H)
    return
  }
  fade(c,0,0,W,H,linear(c,0,0,0,H,'#11142600',[.38,'#14152a00'],[.56,'#0d102c99'],[.76,'#13142ce5'],'#10132dfa'))
  circleButton(s,'hide','隐藏结局与操作','eye',1828,79,68)
  c.save()
  c.shadowColor='#080822';c.shadowBlur=13;c.shadowOffsetY=2
  const color=meta.type==='BAD'?pearl:gold
  line(c,610,642,781,642,'#fff0c076',1)
  line(c,1139,642,1310,642,'#fff0c076',1)
  star(c,796,642,8,color);star(c,1124,642,8,color)
  const n=Object.keys(v.game.manifest.endings).indexOf(key)+1
  const type=key.startsWith('FE-')?'友情':key.startsWith('TE-')?'恋爱':key.startsWith('XE-')?'独占':'终幕'
  label(c,type+'  /  结局 '+pad(n),960,642,30,color,570,'center')
  label(c,meta.title,960,717,66,white,700,'center',1530,song)
  font(c,31,510)
  wrap(c,meta.tagline,1510).forEach((t,i)=>label(c,t,960,797+i*40,31,white,510,'center'))
  c.restore()
  if(revisit){
    button(s,'back','回到手册',640,887,300,83,'back')
    button(s,'revisit-'+key,'重读最后一幕',982,887,300,83,'book',true)
  }else{
    const last=latestChoice(v)
    button(s,'home','返回标题',392,887,338,84,'home')
    button(s,'album-end','回忆手册',791,887,338,84,'album',true)
    button(s,'jump-'+last,'回到上次选择',1190,887,338,84,'rewind',false,last<0)
    label(c,'已收集   '+Object.keys(v.saves.shelf.ends).length+' / '+Object.keys(v.game.manifest.endings).length,960,1022,26,pearl,500,'center')
  }
}

export function overlays(s:Surface){
  const {c,v}=s
  if(v.viewer){
    if(v.tab==='pictures')viewer(s)
    else ending(s,v.viewer,true)
  }else switch(v.layer){
    case 'settings':settings(s);break
    case 'save':folders(s,true);break
    case 'load':folders(s,false);break
    case 'history':history(s);break
    case 'pause':pause(s);break
    case 'album':album(s);break
    case 'status':status(s);break
    case 'heart':thoughts(s);break
    case 'help':help(s);break
  }
  if(v.confirm)confirmation(s)
  if(v.toast&&v.time<v.toastEnd) {
    font(c,27,600)
    const w=clamp(c.measureText(v.toast).width+92,260,1250)
    panel(c,960-w/2,114,w,65,33,'#101328f5','#fff1de6b')
    label(c,v.toast,960,149,27,white,600,'center',w-55)
  }
}
