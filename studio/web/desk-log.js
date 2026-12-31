import {text,box,dot,icon,wave,glow,gradient,mint,snow,peach,quiet,gold,mono,sans} from './desk-drawing.js';
import {seatNumber,sourceNames,queryRect,shortcutRect,filterRect,tallyRect,logRow,records} from './desk-view.js';

const rule='#a1cce62e', mute='#91a8c1';
function header(c,title,mark,status,color=mint){
  icon(c,mark,42,43,30,color);
  text(c,title,71,44,29,snow,660);
  text(c,status,403,45,22,color,600,'right',sans,151);
}

function replies(c,v,stage,ui){
  const log=records(v,ui,stage.late);
  const {query,rows,matches,count,filters,tallies}=log;
  header(c,v.raw?'原始回答':'请求记录','log',v.ready?'待机':count+' / '+rows.length);
  if(v.raw){
    box(c,...queryRect,15,'#0a1729',ui.typing?gold:query?mint:'#779cbe72',ui.typing?3:1.8);
    icon(c,'search',51,108,23,query?mint:quiet);
    if(!ui.typing)text(c,query||'查找原文',77,110,23,query?snow:quiet,500,'left',sans,174);
    if(query){
      text(c,matches.length+' 条',344,110,23,matches.length?mint:gold,600,'right');
      icon(c,'close',379,109,22,quiet);
    }else if(v.lookup){
      box(c,shortcutRect[0]+5,90,142,38,11,'#24485a');
      icon(c,'search',279,108,16,mint);
      text(c,v.lookup,343,109,21,mint,600,'center',sans,94);
    }
    if(v.sources){
      for(const [i,f] of filters.entries()){
        const [x,y,w,h]=filterRect(i), active=f.key===ui.source;
        if(active)box(c,x,y+4,w,h-6,11,'#75efd924');
        text(c,f.label+' '+f.count,x+w/2,y+h/2+2,22,active?mint:quiet,active?650:500,'center');
      }
    }else{
      text(c,query&&!matches.length?'没有匹配的原文':'晚饭建议',31,173,21,query&&!matches.length?gold:mint,620);
      text(c,stage.late?'等候回复':'仅检索文字',401,173,19,quiet,500,'right');
    }
  }else{
    box(c,23,87,386,99,16,'#152c41',rule);
    icon(c,v.ready?'mic':'send',57,136,31,mint);
    text(c,v.ready?'群发准备':'已发送',90,118,24,snow,600);
    text(c,v.desk==='listen'?'松开后发送':v.ready?'等待提问':'等候各路回复',90,155,21,quiet);
    if(stage.meter)wave(c,281,137,95,39,21,mint);
  }
  box(c,26,202,380,1,0,rule);
  for(const a of rows){
    const [x,y,w,h]=logRow(a.index),cy=y+h/2;
    const picked=ui.pick===a.id,matched=matches.includes(a);
    if(picked){
      box(c,x,y,w,h,12,'#324357',a.color,2.5);
      box(c,x+1,y+12,5,h-24,2,a.color);
    }else if(a.choice)box(c,x,y,w,h,12,'#393447',gold+'aa',2);
    else if(log.filtered&&matched)box(c,x,y,w,h,11,'#429c952b');
    c.save();
    if(!picked&&log.filtered&&!matched)c.globalAlpha=.44;
    dot(c,45,cy,6,a.color);
    text(c,seatNumber(a.index),61,cy+1,18,mute,550,'left',mono);
    text(c,a.displayName,99,cy+1,23,snow,570,'left',sans,145);
    if(a.source)text(c,sourceNames[a.source],276,cy+1,18,a.source==='local'?mint:quiet,500,'center');
    if(a.reply)text(c,a.reply,394,cy+1,26,picked||log.filtered&&matched?mint:snow,630,'right',sans,87);
    else if(v.ready)text(c,'待机',394,cy+1,21,mute,500,'right');
    else for(let j=0;j<3;j++)dot(c,352+j*16,cy,3.5,j===1?mint:quiet);
    c.restore();
    if(!picked)box(c,34,y+h,364,1,0,rule);
  }
  if(v.raw){
    tallies.forEach(({reply,count,choice},i)=>{
      const [x,y,w,h]=tallyRect(i),active=query===reply;
      box(c,x+3,y,w-6,h,15,active?'#a1f2dd':choice?'#393447':'#1b344a',active?mint:choice?gold:'#88d9da38',choice?2.5:1.5);
      text(c,reply,x+19,y+36,21,active?'#123346':snow,550);
      text(c,count,x+w-20,y+37,29,active?'#10334a':choice?gold:mint,680,'right',mono);
    });
  }else{
    icon(c,'folder',48,695,27,quiet);
    text(c,'本机收藏',77,696,23,quiet);
    text(c,v.cfg.archive.number-1+' 条',397,696,24,snow,600,'right');
    text(c,v.cfg.archive.folder,34,736,17,mute,500,'left',mono);
  }
}

function archive(c,v,ui){
  const a=v.cfg.archive, selected=ui.pick==='archive';
  header(c,v.side==='archive'?'本机收藏':'本机记录','archive','仅本机');
  text(c,a.folder,31,113,21,quiet,500,'left',mono);
  box(c,23,156,386,354,23,gradient(c,156,354,'#26485b','#172841'),selected?mint:rule,2);
  text(c,'第 '+a.number+' 条',48,211,35,snow,670);
  icon(c,selected?'close':'bookmark',363,208,28,mint);
  text(c,a.title,48,268,25,'#d9e8f9',570);
  wave(c,50,353,323,89,66,mint);
  box(c,47,414,336,1,0,rule);
  icon(c,'lock',63,456,23,quiet);
  text(c,'原声 · 只读',89,457,21,quiet);
  text(c,selected?'收起':'查看范围',381,457,21,mint,570,'right');
  if(selected){
    text(c,'录音范围',34,564,23,mint,600);
    text(c,v.cfg.question,34,625,23,snow,560,'left',sans,372);
    text(c,'至「'+v.cfg.lookup+'」',34,670,23,snow,560);
    text(c,'保存在这台电脑上',34,725,20,quiet);
  }else{
    icon(c,'computer',48,571,26,mint);
    text(c,'双卡主机',76,573,23,snow,550);
    text(c,'显存容量',399,573,19,quiet,500,'right');
    for(let i=0;i<2;i++){
      const y=632+i*59;
      text(c,'GPU 0'+(i+1),34,y,19,quiet,500,'left',mono);
      for(let j=0;j<14;j++)box(c,139+j*11,y-9,7,18,2,i?'#93b8f8':'#77d7cc');
      text(c,'24 GB',397,y+1,23,snow,600,'right',mono);
    }
  }
}

function submission(c,v){
  const frozen=v.side==='frozen', second=v.desk!=='scan',queued=v.desk==='queued';
  text(c,'评分请求',31,147,32,snow,640);
  box(c,25,194,382,79,15,'#273445',rule);
  icon(c,'check',59,233,28,mint);
  text(c,'正面 · 已送达',93,234,25,mint,600);
  if(second){
    box(c,25,291,382,79,15,'#273445',rule);
    icon(c,queued?'clock':'close',59,330,26,queued?gold:quiet);
    text(c,frozen?'背面 · 已撤回':v.subtitle,93,331,25,queued?gold:quiet,600);
    if(queued)text(c,'检测到缺页，自动补全',36,412,22,gold);
  }
  box(c,25,601,382,118,17,frozen?'#484d5b':'#101b2a',rule,2);
  if(frozen||v.desk==='recall')text(c,v.cfg.account.draft,49,658,26,frozen?'#c0c5cf':snow);
  if(frozen)icon(c,'lock',364,658,26,'#aeb3be');
}

function account(c,v){
  const locked=!['submission','frozen'].includes(v.side);
  header(c,'原版客户端','computer',v.productName,locked?'#ced2dc':mint);
  box(c,27,84,378,1,0,rule);
  if(!locked){submission(c,v);return;}
  box(c,23,119,386,347,19,'#353e51','#8b96ab70');
  icon(c,'lock',63,167,30,peach);
  text(c,'账号已暂停',95,169,23,peach,620);
  text(c,'Your access to',48,227,26,snow,570);
  text(c,v.productName+' is on hold',48,267,27,snow,650,'left',sans,335);
  const lines=v.cfg.account.reason.match(/.{1,32}(?:\s|$)/g);
  lines.forEach((s,i)=>text(c,s.trim(),48,314+i*28,19,'#d3daea',470,'left',sans,332));
  box(c,48,396,334,1,0,'#a8b2cb5e');
  text(c,'Personal',48,431,23,snow,600);
  if(v.cue.firstRecord){
    box(c,23,488,386,253,19,'#152b3e','#7ef8d18c');
    icon(c,'log',59,535,25,mint);
    text(c,'附件 · 调用记录',86,537,24,mint,620);
    box(c,47,579,335,1,0,rule);
    text(c,'第一条',48,626,24,quiet,560);
    text(c,v.cfg.account.firstRecord,380,625,32,snow,640,'right');
    icon(c,'lock',57,697,21,quiet);
    text(c,'仅显示第一行',81,699,20,quiet);
  }else if(v.feature==='notice'||v.cue.envelope){
    box(c,23,488,386,253,19,'#152b3e','#7ef8d18c');
    text(c,'隔离会话',46,531,24,mint,620);
    if(v.cue.envelope){icon(c,'chat',214,628,58,mint);return;}
    text(c,v.sender+'  →  '+v.recipient,384,531,19,quiet,530,'right',sans,202);
    v.cfg.notice.forEach((s,i)=>{
      const [time,...message]=s.split(/\s+/);
      text(c,time,46,586+i*49,19,quiet,550,'left',mono);
      text(c,message.join(' '),161,586+i*49,21,snow,580,'left',sans,225);
    });
    icon(c,'lock',56,697,21,quiet);
    text(c,'附件未展开',81,699,20,quiet);
  }else if(v.side==='capacity'){
    text(c,'本机显存',33,541,23,quiet);
    text(c,'48 / 48 GB',33,608,39,peach,650,'left',mono);
    for(let i=0;i<24;i++)box(c,33+i*15.3,662,10,40,3,peach);
  }else if(v.side==='trial'){
    text(c,'远端算力',33,539,23,quiet);
    text(c,v.subtitle,33,610,31,mint,600);
    text(c,'main.ts',33,682,23,quiet,500,'left',mono);
  }else if(v.subtitle){
    icon(c,'check',50,554,30,mint);
    text(c,v.subtitle,80,555,26,mint,600);
  }
}

export function side(c,view,stage,ui){
  if(view.side==='off'){box(c,0,0,432,768,0,'#090d17');return;}
  const original=!(view.raw||view.ready||view.sending||['archive','system'].includes(view.side));
  box(c,0,0,432,768,0,gradient(c,0,768,original?'#242938':'#102438','#0d182c'));
  if(!original)glow(c,367,-51,343,'#287f7d49');
  if(view.raw||view.ready||view.sending)replies(c,view,stage,ui);
  else if(original)account(c,view);
  else archive(c,view,ui);
}
