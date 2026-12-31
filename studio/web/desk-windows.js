import {box,dot,glow,gradient,path,sparkle,icon,text,wave,mint,quiet,snow,mono,gold,sans} from './desk-drawing.js';
import {seat,seatNumber} from './desk-view.js';

// A little painted backdrop stays behind in each window when its owner visits.
// The sill and the nameplate stay in place even when two actors share a room.
const skies={
  dragon:['#193756','#306574','#71bfae','#99ffda'],
  ears:  ['#272855','#57589d','#a890d5','#c5bbff'],
  book:  ['#412f4e','#85504f','#f0ad70','#ffc47a'],
  scarf: ['#502e50','#964f68','#ed8e83','#ffa296'],
  fan:   ['#123966','#3677a3','#84d7d5','#8fe4ff'],
  wings: ['#48285c','#873d78','#d37eac','#ff9acd'],
  whale: ['#142d65','#2e60a8','#6bc4d9','#9accff']
};
const paintings=new Map();
function skyline(c,seed){
  for(let i=0;i<22;i++){
    const x=i*15-10, h=15+(17*i+seed+4*i*i)%50;
    const y=174-h;
    box(c,x,y,17,h,0,'#141e46a6');
    if(i%3===1)box(c,x+5,y-5,5,6,0,'#1b24499c');
    for(let j=0;j<h-7;j+=9)if((i+j+seed)%4){
      box(c,x+4,y+j+5,3,4,0,'#fee0a594');
      if(i%2===0)box(c,x+10,y+j+5,3,4,0,'#b6eaff93');
    }
  }
}

function backdrop(c,mark) {
  const [top,middle,low,tint]=skies[mark];
  box(c,0,0,290,180,0,gradient(c,0,173,top,middle,low));
  glow(c,143,107,123,tint+'50');
  const seed=mark.charCodeAt(0);
  for(let i=0;i<33;i++){
    const x=(i*149+seed*11+i*i)%283,y=6+(i*71+seed*37)%124;
    if(i%7===0)sparkle(c,x,y,3+(i%3),'#fff3cea0');
    else dot(c,x,y,(1+i%3)*.58,'#f4f4ff91');
  }
  if(mark==='book'){
    // Brass desk lamp, the two sides of a bookcase and warm light on the shelf.
    for(const x of [0,216]){
      for(let row=0;row<2;row++){
        const y=102+row*65;
        box(c,x,y,75,6,0,'#442d43');
        box(c,x,y,74,1.5,0,'#f9b6789c');
        for(let k=0;k<6;k++){
          const h=24+(k*13+row*8+x*3)%26;
          c.save();c.translate(x+4+k*11,y);if(k===5)c.rotate(-.15);
          box(c,0,-h,9,h,1,['#653d4f','#8f5356','#45516a','#be7259'][(k+row)%4]);
          box(c,1,-h+5,7,2,0,'#f2c688a6');
          box(c,1,-7,7,1,0,'#f2c688a6');c.restore();
        }
      }
    }
    path(c,'M235 167V131L247 123M220 167H251',null,'#3d2c46',5);
    glow(c,247,139,51,'#ffc869d4');
    path(c,'M227 136L236 113H253L262 136Z','#ffdc99','#b3714c',1.7);
  }else if(mark==='wings'){
    c.save();c.translate(230,68);c.rotate(-.48);
    glow(c,0,0,57,'#fd8eac82');
    dot(c,0,0,22,'#f8bfd9');
    path(c,'M-21 -5Q0 7 21 -5Q14 20 0 22Q-19 20 -21 -5','#cf75b0');
    path(c,'M-21 -6C-82 1 -1 20 38 3 Q49 -2 21 -6',null,'#ffd8b0',3);c.restore();
    path(c,'M13 113L94 60M62 82L89 65',null,'#f3ccff77',1.7);
    sparkle(c,13,113,6,'#fff7cd');
    skyline(c,seed);
  }else if(mark==='whale'){
    for(let i=0;i<12;i++){
      const x=(i*73+11)%289, y=40+(i*41)%111, r=2+(i*5)%10;
      dot(c,x,y,r,'#c6feff22');c.strokeStyle='#bdeeff78';c.lineWidth=1.6;c.stroke();
      dot(c,x-r*.38,y-r*.45,r*.22,'#c5fffcad');
    }
    path(c,'M0 129Q39 117 80 141T170 142T290 132V180H0Z','#7bd3ec8a');
    path(c,'M0 146Q42 162 75 146T166 150T290 141V180H0Z','#295491e1');
    path(c,'M0 146Q42 162 75 146T166 150T290 141',null,'#adfff6d9',2);
    for(let i=0;i<13;i++)box(c,(i*41)%290,152+(i*9)%15,8,2,1,'#91fff6b0');
  }else if(mark==='fan'||mark==='dragon'){
    const lake=mark==='fan', x=lake?224:61;
    glow(c,x,76,57,'#fff9b99c');
    if(lake)dot(c,x,76,20,'#fff5c6');
    else path(c,'M65 56A20 20 0 1 0 80 82A17 17 0 0 1 65 56','#fff5c6');
    path(c,'M0 114Q17 116 43 93T103 110L162 123Q186 127 222 102T291 106V180H0Z','#30537d80');
    path(c,'M0 150Q46 109 76 127T151 155L221 129Q255 106 291 129V179H0Z','#1d3c5fa6');
    if(lake){
      path(c,'M0 148H290V180H0Z','#396f99');
      for(let j=0;j<7;j++)box(c,202+j*17%21,148+j*4,33-j*3,1.6,1,'#fde9ab9c');
      path(c,'M0 58Q40 68 61 105M-4 104Q15 77 29 79',null,'#183e5c',3);
      for(let j=0;j<5;j++){
        c.save();c.translate(7+j*11,65+j*j*1.9);c.rotate(j%2?1.5:-.15);
        path(c,'M0 0Q9 -13 30 1Q10 -1 0 0','#204a64');c.restore();
      }
    }else{
      path(c,'M0 164Q53 142 126 160T290 147V180H0Z','#163958');
      for(const [x,h] of [[9,57],[35,35],[251,42],[273,66]]){
        c.save();c.translate(x,168);c.scale(h/60,h/60);
        path(c,'M0 -60L-10 -31L-5 -34L-16 -14L-9 -16L-19 0H19L9 -16L16 -14L5 -34L10 -31Z','#14374d');c.restore();
      }
    }
  }else{
    if(mark==='ears'){
      path(c,'M52 0V58 M76 0V33 M223 0V43',null,'#e9dcff80',1.3);
      for(const [x,y] of [[52,62],[76,35],[223,42]]){
        glow(c,x,y,21,'#ffe99c70');sparkle(c,x,y,9,'#fff1c2');
      }
      path(c,'M210 101L241 70L257 92L282 67',null,'#ded4fa8f',1.5);
      for(const [x,y] of [[210,101],[241,70],[257,92],[282,67]])dot(c,x,y,3,'#f2eaff');
    }else{
      // A paper plane and its hand-drawn trail.
      c.setLineDash([5,6]);path(c,'M-4 110Q37 59 84 94 M190 106Q231 112 235 76',null,'#ffdbcead',2);c.setLineDash([]);
      path(c,'M211 63L257 48L239 83L230 71Z','#ffe1b9');
      path(c,'M230 71L257 48L225 68L228 81Z','#dd837b');
    }
    skyline(c,seed);
  }
  box(c,0,157,290,21,0,gradient(c,157,21,'#18204300','#122039bb'));
  box(c,0,169,290,8,0,'#0e1c36a1');
  box(c,0,169,290,1.5,0,tint+'a1');
}

function painting(c,mark){
  if(!paintings.has(mark)){
    const canvas=c.canvas.ownerDocument.createElement('canvas');
    canvas.width=580;canvas.height=360;
    const p=canvas.getContext('2d');p.scale(2,2);p.lineCap=p.lineJoin='round';
    backdrop(p,mark);paintings.set(mark,canvas);
  }
  c.drawImage(paintings.get(mark),0,0,290,180);
}

export function windowPane(c,a,v,stage,ui,matched){
  const {index,id,displayName,away,color,mark,talking}=a;
  const [x,y,w,h]=seat(index),tint=skies[mark][3];
  const selected=ui.pick===id, invited=v.feature==='recipients'&&v.cfg.invited.includes(id);
  const rim=selected||invited||a.choice?gold:talking?tint:away?color:'#adc7fc54';
  c.save();c.translate(x,y);
  if(selected||talking)box(c,-4,-4,w+8,h+8,23,null,rim+'41',5);
  box(c,0,0,w,h,20,'#0f1830');
  c.save();c.clip();
  if(away)c.globalAlpha=.32;
  painting(c,mark);
  c.globalAlpha=1;
  if(away){
    if(mark==='book'){
      box(c,86,138,122,7,3,'#bd947f');box(c,94,145,6,23,1,'#855871');box(c,195,145,6,23,1,'#855871');
      for(let i=0;i<3;i++)box(c,98,132-i*6,27+i*5,5,1,i===1?'#a7b9db':tint);
    }else{
      path(c,'M111 140V98Q111 89 120 89H170Q179 89 179 98V140M103 143H187M114 143V168M176 143V168',null,tint+'c7',4);
    }
  }
  box(c,0,177,w,53,0,selected?'#483c41':matched?'#194251':talking?'#283956':'#182440');
  if(v.feature==='cross'){
    box(c,9,173,w-18,3,1.5,tint);
    dot(c,w-10,174.5,4,tint);
  }
  text(c,seatNumber(index),18,24,18,'#eef4ffcd',640,'left',mono);
  if(v.sending||stage.late&&id===v.cfg.late){
    for(let i=0;i<3;i++)dot(c,243+i*11,25,3.6,snow);
  }else if(v.raw&&!away){
    const late=id===v.cfg.late;
    dot(c,262,26,15,late?'#851d63':'#101d3db5');
    icon(c,'check',262,26,24,late?'#ff8dc9':mint);
  }else if(invited){
    dot(c,262,26,15,gold);icon(c,'check',262,26,23,'#2d2952');
  }
  dot(c,24,203,7,away?'#152138':color);
  c.strokeStyle=tint;c.lineWidth=1.7;c.stroke();
  text(c,displayName,44,204,26,matched?mint:away?quiet:snow,625,'left',sans,163);
  if(v.cue.actor===id&&v.cue.count!=null&&!away){
    box(c,212,49,58,56,14,mint);
    text(c,String(v.cue.count),241,78,37,'#102442',720,'center');
  }
  if(v.cue.pausedVoice===id){
    text(c,'空位',269,24,20,quiet,570,'right');
    icon(c,'pause',183,204,18,tint);
    wave(c,202,204,36,24,9,tint);
    text(c,v.cfg.lastSyllable,271,204,21,tint,600,'right');
  }else if(away){
    text(c,'空位',269,204,20,quiet,570,'right');
  }else if(talking){
    for(let j=0;j<5;j++){
      const amp=(stage.still?1:.67+.33*Math.sin(11*stage.t+j*2.7))*[11,20,28,20,11][j];
      box(c,227+j*9,203-amp/2,5,amp,2.5,mint);
    }
  }else if(selected||matched)icon(c,'search',256,203,21,selected?gold:mint);
  c.restore();
  if(away)c.setLineDash([9,7]);
  box(c,0,0,w,h,20,null,rim,selected||invited||a.choice||talking?3.5:2);
  c.restore();
}
