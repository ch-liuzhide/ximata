import {clamp,dot,fade,gold,H,ink,label,linear,panel,pearl,rectangle,star,W,white} from './ink'
import {icon} from './icons'
import {pad,type Screen,type Surface} from './screen'

export function photoSet(v:Screen){
  const id=v.frame.shot.photos
  return id?v.game.shots.photoSets?.[id]:undefined
}

// Keep the quiz on the same street, and leave the right-hand area clear
// for the person who took the photographs or the answers, never both.
export function thumbnails(s:Surface,top:number){
  const {v,c,hot,get}=s,roll=photoSet(v)
  if(!roll)return
  const k=clamp((top-125)/635,.79,1)
  const x0=544-486*k,y0=115
  c.save()
  c.translate(x0,y0);c.scale(k,k)
  c.shadowColor='#0b0d2c9c';c.shadowBlur=38;c.shadowOffsetY=19
  panel(c,0,0,972,635,59,linear(c,0,0,972,635,'#68637c','#272238','#918392'),'#f9e7da9e',3)
  c.shadowColor='transparent'
  panel(c,6,6,960,623,54,'#111526','#181127',3)
  panel(c,15,15,942,605,46,linear(c,0,0,820,620,'#2c2c4c','#151730'))
  dot(c,28,316,7,'#090c1c','#373960',2)
  star(c,66,55,12,gold)
  label(c,roll.title,92,55,32,white,640)
  label(c,roll.pictures.length+' 张',465,55,25,pearl,500,'center')
  icon(c,'expand',739,55,24,gold)
  label(c,'点按放大',914,55,28,gold,600,'right')
  for(const [i,[key]] of roll.pictures.entries()){
    const x=46+(i%3)*296,y=94+Math.floor(i/3)*170
    const img=get(v.game.backgrounds[key])
    const over=hot.add('photo-'+i,'放大第 '+(i+1)+' 张照片',x0+x*k,y0+y*k,288*k,162*k,!img)
    c.save()
    rectangle(c,x,y,288,162,9);c.clip()
    if(img)c.drawImage(img,x,y,288,162)
    else{
      fade(c,x,y,288,162,'#383954')
      icon(c,'album',x+144,y+80,44,pearl)
    }
    if(over)fade(c,x,y,288,162,'#ffeacf26')
    c.restore()
    if(over){
      panel(c,x,y,288,162,9,'transparent',gold,6)
      dot(c,x+254,y+32,23,'#130f2cc9')
      icon(c,'expand',x+254,y+32,24,white)
    }
  }
  panel(c,412,611,148,5,3,'#f8f2ff80')
  c.restore()
}

export function enlarged(s:Surface){
  const {c,hot,get,v}=s,roll=photoSet(v),i=v.inspection
  if(!roll||i===undefined)return
  const [key]=roll.pictures[i]
  const img=get(v.game.backgrounds[key])
  c.save()
  fade(c,0,0,W,H,'#080a1ae8')
  const width=1648,height=927,x=(W-width)/2,y=(H-height)/2
  c.save()
  rectangle(c,x,y,width,height,18);c.clip()
  if(img)c.drawImage(img,x,y,width,height)
  else{
    fade(c,x,y,width,height,'#171a32')
    const failed=s.missing?.(v.game.backgrounds[key])
    if(!failed)star(c,960,486,16+3*Math.sin(v.time*5),gold)
    label(c,failed?'照片暂时无法显示':'正在加载照片…',960,failed?540:546,38,pearl,540,'center')
  }
  c.restore()
  // A click on the enlarged photograph returns to the grid. Do not turn
  // a swipe at either end into a choice or a jump to the next line.
  hot.add('photo-grid','收起照片，回到缩略图',0,0,W,H)
  for(const [step,cx] of [[-1,68],[1,1852]]){
    const locked=i+step<0||i+step>=roll.pictures.length
    const over=hot.add(step<0?'photo-prev':'photo-next',step<0?'上一张':'下一张',cx-66,360,132,360,locked)
    dot(c,cx,540,48,over?gold:'#141930cb',locked?'#eef0ff24':'#eef0ff99',2)
    icon(c,step<0?'left':'right',cx,540,44,over?ink:locked?'#eceeff35':white)
  }
  const close=hot.add('photo-close','返回九宫格',1669,0,251,163)
  dot(c,1760,104,50,close?gold:'#0f142ad9','#f9e9ee95',2)
  icon(c,'close',1760,104,42,close?ink:white)
  const focus=hot.focus==='photo-grid'
  panel(c,752,967,416,90,45,'#10142de8',focus?gold:'#fff5fc70',focus?4:1.5)
  icon(c,'album',804,1012,31,gold)
  label(c,pad(i+1)+' / '+pad(roll.pictures.length),896,1014,30,white,600,'center')
  for(let j=0;j<roll.pictures.length;j++)dot(c,991+j*17,1012,j===i?6:4,j===i?gold:'#999fb9')
  c.restore()
}
