import {dot, line, panel, star, type Pen, type Paint} from './ink'

export type Icon='begin'|'play'|'next'|'pause'|'load'|'album'|'settings'|'sound'|'mute'|'expand'|
  'collapse'|'sun'|'moon'|'place'|'save'|'history'|'eye'|'heart'|'home'|'music'|'back'|'close'|
  'left'|'right'|'lock'|'check'|'skip'|'replay'|'rewind'|'help'|'mic'|'clock'|'upload'|'down'|
  'info'|'book'|'menu'|'gift'|'star'|'end'|'pen'|'spark'

export function icon(c:Pen,id:Icon,x:number,y:number,d:number,p:Paint) {
  c.save();c.translate(x,y);c.scale(d/32,d/32)
  c.lineWidth=2.25;c.lineCap='round';c.lineJoin='round';c.strokeStyle=c.fillStyle=p
  const path=(...a:number[])=>{
    c.beginPath();c.moveTo(a[0],a[1])
    for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
    c.stroke()
  }
  const ring=(u:number,v:number,r:number,s=0,e=Math.PI*2)=>{
    c.beginPath();c.arc(u,v,r,s,e);c.stroke()
  }
  const box=(u:number,v:number,w:number,h:number,r=2)=>panel(c,u,v,w,h,r,'transparent',p,2.15)
  const play=(offset:number,k:number)=>{
    c.beginPath();c.moveTo(k*-8+offset,k*-11);c.lineTo(k*11+offset,0);c.lineTo(k*-8+offset,k*11)
    c.closePath();c.fillStyle=p;c.fill();c.stroke()
  }
  switch(id) {
    case 'spark':star(c,-2,2,14,p);star(c,9,-7,6,p);break
    case 'begin':case 'play':play(0,.94);break
    case 'skip':play(-7,.64);play(6,.64);break
    case 'rewind':c.scale(-1,1);play(-7,.64);play(6,.64);break
    case 'pause':line(c,-5,-10,-5,10,p,5);line(c,5,-10,5,10,p,5);break
    case 'next':path(-10,-7,0,3,10,-7);path(-7,2,0,9,7,2);break
    case 'left':path(4,-9,-5,0,4,9);break
    case 'right':path(-4,-9,5,0,-4,9);break
    case 'load':path(-13,8,-13,-10,-4,-10,0,-6,10,-6,10,-3);path(-13,9,-9,-2,14,-2,10,10,-13,10);break
    case 'album':
      box(-9,-11,22,19);path(-9,4,-2,-3,3,2,7,-1,13,5);dot(c,6,-6,1.8,p)
      path(-13,-6,-13,12,7,12);break
    case 'settings':
      for(const [v,u] of [[-9,3],[0,-5],[9,6]]){
        path(-12,v,u-3.2,v);ring(u,v,3);path(u+3.2,v,12,v)
      }
      break
    case 'mute':case 'sound':
      path(-12,-4,-7,-4,0,-10,0,10,-7,4,-12,4,-12,-4)
      if(id==='mute'){path(5,-4,13,4);path(5,4,13,-4)}
      else{ring(-1,0,8,-.74,.74);ring(-1,0,13,-.8,.8)}
      break
    case 'expand':case 'collapse':
      for(let i=0;i<4;i++){
        if(id==='expand')path(-12,-5,-12,-11,-5,-11)
        else path(-12,-4,-4,-4,-4,-12)
        c.rotate(Math.PI/2)
      }
      break
    case 'sun':
      ring(0,0,6)
      for(let i=0;i<8;i++){path(0,-10,0,-13);c.rotate(Math.PI/4)}
      break
    case 'moon':
      c.beginPath();c.moveTo(-2,-12);c.bezierCurveTo(-8,1,5,8,12,3)
      c.bezierCurveTo(7,17,-12,13,-12,0);c.quadraticCurveTo(-12,-9,-2,-12);c.stroke()
      star(c,6,-6,6,p);break
    case 'place':
      ring(0,-3,9.5,Math.PI*.22,Math.PI*2.78)
      c.beginPath();c.moveTo(-7.4,2.9);c.quadraticCurveTo(-4,8,0,13);c.quadraticCurveTo(4,8,7.4,2.9);c.stroke()
      ring(0,-3,3.1);break
    case 'save':path(-11,-11,6,-11,11,-6,11,11,-11,11,-11,-11)
      path(-6,-10,-6,-3,4,-3,4,-10);path(-6,10,-6,3,6,3,6,10);break
    case 'history':case 'replay':case 'clock':
      if(id==='clock')ring(0,0,12)
      else{ring(0,0,11.3,-Math.PI*.89,Math.PI);path(-12,-11,-11,-3,-4,-5)}
      if(id==='replay')play(0,.39)
      else path(0,-7,0,0,5,3)
      break
    case 'eye':
      c.beginPath();c.moveTo(-14,0);c.bezierCurveTo(-5,-12,5,-12,14,0)
      c.bezierCurveTo(5,12,-5,12,-14,0);c.stroke();ring(0,0,4);break
    case 'heart':
      c.beginPath();c.moveTo(0,11)
      c.bezierCurveTo(-23,-4,-9,-17,0,-7);c.bezierCurveTo(9,-17,23,-4,0,11);c.stroke();break
    case 'home':path(-13,-1,0,-12,13,-1);path(-10,-3,-10,11,-3,11,-3,4,3,4,3,11,10,11,10,-3);break
    case 'music':path(-5,7,-5,-8,10,-12,10,4);dot(c,-8,8,4.5,p);dot(c,7,5,4.5,p);break
    case 'back':path(11,0,-12,0,-3,-9);path(-12,0,-3,9);break
    case 'close':path(-9,-9,9,9);path(9,-9,-9,9);break
    case 'lock':box(-9,-2,18,14,2.5);ring(0,-6,6,Math.PI,Math.PI*2);path(-6,-6,-6,-3);path(6,-6,6,-3);path(0,4,0,7);break
    case 'check':path(-10,0,-3,8,11,-8);break
    case 'mic':
      box(-4.5,-13,9,16,4.5);ring(0,-2,9.5,0,Math.PI)
      path(0,8,0,13);path(-5,13,5,13);break
    case 'upload':case 'down':
      path(-12,6,-12,11,12,11,12,6)
      if(id==='down'){path(0,-12,0,5);path(-6,-1,0,5,6,-1)}
      else{path(0,-12,0,4);path(-6,-6,0,-12,6,-6)}
      break
    case 'info':case 'help':
      ring(0,0,12)
      if(id==='info'){dot(c,0,-5,1.65,p);path(0,0,0,6)}
      else{ring(0,-3.5,3.5,-Math.PI,.41*Math.PI);path(1,0,0,2);dot(c,0,6,1.4,p)}
      break
    case 'book':case 'end':
      path(-13,-10,-6,-10,0,-7,6,-10,13,-10,13,9,6,9,0,12,-6,9,-13,9,-13,-10)
      path(0,-7,0,11);break
    case 'menu':for(const v of [-8,0,8])path(-11,v,11,v);break
    case 'pen':path(-11,11,-9,4,6,-11,11,-6,-4,9,-11,11);path(3,-8,8,-3);break
    case 'star':case 'gift':star(c,0,0,14,p);break
  }
  c.restore()
}
