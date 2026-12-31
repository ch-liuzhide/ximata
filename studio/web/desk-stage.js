import {actorSeat,deskView,initialInspection} from './desk-view.js';
import {createControls,deskHint} from './desk-input.js';
import {draw,preload,durations} from './omni-chibi.js';
// 2D editorial stage. Project the same two Canvas textures as the real scene.
// Corners are pixel positions of the display planes in the 1920 × 1080 plates.
// The left edges are interrupted by foreground leaves and books.
(() => {
  const close={
    main:[[520.18,171.58],[1758.54,133.62],[1728.11,936.64],[533.62,814.63]],
    side:[[115.08,187.93],[471.06,185.49],[486.19,836.10],[140.77,827.00]],
    mask:'0 0,100% 0,100% 100%,4.78% 100%,4.8% 95.58%,6% 95.24%,5.77% 94.44%,0% 94.36%,0 54.8%,2.45% 55.72%,4.64% 57.44%,3.37% 54.93%,0 51.66%,0 44.94%,1.54% 44.46%,0 44.16%',
    lid:[1034,77,90,50]
  };
  const wide={
    main:[[683.27,264.85],[1239.89,265.10],[1230.28,570.18],[693.01,577.80]],
    side:[[457.47,270.44],[651.61,270.61],[662.75,591.54],[476.38,604.76]],
    mask:'0 0,100% 0,100% 100%,10.67% 100%,13.06% 96.58%,13.91% 92.88%,12.14% 89.39%,8.79% 86.48%,3.86% 84.15%,0 82.78%,0 68.73%,0.64% 69.37%,0 64.81%,0 53.66%,4.31% 57.36%,1.7% 52.79%,0 51.25%,0 44.99%,1.49% 44.41%,0 43.8%',
    lid:[949,227,41,24]
  };
  function warp([[x,y],[a,b],[d,e],[f,g]],w,h) {
    const A=a-d,B=f-d,C=x-a+d-f,D=b-e,E=g-e,F=y-b+e-g,det=A*E-B*D;
    const p=(C*E-B*F)/det,q=(A*F-C*D)/det;
    return 'matrix3d('+[(a-x+p*a)/w,(b-y+p*b)/w,0,p/w,(f-x+q*f)/h,(g-y+q*g)/h,0,q/h,0,0,1,0,x,y,0,1].join(',')+')';
  }
  function stage(host) {
    const area=document.createElement('div');
    area.style.cssText='position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;background:#091123;overflow:hidden';
    host.appendChild(area);
    const style=document.createElement('style');
    style.textContent=`
      [data-lcd] :is(button,input)[hidden]{display:none!important}
      [data-lcd] button[data-desk]{outline:none;box-shadow:none}
      [data-lcd] button[data-desk]:hover{background:#d8ecff12!important;box-shadow:inset 0 0 0 2px #bde1ff9c}
      [data-lcd] button[data-desk]:active{background:#ffe2a631!important}
      [data-lcd] button[data-desk]:focus-visible{outline:4px solid #ffe19e;outline-offset:-4px}
      [data-lcd] input[data-desk]:focus{outline:none}
      [data-lcd] input[data-desk]:not(:focus){opacity:0}
      [data-lcd] input[data-desk]::placeholder{color:#b2bfd9}
    `;
    area.appendChild(style);
    const element=(tag,css='')=>{
      const el=document.createElement(tag);el.style.cssText='position:absolute;left:0;top:0;transform-origin:0 0;'+css;
      area.appendChild(el);return el;
    };
    const plate=element('img','width:100%;height:100%;pointer-events:none');
    plate.alt='';
    function lcd(id,w,h){
      const plane=element('div','width:'+w+'px;height:'+h+'px;cursor:default');
      plane.dataset.lcd=id;
      plane.onclick=e=>e.stopPropagation();
      plane.title='';
      const canvas=document.createElement('canvas');
      canvas.width=w*1.5;canvas.height=h*1.5;
      canvas.style.cssText='width:100%;height:100%;display:block;pointer-events:none';
      canvas.setAttribute('aria-hidden','true');plane.appendChild(canvas);
      return [plane,canvas];
    }
    const [left,side]=lcd('left',432,768),[right,main]=lcd('main',1280,720);
    const lid=element('div','background:linear-gradient(115deg,#43445c,#24263c);border:2px solid #16192e;border-radius:8px;box-shadow:inset 5px 1px #555773,0 3px 8px #050921b0');
    const slash=element('div','width:5px;height:34px;border-radius:4px;background:#ffac98');
    const resize=()=>{
      const w=host.clientWidth,h=host.clientHeight;
      // In the reader, crop the blank letterbox above and below a flat pair.
      const factor=Math.min(w/(right.hidden?607.5:1920),h/(host.dataset.lens==='pair'?862:1080));
      area.style.transform='translate('+((w-1920*factor)/2)+'px,'+((h-1080*factor)/2)+'px) scale('+factor+')';
    };
    new ResizeObserver(resize).observe(host);
    const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
    let version=0,request=0,controls,current,ui,start,tap;
    function stop(){
      version++;cancelAnimationFrame(request);
      controls?.remove();controls=null;plate.onerror=null;
    }
    function hide(){
      stop();current=ui=start=tap=null;host.hidden=true;
    }
    function snapshot(id){
      // Carry the same moment through a magnifier, never across story cuts.
      if(id===current)return {ui:{...ui,typing:false},start,tap:tap&&{...tap}};
    }
    function display(node,manifest,mode,image,options){
      stop();
      const token=version, v=deskView(node,manifest);
      const resume=stages.get(options.from)?.snapshot(node.id);
      if(resume){
        current=node.id;({ui,start,tap}=resume);
      }else if(node.id!==current){
        current=node.id;ui=initialInspection(v);start=null;tap=null;
      }
      const zoom=mode==='main'||mode==='left',room=mode==='wide'||mode==='screens';
      const dayClose=mode==='screens'&&v.day;
      const shot=(mode==='wide'||dayClose)?wide:close;
      // Both daylight views use the day plate. Crop in the projected plane.
      for(const el of [plate,left,right,lid,slash]) {
        el.style.translate=dayClose?'-754px -317px':'';
        el.style.scale=dayClose?'2.02':'';
      }
      right.hidden=mode==='left';left.hidden=mode==='main';
      host.dataset.lens=mode;
      resize();plate.hidden=!room;
      if(room){
        plate.onerror=()=>{if(token===version)display(node,manifest,'pair',null,options);};
        if(plate.getAttribute('src')!==image)plate.src=image;
      }
      const closed=!['both','camera'].includes(v.input);
      lid.hidden=slash.hidden=!room||!closed;
      if(room&&closed){
        const [x,y,w,h]=shot.lid;
        Object.assign(lid.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
        slash.style.transform='translate('+(x+w*.34)+'px,'+(y+h*.21)+'px) rotate(40deg) scale('+h/50+')';
      }
      const mainQuad=room?shot.main:zoom?rect(0,0,1920,1080):rect(500,142,1415,796);
      const sideQuad=room?shot.side:zoom?rect(656.25,0,607.5,1080):rect(5,114,479,852);
      left.style.clipPath=room?'polygon('+shot.mask+')':'';
      right.style.transform=warp(mainQuad,1280,720);
      left.style.transform=warp(sideQuad,432,768);
      const api=globalThis.OmniDesk,mc=main.getContext('2d'),sc=side.getContext('2d');
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const motion=api.running(node,v)&&!reduced;
      const visible=()=>host.isConnected&&host.getClientRects().length>0;
      let last=-Infinity,wasLate=null,lastSeat;
      function tick(now,force=false){
        if(version!==token||!force&&!visible())return;
        const t=Math.max(0,(now-start)/1000);
        const moving=motion&&(right.hidden?wasLate||ui.pick&&v.cue.seat&&t<2:!api.manual(node)||t<1.35);
        if(force||now-last>=1000/25||!moving){
          if(tap)tap.progress=Math.min(1,(now-tap.start)/(1000*durations.jump));
          const state=api.paint(right.hidden?null:mc,!left.hidden&&(force||wasLate)?sc:null,node,manifest,motion?t:null,tap,ui,v);
          const at=actorSeat(state.actors.get(ui.pick));
          controls.sync(state,force||wasLate!==state.late||at!==lastSeat);
          lastSeat=at;
          wasLate=state.late;
          if(tap?.progress>=1)tap=null;
          last=now;
        }
        if(moving||wasLate||tap)request=requestAnimationFrame(tick);
      }
      function refresh(){
        if(token!==version)return;
        cancelAnimationFrame(request);
        tick(performance.now(),true);
      }
      function open(){
        if(token!==version)return;
        start??=performance.now();
        const hint=deskHint(v,mode,!!options.choose);
        controls=createControls(right,left,v,ui,{
          refresh,choose:options.choose,report:message=>options.report?.(message||hint),
          jump:id=>{
            if(reduced){
              options.report?.(v.items.find(a=>a.id===id).displayName+' · 已减少动态效果');
              return;
            }
            tap={id,start:performance.now(),progress:0};refresh();
          }
        });
        refresh();
      }
      const slots=v.items.map(a=>a.displayName+(a.away?'空位':''));
      host.setAttribute('role','group');
      host.setAttribute('aria-label',(right.hidden?'左竖屏':slots.join('、'))+' · '+(v.subtitle||v.title));
      if(api.ready()||v.onlySide||right.hidden)open();
      else preload().then(open).catch(e=>{console.error(e);open();});
    }
    return {display,hide,main,side,snapshot};
  }
  // A small static portrait suffices on the phone's status strip.
  globalThis.OmniDesk.portrait=(slot,id)=>{
    if(typeof Image==='undefined'||!slot.prepend)return;
    const icon=document.createElement('canvas');
    icon.width=icon.height=110;icon.setAttribute('aria-hidden','true');
    icon.style.cssText='width:34px;height:34px;align-self:center';
    slot.style.flexDirection='column';slot.style.gap='1px';
    slot.prepend(icon);
    preload().then(()=>{if(icon.isConnected)draw(icon.getContext('2d'),id,55,147,143,'base');});
  };
  const stages=new WeakMap();
  // Device inspection can point to a manuscript choice. Only the original
  // button can confirm it, apply effects, or advance the current node.
  globalThis.OmniDesk.focusChoice=(list,node,next)=>{
    const index=node.choices.findIndex(c=>c.next===next);
    const button=list.children[index];
    if(!button||button.disabled)return;
    button.focus({preventScroll:true});
    button.scrollIntoView({block:'nearest'});
  };
  globalThis.OmniDesk.hide=host=>stages.get(host)?.hide();
  globalThis.OmniDesk.show=function(host,node,manifest,mode,images,options={}){
    if(!node?.desk||!manifest.desktop||typeof ResizeObserver==='undefined'){
      stages.get(host)?.hide();host.hidden=true;return;
    }
    const cue=manifest.desktop.views[node.desk];
    if(cue.onlySide)mode='left';
    else if(!mode)mode=cue.day?'wide':'screens';
    const image=images?.[cue.day?'bg_desk_day':mode==='wide'?'bg_desk_midnight':'bg_1704_screen_night'];
    if(!image&&(mode==='wide'||mode==='screens'))mode='pair';
    host.hidden=false;
    if(!stages.has(host))stages.set(host,stage(host));
    const model=stages.get(host);
    model.display(node,manifest,mode,image,options);
    return model;
  };
})();
