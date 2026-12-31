// Anonymous scene directions live with the 1704 shot data. Everything here
// can be sampled at any time, including a direct jump to a later shot.
import cues from './desktop-cues.json';
import {draw,pose,preset,durations} from './omni-chibi.js';
import {home,seat} from './desk-view.js';

const clamp=n=>Math.max(0,Math.min(1,n));
function ease(x){const t=clamp(x);return t*t*(3-2*t);}
const height=151;
export const manual=node=>cues.preset.includes(node.desk);
export function running(node,view){
  const cue=cues.nodes[node.id];
  return !view.onlySide&&!cue?.hold&&(cues.meter.includes(node.desk)||!!cue?.motion||
    (!manual(node)&&!cues.still.includes(node.desk)));
}

function seats(who,host,mode,t,still){
  const [cx,cy]=home(host.index);
  const distance=(cx-who.x)/who.h;
  if(mode==='tuck'||mode==='ready'){
    const u=mode==='tuck'?ease(t/.5):1;
    host.p.tail-=.92*u;host.tailScale=1-.21*u;host.p.look=-1;
    who.p=pose('peek',.45+.55*u);who.p.look=1;
    return;
  }
  if(mode==='visit'||mode==='beside'){
    // Leave shoulder room for a second head on the same sill.
    who.h=host.h=128;
    const u=mode==='visit'?clamp(t/1.65):1, land=ease((u-.78)/.22);
    const gap=(cx-who.x)/who.h+.12;
    who.p=pose('visit',u*.38,1,gap);
    host.p=pose('visit',u*.38,1,gap,true);
    const share=ease((u-.48)/.5);
    host.x+=26*share;who.x-=26*share;
    host.p.tail-=.92;host.tailScale=.79;
    who.seated=.92*land;host.seated=.75*land;
    who.face=land>.2?'happy':'shy';host.face='happy';who.front=true;
    return;
  }
  const enter=mode==='arrive';
  if(enter&&t<.43)return;
  const phase=enter?clamp((t-.43)/.76):1;
  const rise=mode==='spring'?ease(t/.43):['share','shareEnd'].includes(mode)?1:0;
  const apart=mode==='share'?ease(t/.55):mode==='shareEnd'?1:0;
  // Run across the shared sill. The last step arcs onto the flukes.
  const landing=ease((phase-.67)/.33);
  const bounce=mode==='spring'&&!still?Math.sin(rise*Math.PI):0;
  host.x=cx-44*ease((phase-.46)/.54)-18*apart;
  host.p.tail+=.58*landing-.92*apart;
  host.tailScale=1+.39*landing*(1-apart);
  host.p.look=1;
  host.face=apart>.4?'happy':mode==='squash'?'angry':'surprise';
  host.h=height-27*landing;
  if(enter&&phase<1){
    const step=pose('squeeze',phase*.4,1,distance+29/who.h+.6);
    const arc=pose('jump',clamp((phase-.53)/.47)*.72);
    who.x+=height*step.dx;
    who.p={...step,dx:0,dy:step.dy+arc.dy,head:arc.head};
    who.y-=12*landing;who.h-=27*landing;
    who.p.leftArm+=arc.leftArm;who.p.rightArm+=arc.rightArm;
    who.face='happy';who.seated=landing;who.front=true;
    return;
  }
  who.x=cx+29+15*rise+18*apart;
  who.y=cy-12*(1-rise)-bounce*24;
  who.p=pose('jump',.45+.55*landing);
  who.p.look=-1;
  who.p.head=-.1*(1-rise);
  who.p.leftArm+=.36*(1-rise);
  who.face=rise===1?'shy':mode==='spring'||mode==='squash'?'surprise':'happy';
  who.h=124;who.seated=landing*(1-rise);
  who.front=true;
}

// Keep each visitor paired only with an occupied neighbour on the same row.
// A story cut, absent occupant or side-only shot always wins over improvisation.
function wander(actors,t){
  const a=[...actors.values()];
  if(a.length!==7||t<4.5)return;
  const k=Math.floor((t-4.5)/7.8);
  const i=(k*5+1)%7;
  const j=i+(i===3||i===6?-1:1);
  const act=['visit','walk','peek','jump','squeeze','shake'][k%6];
  const u=((t-4.5)%7.8)/durations[act];
  if(u>1)return;
  const dir=Math.sign(j-i),d=306/a[i].h;
  a[i].p=pose(act,u,dir,d);
  a[i].front=true;
  if(act==='visit'||act==='squeeze'){
    a[j].p=pose(act,u,dir,d,true);
    if(u>.35&&u<.7)a[j].face=act==='squeeze'?'surprise':'happy';
  }
  if(u>.21&&u<.76)a[i].face=act==='peek'?'shy':act==='shake'?'surprise':'happy';
}
export function arrange(node,cfg,view,seconds=null,tap=null){
  const still=seconds==null,t=still?3.1:seconds, key=node.desk, cue=cues.nodes[node.id]||{};
  const meter=cues.meter.includes(key);
  const frozen=manual(node)||cue.hold||cues.still.includes(key);
  const late=cue.seat==='arrive'&&t<.43;
  const actors=new Map();
  if(!view.onlySide)cfg.slots.forEach(({id,mark},index)=>{
    if(node.omni?.away?.includes(id))return;
    const [x,y]=home(index);
    const live=!frozen&&!still&&!late;
    const p=live?pose('idle',(t/durations.idle+.186*index)%1):pose('idle',0);
    if(live&&!cue.recording&&node.speaker===id){
      p.head+=.038*Math.sin(t*5);
      p.leftArm+=.22+.11*Math.sin(t*4.6);
    }
    actors.set(id,{id,index,x,y,h:height,p,mark,face:'base'});
  });
  const stage={actors,t,meter,late,still};
  if(manual(node)){
    const actor=actors.get(tap?.id);
    if(actor&&view.side==='ready'&&!view.record&&tap.progress<1){
      actor.p=preset('jump',tap.progress);
      actor.p.dy*=.52;
      actor.p.sy=Math.min(1,actor.p.sy);
      actor.clip=true;
    }
    return stage;
  }
  const guest=actors.get(cfg.late),host=actors.get(cfg.local);
  if(cue.seat&&guest&&host)seats(guest,host,cue.seat,t,still);
  if(cue.gather)for(const a of actors.values()){
    const u=clamp((t-a.index*.025)/durations.jump);
    a.p=pose('jump',u);a.face='happy';a.h=height+9*ease(u);
  }
  if(view.feature==='cross'){
    const white=[...actors.values()].find(a=>a.mark==='dragon');
    const cat=[...actors.values()].find(a=>a.mark==='ears');
    if(white&&cat){
      white.front=true; white.hideTail=true; white.p.look=1;
      cat.p.look=-1;cat.face=cue.catch?'happy':'surprise';
      if(cue.catch)cat.p.leftArm+=1.1;
      const [from,to]=cue.reach??[1,1];
      const progress=from+(to-from)*ease(t/.87);
      stage.reach={white,cat,progress,wiggle:still||cue.catch||progress<1?0:Math.sin(t*8)};
    }
  }
  if(cue.motion&&actors.has(cue.actor)){
    const a=actors.get(cue.actor);
    const end=cue.holdAt??1;
    a.p=pose(cue.motion,still?(cue.holdAt??.46):Math.min(end,clamp(t/durations[cue.motion])),cue.direction??-1);
    a.face=cue.face;a.pad=cue.pad;
  }
  if(cue.raiseHand&&actors.has(cue.actor)){
    const a=actors.get(cue.actor);
    const u=still||cue.held?1:ease(t/.48);
    a.p.leftArm=1.5*u;
    a.p.head-=.07*u;
  }
  if(view.feature==='petals'){
    const paused=[...actors.values()].find(a=>a.mark==='dragon');
    if(paused){paused.p=pose('idle',0);paused.face='surprise';}
  }
  if(!still&&!cues.nodes[node.id]&&cues.roam.includes(key)&&!actors.has(node.speaker))wander(actors,t);
  return stage;
}

function tail(c,{white,cat,progress:u,wiggle}){
  const x=white.x+8,y=white.y-25;
  const tx=x+42+(cat.x-40-x-42)*u,ty=y-22+(cat.y-128-y+22+wiggle*5)*u;
  c.save();
  c.lineCap='round'; c.lineJoin='round';
  c.beginPath();c.moveTo(x,y+8);
  c.bezierCurveTo(x+56*u+12,y+39,tx-27,y+13*(1-u),tx+4,ty);
  c.lineTo(tx-5,ty-3);
  c.bezierCurveTo(tx-29,y-13+u*4,x+52*u+16,y+11,x,y-11);
  c.closePath();
  const g=c.createLinearGradient(x,y-10,x,y+20);
  g.addColorStop(0,'#fffdf7');g.addColorStop(.62,'#f8f3f6');g.addColorStop(1,'#c5bad0');
  c.fillStyle=g;c.fill();c.strokeStyle='#46364a';c.lineWidth=2.2;c.stroke();
  c.save();c.clip();
  c.beginPath();c.moveTo(x,y+3);c.bezierCurveTo(x+62*u,y+29,tx-29,y+4,tx+1,ty);
  c.strokeStyle='#c5b5c4';c.lineWidth=1.3;c.stroke();
  for(let i=0;i<5;i++){
    c.beginPath();c.moveTo(x+i*15,y+4);c.quadraticCurveTo(x+i*15+9,y-6,x+i*15+19,y+6);
    c.strokeStyle='#decfd5';c.stroke();
  }
  c.restore();
  c.translate(tx,ty);c.rotate( .36+wiggle*.24 );
  c.beginPath();c.moveTo(-5,4);c.quadraticCurveTo(-16,-9,4,-23);
  c.quadraticCurveTo(16,-7,4,3);c.closePath();
  c.fillStyle='#d5ffed';c.fill();c.lineWidth=2.5;c.strokeStyle='#463350';c.stroke();
  c.beginPath();c.moveTo(0,1);c.lineTo(3,-15);c.strokeStyle='#79c3ad';c.lineWidth=2;c.stroke();
  c.restore();
}

export function paintActors(c,stage,view){
  const rows=[...stage.actors.values()];
  if(view.feature==='focus'){
    const a=rows.find(a=>a.mark==='scarf');
    c.save();c.beginPath();c.roundRect(32,83,1210,476,22);c.clip();
    c.fillStyle='#34213a';c.fillRect(32,83,1210,476);
    if(a)draw(c,a.id,640,1293,1910,'happy',{...a.p,head:0,sy:1});
    c.restore();return;
  }
  for(const a of rows.sort((a,b)=>Number(!!a.front)-Number(!!b.front))){
    if(a.hideTail&&stage.reach)tail(c,stage.reach);
    c.save();
    if(a.clip){c.beginPath();c.roundRect(...seat(a.index),21);c.clip();}
    draw(c,a.id,a.x,a.y,a.h,a.face,a.p,{shadow:true,seated:a.seated,hideTail:a.hideTail,tailScale:a.tailScale,pad:a.pad});
    c.restore();
  }
}
