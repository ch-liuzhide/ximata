// Same pair of LCD textures in Studio, the offline reader and the 3D set.
import {preload,ready} from './omni-chibi.js';
import {arrange,paintActors,running,manual} from './desk-actors.js';
import {actorSeat,deskView,initialInspection,seat,seatNumber,deviceRect,readout,records} from './desk-view.js';
import {text,box,dot,icon,orbit,path,wave,glow,gradient,snow,mint,quiet,gold,peach,mono,sans} from './desk-drawing.js';
import {side} from './desk-log.js';
import {windowPane} from './desk-windows.js';

function consolePane(c,v,ui){
  const [x,y,w,h]=seat(7);
  box(c,x,y,w,h,20,'#111c33','#a5c7f440',2);
  for(const [i,d] of v.devices.entries()){
    const [left,top,width,height]=deviceRect(i),cy=top+height/2;
    const active=ui.pick===d.id, col=d.choice?gold:i===2?quiet:d.on?mint:peach;
    if(active||d.choice)box(c,left+4,top+3,width-8,height-6,13,active?'#274460':'#393447',active?mint:gold+'75');
    if(i&&!(d.choice||active))box(c,x+21,top,w-42,1,0,'#8faace49');
    icon(c,d.id,left+29,cy,i===2?25:29,col,!d.on&&i!==2);
    text(c,d.name,left+55,cy+1,i===2?20:23,i===2?quiet:snow,550);
    text(c,d.value,left+width-35,cy+1,21,col,600,'right');
    if(v.inspect)icon(c,'arrow',left+width-17,cy,15,d.choice?gold:quiet);
  }
  if(v.feature==='notes')v.items.forEach((a,i)=>{
    c.save();c.translate(1001+(i%4)*61+(i>3?23:0),390+Math.floor(i/4)*65);c.rotate((i%3-1)*.16);
    box(c,-36,-34,72,76,3,'#08112855');
    box(c,-36,-38,72,76,3,a.color);box(c,-36,-38,72,76,3,'#ffffffa1');
    box(c,-17,-44,34,13,2,'#f9f1ccbc');
    text(c,'占座',0,1,21,'#352f52',660,'center');c.restore();
  });
}

function petals(c,v){
  icon(c,'pause',95,108,23,peach);
  for(let i=0;i<80;i++){
    const x=49+(i*169)%1178,y=130+(i*43)%389;
    if(v.items.some((_,k)=>Math.abs(x-178-k%4*306)<55&&Math.abs(y-174-Math.floor(k/4)*244)<61))continue;
    c.save();c.translate(x,y);c.rotate(i*1.4);
    path(c,'M0 0 Q-29 -23 1 -44 L4 -34 L12 -41 Q27 -14 0 0',i%2?'#ffb8dcd9':'#ffd8ecbf');c.restore();
  }
}

function inspection(c,item){
  const {person:a,device:d}=item;
  if(a){
    box(c,57,608,60,56,16,a.color+'45',a.color,2);
    text(c,seatNumber(a.index),87,638,24,snow,650,'center',mono);
    text(c,item.name,144,637,31,snow,650,'left',sans,196);
    text(c,item.detail,367,637,25,quiet,550);
    if(item.reply){
      text(c,(item.source?item.source+' · ':'')+'原文',911,637,23,quiet,550,'right');
      text(c,item.reply,947,637,30,mint,640,'left',sans,171);
    }
  }else{
    icon(c,d.id,86,636,35,mint,!d.on&&d.id!=='default');
    text(c,item.name,135,637,26,snow,620);
    text(c,item.detail,438,637,24,quiet);
  }
  icon(c,'close',1193,637,28,snow);
}

function ribbon(c,v,stage,ui){
  box(c,33,579,1208,114,21,'#101b34','#91b6f449',1.6);
  const item=readout(v,stage,ui);
  if(item){inspection(c,item);return;}
  if(stage.meter){
    const listening=v.desk==='listen';
    icon(c,listening?'mic':'volume',87,635,35,mint);
    text(c,listening?'收音':'试音',137,636,27,snow,610);
    wave(c,294,635,727,58,122,'#556784');
    const progress=Math.min(1,stage.t/1.28);
    c.save();c.beginPath();c.rect(294,590,733*progress,90);c.clip();
    wave(c,294,635,727,58,122,mint);c.restore();
    text(c,Math.round(progress*100)+'%',1195,636,24,mint,600,'right',mono);
  }else if(v.desk==='playback'||v.desk==='trim'||v.cue.recording||v.side==='archive'){
    const trim=v.desk==='trim',pause=v.desk==='playback';
    const title=pause?'试音回放':trim?'选取片段':v.cue.recording?'单独录音':'第 '+v.cfg.archive.number+' 条';
    const status=pause?'已暂停':trim?'尚未保存':v.cue.recording?'4 秒':'本机收藏';
    icon(c,pause?'pause':trim||v.cue.recording?'mic':'bookmark',80,636,34,mint);
    text(c,title,135,636,27,snow,610);
    wave(c,326,636,653,62,123,'#586586');
    const l=trim?417:326,r=pause?695:trim?916:989;
    c.save();c.beginPath();c.rect(l,589,r-l,93);c.clip();
    wave(c,326,636,653,62,123,mint);c.restore();
    if(trim||pause)box(c,r,599,4,74,2,gold);
    if(trim)box(c,l,599,4,74,2,gold);
    text(c,status,1195,636,24,quiet,570,'right');
  }else if(v.cue.draft){
    const filled=v.cue.draft==='written';
    icon(c,'keyboard',85,636,36,gold);
    box(c,131,597,903,77,14,'#0d1429','#91b6f45e');
    const draft=filled?v.cfg.draft:'';
    text(c,draft,153,636,32,snow,550,'left',sans,855);
    box(c,156+Math.min(855,c.measureText(draft).width),616,3,40,1,mint);
    text(c,filled?'未发送':'已清空',1195,636,26,filled?gold:quiet,570,'right');
  }else if(v.question||v.caption){
    const caption=v.caption||v.cfg.question,done=v.items.length-Number(stage.late);
    if(v.caption)icon(c,v.feature==='recipients'?'send':'bookmark',87,636,36,gold);
    else wave(c,69,635,85,53,18,mint);
    text(c,caption,v.caption?143:197,636,31,snow,600,'left',sans,761);
    text(c,v.caption?(v.feature==='recipients'?v.cfg.invited.length+' 位收件人':'收藏夹'):
      v.sending?'发送中':done+' / '+v.items.length+'  已回复',1195,636,23,mint,560,'right');
  }else if(v.desk==='sealed'||v.desk==='voice'||v.desk==='hand'){
    const sound=v.input==='mic',picture=v.input==='camera';
    icon(c,picture?'camera':'mic',85,636,35,sound||picture?mint:peach,!sound&&!picture);
    text(c,sound?'仅传声音':picture?'仅传画面':'输入已关闭',135,636,28,snow,600);
    text(c,sound?'窗内听得见你，看不到你':picture?'窗内看得见你，听不到你':'窗内看不到你，也听不到你',407,637,24,quiet,520);
    icon(c,'volume',1010,636,30,mint);
    text(c,'耳机接通',1195,636,24,mint,570,'right');
  }else if(v.jumping){
    icon(c,'mic',82,636,34,quiet,true);
    text(c,'等待试音',135,636,27,snow,600);
    box(c,355,635,520,2,0,'#54617f');
    text(c,'点小人试动作',1195,636,23,mint,570,'right');
  }else{
    const speaker=v.items.find(a=>a.talking);
    const local=v.input==='local';
    icon(c,'volume',83,636,34,mint);
    text(c,speaker?speaker.displayName:local?'本机收音':'桌面通话',134,636,28,snow,600);
    if(speaker)wave(c,362,636,608,54,118,mint);
    else for(let i=0;i<81;i++)dot(c,365+i*7.3,636,1.9,'#7888ab');
    text(c,speaker?'正在说话':local?'仅本机':'等待发言',1195,636,23,speaker?mint:quiet,560,'right');
  }
}

// A shared window can contain two faces. Keep the selected nameplate at
// home, and carry its number over the actual person for the duration of a visit.
function locator(c,stage,pick){
  const a=stage.actors.get(pick);
  if(!a)return;
  const at=actorSeat(a);
  if(at===a.index&&![...stage.actors.values()].some(b=>b!==a&&actorSeat(b)===at))return;
  const x=a.x+a.h*a.p.dx,y=Math.min(seat(at)[1]+21,a.y+a.h*(a.p.dy-1)-16);
  c.save();c.translate(x,y);
  box(c,-21,-13,42,25,8,gold,'#171e37',1.5);
  path(c,'M-6 11H6L0 18Z',gold);
  text(c,seatNumber(a.index),0,0,18,'#362544',720,'center',mono);
  c.restore();
}

function main(c,v,stage,ui) {
  if(v.onlySide){box(c,0,0,1280,720,0,'#090d17');return;}
  box(c,0,0,1280,720,0,gradient(c,0,720,'#101a34','#192340','#15203c'));
  glow(c,934,15,503,'#624b9e38');glow(c,77,670,460,'#24657740');
  orbit(c,64,42,.93);text(c,'OmniAI',106,44,33,snow,720);
  box(c,260,28,1.5,28,0,'#98b0d27d');
  text(c,v.question?'群发会话':'我的桌面',286,44,23,quiet,550);
  if(v.record){
    dot(c,878,43,7,'#ff998d');text(c,'REC',897,44,20,'#ffb1a5',650,'left',mono);
  }
  const status=stage.late?v.cfg.views.request.title:v.desk==='trim'?'本机收藏 · '+(v.cfg.archive.number-1)+' 条':v.title;
  text(c,status,1235,44,23,mint,580,'right',sans,272);
  const matches=v.raw&&!ui.pick&&(ui.query.trim()||ui.source!=='all')?records(v,ui,stage.late).matches:null;
  for(const a of v.items)windowPane(c,a,v,stage,ui,matches?.includes(a));
  consolePane(c,v,ui);
  paintActors(c,stage,v);
  if(ui.pick)locator(c,stage,ui.pick);
  if(v.feature==='petals')petals(c,v);
  ribbon(c,v,stage,ui);
}

function paint(mc,sc,node,manifest,seconds=null,tap=null,ui,view=deskView(node,manifest)){
  const stage=arrange(node,view.cfg,view,seconds,tap);
  ui??=initialInspection(view);
  function draw(c,w,h,fn) {
    if(!c)return;
    c.save();c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0);
    c.imageSmoothingQuality='high';
    c.lineCap=c.lineJoin='round';fn(c,view,stage,ui);c.restore();
  }
  draw(mc,1280,720,main);draw(sc,432,768,side);
  return stage;
}

globalThis.OmniDesk={paint,preload,ready,running,manual};
