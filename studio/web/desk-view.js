// Coordinates are in the two original LCD planes, before camera projection.
// The same rectangles drive painting, pointer targets and keyboard focus.
import cues from './desktop-cues.json';

export const seat=i=>[33+i%4*306,84+Math.floor(i/4)*244,290,230];
export const home=i=>{const [x,y,w]=seat(i);return [x+w/2,y+170];};
export const seatNumber=i=>String(i+1).padStart(2,'0');
export const deviceRect=i=>[960,337+i*70,276,68];
export const logRow=i=>[22,207+i*62,388,60];
export const filterRect=i=>[23+i*130,145,126,50];
export const tallyRect=i=>[23+i*130,668,126,72];
export const queryRect=[23,81,386,56], shortcutRect=[253,84,152,50];
export const inspectRect=[1134,594,106,82];
export const sourceNames={all:'全部',cloud:'联网',local:'本机'};

export function deskView(node,manifest) {
  const cfg=manifest.desktop, view=cfg.views[node.desk], cue=cues.nodes[node.id]||{};
  const raw=view.side==='raw', ready=view.side==='ready', sending=view.side==='sending';
  // A scene may point at an option already present on this beat, never
  // introduce an extra choice or infer a destination from translated labels.
  const choice=next=>next&&node.choices?.some(c=>!c.disabled&&c.next===next)?next:null;
  const tallies=cfg.tallies.map(({reply,target})=>({reply,choice:choice(target)}));
  const question=sending||['joined','cross'].includes(node.desk)||!!cue.source||tallies.some(t=>t.choice);
  const sources=raw&&(cues.sources.views.includes(node.desk)||cues.sources.nodes.includes(node.id));
  const lookup=raw&&!cues.beforeGreeting.includes(node.id)?cfg.lookup:'';
  const items=cfg.slots.map(({id,mark,reply},index)=>{
    const {displayName,color}=manifest.characters[id];
    return {id,index,mark,displayName,color,reply:raw?reply:'',choice:choice(cue.personChoices?.[id]),
      source:sources?(id===cfg.local?'local':'cloud'):null,
      away:node.omni?.away?.includes(id)??false,
      talking:!node.omni?.idle&&!cue.recording&&node.speaker===id&&!node.omni?.away?.includes(id)};
  });
  const mic=['both','mic','local'].includes(view.input), camera=['both','camera'].includes(view.input);
  const primary=manifest.characters[cfg.defaultAssistant].displayName;
  const devices=[
    {id:'mic',name:'桌麦',on:mic,value:view.input==='local'?'仅本机':mic?'已打开':'静音',
      info:view.input==='local'?'只在本机收音，远端通话已结束。':mic?'窗内能听见你在桌边说的话。':'窗内听不到你，你仍能用耳机听见她们。'},
    {id:'camera',name:'镜头',on:camera,value:camera?'已打开':'已盖住',
      info:camera?'镜头盖已拉开，桌前画面可见。':'镜头盖已合上，预览和指示灯都已关闭。'},
    {id:'default',name:'默认助手',on:true,value:primary,info:primary+' 会先接麦。一次只能指定一位。'}
  ];
  if(cue.deviceChoices?.keyboard)devices[2]={id:'keyboard',name:'键盘',on:true,value:'写草稿',info:'只在本机打字，先不发送。'};
  for(const d of devices)d.choice=choice(cue.deviceChoices?.[d.id]);
  const jumping=ready&&!view.record;
  const inspect=!view.onlySide&&!ready&&!sending&&view.feature!=='focus';
  return {...view,desk:node.desk,cue,items,devices,cfg,ready,raw,sending,question,tallies,sources,lookup,jumping,inspect,
    productName:cfg.account.productName,
    recipient:manifest.characters[cfg.provider].displayName,
    sender:manifest.characters[cfg.account.sender].displayName};
}

export function initialInspection(view){
  return {pick:view.cue.inspect||null,query:view.cue.searched?view.lookup:'',source:view.cue.source||'all'};
}

// Search only the service replies already received, never anything spoken
// on the main display, an account message or a private archive.
export function records(view,ui,late) {
  const rows=view.items.map(a=>late&&a.id===view.cfg.late?{...a,reply:''}:a);
  const received=rows.filter(a=>a.reply), q=ui.query.trim();
  const matches=rows.filter(a=>a.reply&&a.reply.includes(q)&&(ui.source==='all'||ui.source===a.source));
  const filters=Object.keys(sourceNames).map(key=>({key,label:sourceNames[key],
    count:received.filter(a=>key==='all'||a.source===key).length}));
  const tallies=view.tallies.map(t=>({
    ...t,count:received.filter(a=>a.reply===t.reply&&(ui.source==='all'||a.source===ui.source)).length
  }));
  return {rows,count:received.length,filters,tallies,matches,query:q,filtered:!!q||ui.source!=='all'};
}

export function actorSeat(actor){
  if(!actor)return;
  const x=actor.x+actor.p.dx*actor.h;
  const col=Math.max(0,Math.min(actor.index<4?3:2,Math.round((x-home(0)[0])/306)));
  return col+(actor.index<4?0:4);
}

export function readout(view,stage,ui) {
  const d=view.devices.find(d=>d.id===ui.pick);
  if(d)return {name:d.name+' · '+d.value,detail:d.info,device:d};
  const a=view.items.find(a=>a.id===ui.pick);
  if(!a)return;
  const seat=actorSeat(stage.actors.get(a.id));
  const status=view.cue.pausedVoice===a.id?'空位 · 语音停在「'+view.cfg.lastSyllable+'」':
    a.away?'空位 · 已离屏':seat!==a.index?'串门中 · 在 '+seatNumber(seat)+' 号窗':
    view.cue.recording&&a.id===view.cfg.local?'录音回放':a.talking?'正在说话':'在窗内';
  const reply=stage.late&&a.id===view.cfg.late?'等待回复':a.reply;
  return {name:a.displayName,detail:status,person:a,reply,source:sourceNames[a.source]};
}
