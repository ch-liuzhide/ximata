import type {Shot,Sprite} from '../core/content'
import {clamp,dot,fade,label,line,linear,panel,song,star,type Pen} from './ink'

// Draw in the undistorted paper coordinates. The margins exclude the small
// parts of the page that a thumb can cover. The call may be scaled or cropped.
export function paper(c:Pen,art:Sprite,sign:NonNullable<Shot['sign']>,erased:number){
  if(!art.paper)return
  const [a,b,d,e]=art.paper
  const w=Math.hypot(b[0]-a[0],b[1]-a[1]),h=Math.hypot(e[0]-a[0],e[1]-a[1])
  c.save()
  c.transform((b[0]-a[0])/w,(b[1]-a[1])/w,(e[0]-a[0])/h,(e[1]-a[1])/h,
    (a[0]+b[0]+d[0]+e[0])/4,(a[1]+b[1]+d[1]+e[1])/4)
  c.globalCompositeOperation='multiply'
  if(sign.sketch==='rain')triptych(c,w,h)
  else{
    const rows=sign.lines.length
    const size=Math.min(w*.92/Math.max(...sign.lines.map(l=>[...l].length)),h*.81/rows)
    const font='"Kaiti SC","STKaiti","KaiTi",'+song
    sign.lines.forEach((row,j)=>{
      const chars=Array.from(row)
      const y=(j-(rows-1)/2)*size*1.17
      for(const [i,glyph] of chars.entries()){
        const x=(i-(chars.length-1)/2)*size
        const wipe=sign.erase?.rows?clamp(erased*rows-j)
          :j===rows-1&&i===chars.length-1?erased:0
        c.save()
        c.translate(x,y+Math.sin(2*i+j)*size*.023)
        c.rotate(Math.cos(i*2.27+j)*.035)
        const draw=()=>label(c,glyph,0,0,size*.966,sign.color||'#303550',610,'center',size,font)
        if(wipe>0){
          // Keep a pale pencil or gilt trace under the moving eraser.
          const alpha=c.globalAlpha
          c.globalAlpha=alpha*.12;draw();c.globalAlpha=alpha
          c.beginPath()
          c.rect(-size*.55,-size*.65,size*1.10*(1-wipe),size*1.3);c.clip()
        }
        draw()
        c.restore()
      }
    })
  }
  c.restore()
}

// Inside the monitor the book uses a 1,230 × 620 crop of the bar counter.
// The folded strip moves with the wing pin. Never draw text under a hidden fold.
export function folio(c:Pen,lines:[string,string,string],lift:number){
  c.save()
  c.translate(420,268)
  c.rotate(-.031)
  const drawLine=(t:string,y:number)=>{
    c.save()
    c.globalCompositeOperation='multiply'
    label(c,t,0,y,37,'#603e37',580,'center',512,song)
    c.restore()
  }
  drawLine(lines[0],-52)
  drawLine(lines[1],16)
  if(lift>0){
    c.save()
    c.beginPath();c.rect(-266,144-74*lift,532,74*lift);c.clip()
    drawLine(lines[2],106)
    c.restore()
  }
  // The worn silk bookmark has a dog-eared end with a few gold stitches.
  c.translate(0,106-278*lift)
  c.rotate(.014-.019*lift)
  c.save()
  c.shadowColor='#73362265';c.shadowBlur=10;c.shadowOffsetY=8
  c.beginPath()
  for(const [x,y] of [[-251,-30],[244,-30],[224,0],[244,32],[-251,32],[-266,28],[-264,-26]])c.lineTo(x,y)
  c.closePath()
  c.fillStyle=linear(c,0,-35,0,34,'#9f5344','#78382e','#602a29');c.fill()
  c.restore()
  for(const y of [-24,25])for(let x=-250;x<=217;x+=12)line(c,x,y,x+8,y,'#ffc97ca8',2)
  for(const side of [-1,1])for(let i=0;i<4;i++)star(c,side*(122+i*26),0,i?4:8,'#ebbb75')
  c.save()
  c.rotate(-.075)
  c.shadowBlur=6;c.shadowOffsetY=5;c.shadowColor='#381e23a6'
  for(const side of [-1,1]){
    c.save();c.scale(side,1)
    for(let j=2;j>=0;j--){
      c.save()
      c.translate(0,j*9)
      c.beginPath()
      c.moveTo(8,-17);c.quadraticCurveTo(46,-9,105-15*j,-34+j*6)
      c.quadraticCurveTo(82-j*13,9,21,8);c.closePath()
      c.fillStyle=linear(c,0,-27,0,14,'#fff4a8','#c98338','#fff1a5','#995128')
      c.fill();c.strokeStyle='#874627';c.lineWidth=2.5;c.stroke()
      c.restore()
    }
    c.restore()
  }
  dot(c,0,0,35,'#ecb858','#8f4523',3)
  c.shadowColor='transparent'
  dot(c,0,0,27,'#234169','#fff4b9',3)
  star(c,0,0,23,'#ffda81')
  dot(c,0,0,5,'#fff9d9')
  dot(c,-14,-14,4,'#ffffd5')
  c.restore()
  c.restore()
}

// Store each drawing in the card's own coordinates. Early scenes can hint at
// whose wish it is without printing any private message on the back.
function motif(c:Pen,i:number,col:string) {
  c.save()
  c.lineJoin=c.lineCap='round'
  c.strokeStyle=col
  c.lineWidth=4
  const poly=(...points:number[])=>{
    c.beginPath()
    for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1])
    c.stroke()
  }
  const oval=(x:number,y:number,w:number,h:number,a=0)=>{
    c.beginPath();c.ellipse(x,y,w,h,a,0,Math.PI*2);c.stroke()
  }
  if(i===0){
    // Open book
    poly(-2,29,-33,17,-48,19,-48,-30,-19,-29,0,-19,20,-30,44,-28,44,20,24,18,-2,29,0,-19)
    for(let j=0;j<3;j++)poly(-36,-15+j*9,-15,-9+j*9)
    star(c,21,-3,12,col)
  }else if(i===1){
    poly(-47,1,44,-33,13,39,-5,19,-18,32,-16,10,-47,1,44,-33,-16,10,-5,19)
  }else if(i===2){
    oval(-24,18,13,9,-.24);oval(21,8,13,9,-.24)
    poly(-11,16,-11,-25,34,-36,34,6);poly(-11,-18,34,-29)
    star(c,-39,-22,9,col)
  }else if(i===3){
    oval(0,0,28,28);oval(0,0,54,12,-.48)
    star(c,37,-27,11,col)
  }else if(i===4){
    poly(-37,-6,-31,15,-19,29,18,29,30,12,34,-6,-37,-6)
    oval(0,-7,36,6);poly(33,-3,48,-3,47,9,27,18)
    for(const x of [-12,8])poly(x,-17,x+5,-25,x,-34)
  }else if(i===5){
    poly(-41,-4,-32,-35,-9,-22,7,-22,30,-37,40,-4,36,13,17,25,-2,28,-27,20,-41,-4)
    dot(c,-15,-1,3,col);dot(c,16,-1,3,col);poly(-7,8,0,11,7,8)
    for(const x of [-1,1])for(const y of [6,14])poly(24*x,y,50*x,y+4)
  }else {
    // Bowl and two chopsticks
    oval(-7,-6,42,8);poly(-49,-6,-38,12,-19,29,3,29,24,13,35,-6)
    poly(-5,-7,27,-40);poly(3,-6,45,-32)
    for(const x of [-24,-12,1,14])poly(x,7,x+4,16)
  }
  c.restore()
}

export function wishCards(c:Pen,cards:NonNullable<Shot['cards']>,elapsed:number){
  c.save()
  c.translate(cards.cx,cards.y);c.scale(cards.size,cards.size)
  const colors=['#428473','#ae672b','#a24270','#695292','#337a87','#b35751','#445ea5']
  for(const i of [0,6,1,5,2,4,3]){
    const j=i-3,ink=colors[i]
    c.save()
    c.translate(j*145,10*j*j+(j===0&&cards.sunset?-28:5))
    c.rotate(j*.115)
    c.shadowColor='#392e274d';c.shadowOffsetY=8;c.shadowOffsetX=3;c.shadowBlur=12
    panel(c,-94,0,188,297,6,linear(c,0,0,147,280,'#fff9e7','#f9edce','#efdbbb'))
    c.shadowColor='transparent'
    if(cards.turned&&i===6){
      panel(c,-84,11,168,277,3,'#fffbf5',ink+'52',2)
      for(const y of [126,155,184,213,242])line(c,-41,y,57,y,ink+'4c',1.5)
    }else{
      c.translate(0,61)
      panel(c,-75,0,150,132,4,ink+'2b')
      if(i===3&&cards.sunset){
        panel(c,-91,-12,182,158,2,linear(c,0,-12,0,146,'#6866a2','#db85a0','#ffb378','#f7d380'))
        dot(c,28,87,19,'#fff4bb')
        for(let x=-91;x<90;x+=13){
          const y=111+9*Math.sin(x/4)+15*Math.cos(x/22)
          fade(c,x,y,13,146-y,'#564d78')
          if(x%2===0)fade(c,x+3,y+6,4,5,'#ffdf95')
        }
      }else{
        c.save();c.translate(0,65);motif(c,i,ink);c.restore()
      }
      for(let h=0;h<3;h++)line(c,-61,164+17*h,45+14*Math.sin(i+h),164+17*h,ink+'66',3)
    }
    c.restore()
    c.save()
    const x=j*145,y=10*j*j+(j===0&&cards.sunset?-28:5)+21
    dot(c,x+3,y+5,16,'#29213037');dot(c,x,y,16,ink,'#fff8df86',1.7)
    dot(c,x-4,y-5,5,'#fff5cbbd')
    c.restore()
  }
  // The loose magnet in her hand never dislodges one of the seven cards.
  if(cards.drop!==undefined&&elapsed<cards.drop+.44){
    const t=clamp((elapsed-cards.drop)/.44)
    c.save()
    c.translate(-384+28*t,410+660*t*t)
    c.rotate(-.24+6*t)
    c.shadowBlur=9;c.shadowOffsetY=4+21*t;c.shadowColor='#46323577'
    dot(c,0,0,22,'#d2a048','#896443',2)
    c.shadowColor='transparent'
    dot(c,0,-3,18,'#fbc968')
    star(c,0,-3,12,'#fffada')
    c.restore()
  }
  if(cards.sketch==='stool'){
    // Her earlier print shows the cat scooting up to leave half the seat free.
    c.save()
    c.translate(-133,381);c.rotate(-.074)
    c.shadowColor='#392e274d';c.shadowOffsetY=7;c.shadowBlur=10
    panel(c,-108,-75,218,152,1,'#fff8e9')
    c.shadowColor='transparent'
    panel(c,-35,-86,58,28,1,'#deb390b8')
    for(const side of [-1,1]){
      line(c,side*52,15,-side*36,58,'#845533',7)
      line(c,side*52,15,-side*50,54,'#b97b55',6)
    }
    panel(c,-69,8,138,14,4,'#d48857','#825033',3)
    dot(c,-32,1,12,'#cf813b')
    c.beginPath()
    c.moveTo(-39,3);c.bezierCurveTo(-85,3,-70,-44,-90,-26)
    c.lineWidth=7;c.lineCap='round';c.strokeStyle='#cf813b';c.stroke()
    c.translate(-32,-20);c.scale(.65,.65)
    motif(c,5,'#a55331')
    c.restore()
    c.save()
    c.translate(117,371);c.rotate(.063)
    c.shadowColor='#392e274d';c.shadowOffsetY=7;c.shadowBlur=10
    panel(c,-107,-61,214,150,1,'#fff4de')
    c.shadowColor='transparent'
    panel(c,-24,-72,57,26,1,'#ffdb91ca')
    for(const [x,y] of [[-34,0],[43,-5],[-50,13],[28,10]]){
      line(c,x,y,x-4,y+48,'#845034',9)
      for(let z=12;z<44;z+=5)line(c,x-8,z+y,x+4,z+y+2,'#cf3246',4)
    }
    panel(c,-61,-11,110,23,7,'#c4824e','#764531',3)
    c.restore()
  }
  c.restore()
}

function triptych(c:Pen,w:number,h:number){
  c.save()
  // Opaque gouache on the board. Multiply is only for the handwritten ink.
  c.globalCompositeOperation='source-over'
  c.scale(w/540,h/292)
  const edge='#302b40'
  for(let i=-1;i<=1;i++){
    c.save()
    c.translate(176*i,0)
    c.beginPath();c.rect(-81,-133,162,266);c.clip()
    fade(c,-81,-133,162,266,linear(c,0,-133,0,70,'#54738c','#b2dadd','#ffe8aa'))
    for(const side of [-1,1]){
      c.save();c.scale(side,1)
      c.beginPath();c.moveTo(11,-27);c.lineTo(87,-146);c.lineTo(87,122);c.lineTo(11,28)
      c.fillStyle=side>0?'#434766':'#5c6482';c.fill()
      for(let j=0;j<3;j++){
        line(c,10,j*17-29,86,j*65-145,edge,5)
        const x=23+j*21
        line(c,x,-40-j*34,x,49+j*26,edge,3)
        if(j+side!==0)line(c,x+8,-32-j*20,x+8,-22-j*13,j===1?'#ffd694':'#97abbf',10)
      }
      c.restore()
    }
    line(c,-82,-97,80,-61,edge,3)
    line(c,-81,-72,30,-86,edge,2)
    // A strong change of wind behind him, with broken streaks in front.
    for(let j=0;j<19;j++){
      const x=((j*79+83+31*i)%208)-104,y=(j*37+36+13*i)%136-168
      const len=29+j%4*9
      line(c,x,y,x+i*len*.65,y+len,'#ecfbffed',j%3===0?5:3)
    }
    dot(c,2,145,72,'#f79948',edge,5)
    for(const side of [-1,1]){
      line(c,side*33,95,side*14,127,'#ffe577',9)
      line(c,side*57,114,side*72,85,edge,5)
      dot(c,side*72,87,9,'#92b9cf',edge,4)
    }
    dot(c,2,46,57,'#ffc343',edge,6)
    dot(c,-1,65,38,'#f8c99e',edge,5)
    panel(c,-46,33,91,43,16,'#35576b',edge,5)
    line(c,-35,66,-12,41,'#90c4d1',9)
    line(c,-14,66,8,41,'#96c6cb',4)
    line(c,-48,36,47,36,edge,7)
    line(c,10,4,21,17,edge,5);line(c,19,14,34,21,edge,5)
    line(c,9,9,17,19,'#fff8cc',3)
    line(c,-46,24,-31,8,'#fff3a8',7)
    line(c,-69,120,69,120,edge,9)
    dot(c,0,132,23,'#fff5b6',edge,6)
    for(const side of [-1,1])dot(c,side*47,119,13,'#586483',edge,5)
    for(const [x,y] of [[-73,16],[-50,-21],[-21,-40],[48,-34],[69,16],[-76,74],[38,67],[-14,57]]){
      const length=x===-14?15:32
      line(c,x-9*i,y-7*i,x+i*(length*.65-9),y-7*i+length,'#ffffffc9',4)
    }
    for(let j=0;j<3;j++){
      const x=-15+13*i
      line(c,x,-9,x-15+12*j,-16-(j===1?11:0),'#ffffff',4)
    }
    c.strokeStyle=edge;c.lineWidth=8;c.strokeRect(-81,-133,162,266)
    c.restore()
  }
  c.restore()
}

export function tableEdge(c:Pen,img:HTMLImageElement,tips:[number,number][]){
  const [[ax,ay],[bx,by]]=tips
  const top=Math.min(ay,by)-21
  const center=(ax+bx)/2
  const span=img.naturalWidth*1.32
  fade(c,center-span,top,span*2,158,linear(c,0,top,0,top+158,'#754331','#c6814c','#dd9b61'))
  line(c,center-span,top,center+span,top,'#522e27',6)
  for(let i=0;i<12;i++){
    const x=center-1010+i*689%1800,y=top+10+i*67%137
    line(c,x,y,x+150+i*33,y+1,i%2?'#68322755':'#ffd89f60',3)
  }
  fade(c,center-span,top+158,span*2,img.naturalHeight,linear(c,0,top+158,0,top+245,'#7b452f','#4a2b26'))
  line(c,center-span,top+157,center+span,top+157,'#f7c084',5)
  for(const [index,[x,y]] of tips.entries()){
    c.save()
    c.translate(x,y)
    c.beginPath();c.ellipse(-8,2,22,4.8,0,0,Math.PI*2)
    c.fillStyle='#54232880';c.fill()
    c.beginPath();c.ellipse(-2,1,11,3,0,0,Math.PI*2)
    c.fillStyle='#552936a6';c.fill()
    // Trace the two distal joints relative to the contact points in the
    // original pose. The ribbon and sleeve behind them stay below the lip.
    c.beginPath()
    if(index===0){
      c.moveTo(-4.5,-47)
      c.bezierCurveTo(-7.6,-31,-10.6,-18,-7.6,-6)
      c.bezierCurveTo(-5,4,5,4,9,-5)
      c.bezierCurveTo(13,-13,15,-32,19.5,-47)
    }else{
      c.moveTo(-20,-28)
      c.bezierCurveTo(-18,-13,-11,-2,-4,0)
      c.bezierCurveTo(3.5,3,8,1,7,-5)
      c.lineTo(2,-28)
    }
    c.closePath();c.clip()
    c.drawImage(img,x-23,top-7,46,y-top+11,-23,top-7-y,46,y-top+11)
    c.restore()
  }
}
