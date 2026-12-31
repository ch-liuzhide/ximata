import {seat,seatNumber,deviceRect,queryRect,inspectRect,logRow,filterRect,tallyRect,shortcutRect,records,readout,sourceNames} from './desk-view.js';

// Only describe what is on the current screen. In particular, a notification
// icon cannot expose the message or a date from the other branch.
function sideLabel(v){
  if(v.side==='off')return '左竖屏已关闭';
  if(v.raw)return '左竖屏 · 原始回答';
  if(v.ready||v.sending)return '左竖屏 · 请求记录 · '+v.title;
  if(['archive','system'].includes(v.side))return '左竖屏 · 本机收藏 · '+v.cfg.archive.title;
  const client='左竖屏 · '+v.productName+' 原版客户端 · ';
  if(v.side==='submission')return client+v.subtitle;
  if(v.side==='frozen')return client+'输入框已冻结';
  const paused=client+'Personal 账号已暂停';
  if(v.cue.envelope)return paused+' · 隔离会话通知';
  if(v.feature==='notice')return paused+' · '+v.sender+' → '+v.recipient+' · '+v.cfg.notice.join(' · ')+' · 附件未展开';
  if(v.cue.firstRecord)return paused+' · 第一条记录 · '+v.cfg.account.firstRecord;
  if(v.side==='capacity')return paused+' · 本机显存 48 / 48 GB';
  return v.subtitle?paused+' · '+v.subtitle:paused;
}

// Native controls lie on the very same projected planes as the painted LCDs.
// No conversion through an axis-aligned bounding box, even at the day crop.
export function createControls(plane,side,view,ui,{refresh,jump,choose,report}){
  const controls=[],rows=[],tallies=[],sources=[],slots=[];
  side.setAttribute('role','group');side.ariaLabel=sideLabel(view);
  plane.setAttribute('role','group');plane.ariaLabel='主屏 · OmniAI';
  let stage,query,shortcut,close,archive;
  function place(el,parent,[x,y,w,h]) {
    el.style.cssText='position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;box-sizing:border-box;border:0;padding:0;margin:0;background:transparent;border-radius:13px;touch-action:manipulation;';
    parent.appendChild(el);controls.push(el);
    return el;
  }
  function button(parent,id,rect,name,act){
    const b=place(document.createElement('button'),parent,rect);
    b.type='button';b.dataset.desk=id;
    b.ariaLabel=b.title=name;
    b.style.cursor='pointer';
    b.onclick=act;
    return b;
  }
  function reset(){
    ui.pick=null;ui.query='';ui.source='all';
    if(query)query.value='';
  }
  function handleKey(e){
    if(e.isComposing){e.stopPropagation();return;}
    if(e.key==='Escape'){
      if(!ui.pick&&!ui.query&&ui.source==='all'&&!ui.typing)return;
      e.preventDefault();reset();query?.blur();refresh();
    }
    // Search caret keys, activation, and number keys must not drive the story.
    if(e.target===query||['Escape',' ','Enter','ArrowLeft','ArrowRight','1','2','3'].includes(e.key))e.stopPropagation();
  }
  plane.onkeydown=side.onkeydown=handleKey;
  function pick(id){
    const person=view.items.find(a=>a.id===id);
    if(view.raw&&person&&!records(view,ui,stage.late).matches.some(a=>a.id===id))reset();
    ui.pick=ui.pick===id?null:id;
    refresh();
    if(ui.pick&&person?.choice)choose?.(person.choice);
  }
  function search(value){
    ui.query=value;ui.pick=null;query.value=value;refresh();
  }
  function personAt(e,a) {
    // Keyboard and labels always identify the home window. An actual point
    // above the sill belongs to the nearest visible actor, including a guest.
    if(e.offsetY<177){
      const [x,y]=seat(a.index);
      let best=Infinity, nearest;
      for(const actor of stage.actors.values()){
        const ax=actor.x+actor.h*actor.p.dx,ay=actor.y-actor.h*(.55-actor.p.dy);
        const dist=Math.hypot((e.offsetX+x-ax)*1.25,e.offsetY+y-ay);
        if(dist<actor.h*.61&&dist<best){best=dist;nearest=actor.id;}
      }
      if(nearest)return nearest;
    }
    return a.id;
  }
  if(!side.hidden&&view.raw){
    query=place(document.createElement('input'),side,[queryRect[0],queryRect[1],230,queryRect[3]]);
    query.type='text';query.ariaLabel='查找原文';query.dataset.desk='query';
    query.placeholder='查找原文';query.autocomplete='off';query.spellcheck=false;
    query.maxLength=24;query.enterKeyHint='search';query.value=ui.query;
    query.style.cssText+='padding:0 6px 0 54px;font:500 23px "PingFang SC","Microsoft YaHei",sans-serif;color:#f8f9ff;caret-color:#86f0da;';
    query.onfocus=()=>{ui.typing=true;refresh();};
    query.onblur=()=>{ui.typing=false;refresh();};
    query.oninput=()=>{ui.query=query.value;ui.pick=null;refresh();};
    shortcut=button(side,'lookup',shortcutRect,'',()=>search(ui.query.trim()?'':view.lookup));
    if(view.sources)Object.entries(sourceNames).forEach(([key,label],i)=>{
      sources.push(button(side,'source-'+key,filterRect(i),label,()=>{
        ui.source=key;ui.pick=null;refresh();
      }));
    });
    for(const a of view.items)rows.push(button(side,'row-'+a.id,logRow(a.index),a.displayName,()=>pick(a.id)));
    for(const [i,{reply,choice}] of view.tallies.entries()){
      tallies.push(button(side,'tally-'+i,tallyRect(i),'查找原文中的「'+reply+'」',()=>{
        search(ui.query===reply&&!(choice&&choose)?'':reply);
        if(choice)choose?.(choice);
      }));
    }
  }else if(!side.hidden&&['archive','system'].includes(view.side)){
    archive=button(side,'archive',[23,156,386,354],'',()=>pick('archive'));
  }
  if(!plane.hidden&&(view.jumping||view.inspect)){
    for(const a of view.items){
      const label=seatNumber(a.index)+' '+a.displayName+(a.away?' · 空位':'')+(a.choice&&choose?' · 定位剧情选项':'');
      const b=button(plane,'slot-'+a.id,seat(a.index),(view.jumping?'试动作 · ':'查看 ')+label,e=>{
        if(view.jumping)jump(a.id);
        else pick(e.detail?personAt(e,a):a.id);
      });
      if(!view.jumping)b.onpointermove=e=>{
        const id=personAt(e,a);
        b.title=id===a.id?b.ariaLabel:'查看 '+view.items.find(person=>person.id===id).displayName;
      };
      b.style.borderRadius='20px';slots.push([b,a.id]);
    }
    if(view.inspect){
      view.devices.forEach((d,i)=>{
        if(view.feature==='notes'&&i<2)return;
        const label=d.name+' · '+d.value+(d.choice&&choose?' · 定位剧情选项':' · 查看状态');
        slots.push([button(plane,'device-'+d.id,deviceRect(i),label,()=>{
          pick(d.id);if(d.choice)choose?.(d.choice);
        }),d.id]);
      });
      close=button(plane,'dismiss',inspectRect,'收起详情',()=>{ui.pick=null;refresh();});
    }
  }
  function sync(state,changed){
    stage=state;
    if(!changed)return;
    const details=readout(view,state,ui);
    let message='';
    if(query){
      const log=records(view,ui,stage.late);
      const clear=!!log.query;
      shortcut.hidden=!clear&&!view.lookup;
      shortcut.ariaLabel=shortcut.title=clear?'清除查找':'查找「'+view.lookup+'」';
      for(const [i,b] of rows.entries()){
        const a=log.rows[i];
        const result=log.filtered?(log.matches.includes(a)?' · 匹配':' · 未匹配'):'';
        b.ariaLabel=b.title=a.displayName+' · '+(a.source?sourceNames[a.source]+' · ':'')+(a.reply||'等候回复')+result+(a.choice&&choose?' · 定位剧情选项':'');
        b.ariaPressed=String(ui.pick===a.id);
      }
      for(const [i,b] of sources.entries()){
        const f=log.filters[i];
        b.ariaLabel=b.title=f.label+' '+f.count+' 条';b.ariaPressed=String(ui.source===f.key);
      }
      for(const [i,b] of tallies.entries()){
        const entry=log.tallies[i];
        b.ariaPressed=String(log.query===entry.reply);
        b.ariaLabel=b.title='查找「'+entry.reply+'」 · '+entry.count+' 条'+(entry.choice&&choose?' · 定位剧情选项':'');
      }
      if(log.filtered)message=(view.sources?sourceNames[ui.source]+' · ':'')+(clear?'「'+log.query+'」':'原文')+'匹配 '+log.matches.length+' 条';
    }
    if(archive){
      const expanded=ui.pick==='archive';
      archive.ariaExpanded=String(expanded);
      archive.ariaLabel=archive.title=(expanded?'收起':'查看')+'第 '+view.cfg.archive.number+' 条录音范围';
      if(expanded)message='录音范围 · '+view.cfg.question+' 至「'+view.cfg.lookup+'」';
    }
    if(close)close.hidden=!details;
    for(const [b,id] of slots)if(!view.jumping)b.ariaPressed=String(id===ui.pick);
    if(details)message=[details.name,details.detail,details.source,details.reply&&'原文「'+details.reply+'」'].filter(Boolean).join(' · ');
    report(message);
  }
  return {sync,remove(){
    for(const el of controls)el.remove();
    ui.typing=false;
    plane.onkeydown=side.onkeydown=null;
  }};
}

export function deskHint(v,mode,canChoose){
  const left=mode!=='main',main=mode!=='left';
  if(v.onlySide)return '原版客户端 · 只读';
  if(v.jumping&&main)return '点小人试动作';
  if(v.ready||v.sending)return v.title;
  if(canChoose&&left&&v.tallies.some(t=>t.choice))return '点左屏下方的晚饭建议，再确认选项';
  if(canChoose&&v.cue.personChoices){
    const numbers=v.items.filter(a=>a.choice).map(a=>seatNumber(a.index));
    if(numbers.length)return '点金框里的 '+numbers.join(' 或 ')+'，再确认选项';
  }
  if(canChoose&&main&&v.cue.deviceChoices?.keyboard)return '点键盘、桌麦或镜头，再确认选项';
  if(v.cue.deviceChoices&&main)return canChoose?'点桌麦或镜头定位选项，再确认':'点设备核对输入状态';
  if(v.raw&&left)return v.sources?'切换来源，点一行核对原文':v.lookup?'点「'+v.lookup+'」查原文，点人对照':'点一行查看对应窗口';
  if(left&&['archive','system'].includes(v.side))return '点收藏查看录音范围';
  if(v.inspect&&main)return '点窗口或设备查看状态';
  return v.side==='off'?'左屏已关闭':'仅查看';
}
