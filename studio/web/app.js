const $ = id => document.getElementById(id);
const escapeHTML = s => String(s ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;")
  .replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const esc = escapeHTML;
const pad = n => String(n).padStart(2,"0");
const state = {tab:"line", nav:"chapters", id:"", flags:new Set(), history:[], dirty:false, saving:false};
let book, nodes, scenes, sceneNodes, chapters, numbering, decisions, cast, aliases, aliasPattern;
let toastTimer;

function toast(message, error=false) {
  const t = $("toast");
  t.textContent = message;
  t.classList.toggle("error", error);
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, error ? 9000 : 3400);
}
async function request(path, payload) {
  const res = await fetch(path, payload === undefined ? {cache:"no-store"} : {
    method:"POST", headers:{"Content-Type":"application/json","X-Studio-Edit":"1"}, body:JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "请求失败");
  return data;
}
const target = () => "web";
const speaker = id => book.names[id]?.displayName.web || id;
function configureNames() {
  aliases = new Map();
  aliasPattern = null;
  $("play").href="/preview";
  $("shorts").href="/shorts";
  $("download").href="/preview?download=1";
}
function display(s) {
  return (s || "").split(/\{\{([a-z0-9_-]+)\}\}/g).map((part,i) => i%2 ? speaker(part)
    : aliasPattern ? part.replace(aliasPattern, w=>aliases.get(w.toLowerCase())) : part).join("");
}
function modal(title,content) {
  $("modal-title").textContent=title;
  $("modal-body").textContent=content;
  $("dialog").showModal();
  $("dialog").scrollTop=0;
}
async function showDesign(kind,id="") {
  try {
    const d = await request("/api/design?kind="+kind+"&id="+encodeURIComponent(id));
    modal(d.heading || d.title || "世界观",
      (d.profileFull || d.content || "").replace(/\[([^\]]+)]\([^)]+\)/g,"$1").replace(/\*\*|`/g,""));
  } catch (e) { toast(e.message,true); }
}
function active() { return nodes.get(state.id); }
function options(n) { return n.choices || n.promptChallenge?.tags || []; }
function linearTarget(n) {
  const match=n.nextIf?.find(({flags,atLeast=flags.length})=>
    flags.filter(flag=>state.flags.has(flag)).length>=atLeast);
  return match?.next ?? n.next;
}
function shot() { return scenes.get(book.sceneByNode[state.id]); }
function chapter() { return chapters.get(state.id); }
function promptFor(s) {
  const a = book.art, p = a.plates[s.bg];
  return [a.style,s.camera ?? p.camera,s.light ?? p.light,s.dressing,a.space,a.avoid].join("\n");
}
function dirty(value) {
  state.dirty=value;
  $("saved").classList.toggle("dirty",value);
  $("saved").textContent=state.saving?"保存中":value?"未保存":"本地稿";
  $("save").disabled=$("cancel").disabled=state.saving||!value;
}
function leave() {
  if(state.saving) return false;
  if(state.dirty && !confirm("当前还有未保存的修改。放弃修改并继续吗？")) return false;
  dirty(false);
  return true;
}
function linkItem(id, label, number="", extra="", selected=false) {
  return '<button class="item'+(selected?' active':'')+'" data-jump="'+esc(id)+'"'+(selected?' aria-current="true"':'')+'>'+
    (number?'<b>'+esc(number)+'</b>':'')+'<span>'+esc(display(label))+
    (extra?'<small>'+esc(display(extra))+'</small>':'')+'</span></button>';
}
const section = (text,count="")=>'<div class="nav-title">'+esc(text)+'<span>'+esc(count)+'</span></div>';
function renderNav() {
  const q=$("search").value.trim().toLowerCase();
  for (const b of document.querySelectorAll("[data-nav]")) b.classList.toggle("active", b.dataset.nav===state.nav && !q);
  let html="";
  if(q) {
    const found=[...nodes.values()].filter(n=>[n.id,n.countdown,n.location,speaker(n.speaker),n.text,
      scenes.get(book.sceneByNode[n.id]).title,...options(n).map(c=>c.label)]
      .some(k=>display(k).toLowerCase().includes(q)||k?.toLowerCase().includes(q)));
    html=section("检索结果",found.length+" 拍")+found.map(n=>
      linkItem(n.id,speaker(n.speaker)+" · "+display(n.text).slice(0,39),"",n.id,n.id===state.id)).join("");
    if(!found.length) html+='<p class="help">换个关键词，或输入节点编号。</p>';
  } else if(state.nav==="chapters") {
    let previous;
    for (const [i,c] of book.manifest.chapters.entries()) {
      const day=c.countdown.split(" ")[0];
      if(day!==previous) html+=section(day,day===book.manifest.chapters[0].countdown.split(" ")[0]?book.chapters.length+" 章 · "+nodes.size+" 拍":"");
      previous=day;
      const route=c.id.startsWith("06-");
      const name=route ? speaker(c.id.slice(3)) : "";
      html+=linkItem(c.entryNode,route?name:c.title,route?"·":c.id.slice(0,2),route?c.title:"",chapter().chapterId===c.id);
    }
  } else if(state.nav==="scenes") {
    html=section("分场背景",scenes.size+" 场");
    for(const s of scenes.values()) html+=linkItem(s.starts[0],s.title,s.id,book.art.plates[s.bg].name,s.id===shot().id);
  } else {
    let previous;
    for(const n of decisions) {
      const c=chapters.get(n.id);
      if(c!==previous) { html+=section(display(c.title)); previous=c; }
      html+=linkItem(n.id,display(n.text).slice(0,38),options(n).length+"项",n.id,n.id===state.id);
    }
  }
  $("nav-list").innerHTML=html;
}
function renderOmni(omni, activeSpeaker) {
  const strip=document.getElementById("omni");
  strip.innerHTML="";
  strip.hidden=!omni;
  if(!omni) return;
  const label=document.createElement("strong");
  label.textContent="OmniAI · "+omni.device+(omni.idle?" 待机":"");
  strip.appendChild(label);
  for(const id of book.manifest.desktop?.slots.map(s=>s.id) ?? Object.keys(book.manifest.initialStats.affection)) {
    const name=speaker(id);
    const away=omni.away?.includes(id);
    const talking=!away && !omni.idle && id===activeSpeaker;
    const slot=document.createElement("span");
    slot.className="omni-slot"+(away?" is-away":omni.idle?" is-idle":talking?" is-speaking":"");
    slot.style.cssText="--tone:"+cast[id].color;
    slot.textContent=away?"空位":name;
    if(!away&&omni.device==="手机")globalThis.OmniDesk?.portrait(slot,id);
    slot.ariaLabel=slot.title=name+(away?" · 空位":talking?" · 说话中":omni.idle?" · 待机":"");
    strip.appendChild(slot);
  }
}

function stagePlace() {
  return active().location || nodes.get(shot().starts[0])?.location || "";
}
function isCutaway() { return /^过场\s*·|（过场）$/.test(stagePlace()); }
// 独立分场有自己的底画。插在别处的过场不借用主场景的图。
function isInset() { return isCutaway() && stagePlace()!==nodes.get(shot().starts[0])?.location; }
function renderStage(from) {
  const n=active(), s=shot(), p=book.art.plates[s.bg];
  const cutaway=isCutaway(), inset=isInset();
  const when=n.countdown || nodes.get(s.starts[0])?.countdown || book.manifest.chapters.find(c=>c.id===chapter().chapterId)?.countdown;
  $("time").textContent=[when,display(stagePlace())].filter(Boolean).join(" · ");
  $("speaker").textContent=speaker(n.speaker);
  $("speaker").style.setProperty("--cue",cast[n.speaker]?.color || "#ffc59a");
  $("line").textContent=display(n.text);
  const desktop=!cutaway && !!n.desk;
  $("stage").title=desktop?"点击正文前进一拍":"点击画面前进一拍";
  $("expand-desk").hidden=!desktop;
  $("stage").classList.toggle("with-desk",desktop);
  renderOmni(cutaway || desktop ? null : n.omni, n.speaker);
  $("desk-stage").hidden=!desktop;
  if(desktop){
    const v=book.manifest.desktop.views[n.desk];
    $("reference").hidden=$("no-image").hidden=true;
    $("reference").onload=$("reference").onerror=null;
    $("image-note").textContent=v.onlySide?"左屏特写":"1704 · 双屏";
    OmniDesk.show($("desk-stage"),n,deskManifest(),null,book.images,{
      from,
      report:message=>{$("image-note").textContent=message;},
      choose:next=>OmniDesk.focusChoice($("choices"),n,next)
    });
    return;
  }
  OmniDesk.hide($("desk-stage"));
  const image=$("reference");
  const source=inset || s.camera || s.light ? "" :
    book.images[s.bg] || (p.reference && s.bg==="bg_desk_midnight" ? "/scene-reference/1704.jpg" : "");
  const showImage=good=>{
    image.hidden=!good;
    $("no-image").hidden=good || inset;
    $("image-note").textContent=cutaway?"仅玩家可见":good?(book.images[s.bg]?"正式背景":"构图参考"):"待绘制";
  };
  $("shot-title").textContent=inset?"":display(s.title);
  $("shot-summary").textContent=inset?"":display(s.description);
  showImage(false);
  image.onload=()=>showImage(true);
  image.onerror=()=>showImage(false);
  if(source) {
    if(image.getAttribute("src")!==source) image.src=source;
    else showImage(image.complete && image.naturalWidth>0);
    image.alt=p.name;
  } else { image.removeAttribute("src"); image.onload=null; }
}
function choose(c) {
  return !c.disabled && (c.condition?.requiredFlags||[]).every(flag=>state.flags.has(flag));
}
function renderControls() {
  const n=active();
  $("back").disabled=!state.history.length;
  $("position").textContent="第 "+numbering.get(n.id)+" / "+chapter().nodes.length+" 拍";
  $("next").hidden=!n.next;
  $("seek").hidden=!n.next;
  const area=$("choices");
  area.replaceChildren();
  for (const [i,c] of options(n).entries()) {
    const button=document.createElement("button");
    button.className="option"; button.disabled=!choose(c);
    const reason=button.disabled?'<small>'+esc(c.tag || "需先走过相应的剧情")+'</small>':"";
    button.innerHTML='<b>'+pad(i+1)+'</b><span>'+esc(display(c.label))+reason+'</span>';
    button.onclick=()=>stepChoice(i);
    area.append(button);
  }
  if(n.endingId) {
    const ending=book.manifest.endings[n.endingId];
    area.innerHTML='<div class="ending"><b>终章 · '+esc(display(ending.title))+'</b><p>'+esc(display(ending.tagline))+'</p></div>';
    const again=document.createElement("button"); again.textContent="从头试读"; again.className="btn";
    again.onclick=()=>jump(book.manifest.chapters[0].entryNode);
    area.append(again);
  }
}
function renderScript() {
  const group=sceneNodes.get(shot().id);
  $("script-label").textContent=shot().id+" · "+group.length+" 拍，含分支";
  $("script").innerHTML=group.map(n=>'<button data-jump="'+esc(n.id)+'" class="script-row'+
    (n.id===state.id?' active':'')+'"><em>'+String(numbering.get(n.id)).padStart(3,"0")+
    '</em><b>'+esc(speaker(n.speaker))+'</b><span>'+esc(display(n.text))+
    (options(n).length?'<small>分支 · '+options(n).length+' 项</small>':"")+'</span></button>').join("");
}

function field(id,title,value,rows=3,max=800) {
  return '<label class="label" for="'+id+'">'+esc(title)+'<span class="meta" id="count-'+id+'">'+value.length+' 字符</span></label>'+
    '<textarea data-edit id="'+id+'" rows="'+rows+'" maxlength="'+max+'">'+esc(value)+'</textarea>';
}
function heading(label,code) {
  return '<div class="subhead"><h2>'+esc(label)+'</h2><span class="code">'+esc(code)+'</span></div>';
}
function renderEditor() {
  const n=active(), s=shot(), p=book.art.plates[s.bg], box=$("panel");
  for(const tab of document.querySelectorAll("[data-tab]")) tab.classList.toggle("active",tab.dataset.tab===state.tab);
  $("submit").hidden=state.tab==="cast" || (state.tab==="scene" && isInset());
  box.scrollTop=0;
  let html="";
  if(state.tab==="line") {
    html=heading(speaker(n.speaker),n.id)+'<p class="meta">'+esc(display(cast[n.speaker]?.title))+'</p>'+
      field("editor-text","正文",n.text,4,300);
    if(n.text.includes("{{")) html+='<p class="help">双花括号是角色引用，保存时保留原样。</p>';
    for(const [i,c] of (n.choices||[]).entries()) {
      html+=field("label-"+i,"选项 "+(i+1),c.label,2,100);
      const gates=c.condition?.requiredFlags || [];
      html+='<p class="meta">'+(gates.length?"需要 "+esc(gates.join(" · "))+"<br>":"")+
        '转到 <button class="red-link" data-jump="'+esc(c.next)+'">'+esc(c.next)+' ↗</button></p>';
    }
    if(n.think) html+='<details class="group"><summary>本拍的可选心声</summary><p>'+esc(display(n.think.deep))+'</p></details>';
    if(!isInset()) html+='<section class="group">'+heading("背景描述",s.id)+'<p class="note">'+esc(s.description)+'</p>'+
      '<button class="red-link" id="to-scene">查看与编辑绘图提示词 →</button></section>';
    if(n.stageCast?.length) html+='<section class="group"><h2>当前出场</h2><p>'+esc([...new Set([...n.stageCast,n.speaker])].filter(c=>!["narrator","player"].includes(c)).map(speaker).join("  /  "))+'</p></section>';
    html+='<details class="group"><summary>本轮经历 · '+state.flags.size+'</summary><p>'+
      esc([...state.flags].join(" · ")||"尚未留下标记，跳读不会补写经历。")+'</p></details>';
    html+='<details class="group"><summary>编剧助手</summary>';
    if(book.model) {
      html+='<p class="help">点击生成将把本拍原句、角色名与身份、背景描述和要求发送给 '+esc(book.model)+'。建议经你采纳、保存后才会写入。</p>'+
        '<textarea id="instruction" placeholder="写下想改的地方" maxlength="500" rows="2"></textarea>'+
        '<button id="suggest" class="btn stretch">生成改词建议</button><div id="result"></div>';
    } else html+='<p class="help">可在 Studio 的本地环境配置中设置编剧模型。</p>';
    html+='</details>';
  } else if(state.tab==="scene" && isInset()) {
    html=heading(display(stagePlace()),"过场")+'<p class="help">本拍以文字呈现，不使用主场景的背景稿。</p>'+
      '<button class="red-link" data-jump="'+esc(s.starts[0])+'">查看所属分场 ↗</button>';
  } else if(state.tab==="scene") {
    const count=sceneNodes.get(s.id).length;
    html=heading(s.title,s.id)+'<p class="meta">'+esc(p.name)+' · '+esc(s.bg)+'<br>16:9 / 1920 × 1080 · 本场 '+count+' 拍共用</p>'+
      field("description","剧中背景描述",s.description)+field("dressing","本场陈设与光线",s.dressing,4)+
      '<div class="group">'+heading("空景提示词","16:9")+
      '<p class="help">自动合并画风、机位、灯光、陈设和避画项。</p>'+
      '<textarea aria-label="空景提示词" id="prompt" readonly rows="7">'+esc(promptFor(s))+'</textarea>'+
      '<button class="btn dark stretch" id="copy">复制空景提示词</button></div>'+
      field("overlay","另做图层与演出提示",s.overlay,4)+
      '<p class="help">叠片说明不进入空景提示词，方便分开制作。</p>'+
      '<button class="red-link" id="location">查看空间设定 ↗</button>';
  } else {
    const ids=[...new Set([n.speaker,...(n.stageCast || []),"player",...Object.keys(cast),"alec"])]
      .filter(id=>id!=="narrator" && book.names[id]);
    html=heading("角色档案",String(ids.length)+" 人")+'<p class="help">点名字可查阅设定。调阅档案不会改变剧情进度。</p>';
    for(const id of ids) {
      const person=cast[id];
      html+='<button class="person'+(n.speaker===id?' current':'')+'" data-person="'+esc(id)+'">'+
        '<span class="char-name"><i style="--dot:'+esc(person?.color||"#64748b")+'"></i>'+
        esc(speaker(id))+'<small>'+esc(display(person?.badge||"幕后人物"))+'</small></span>'+
        (person?'<p class="meta">'+esc(display(person.title))+'</p>':'')+'</button>';
    }
  }
  box.innerHTML=html;
  $("to-scene")?.addEventListener("click",()=>switchTab("scene"));
  $("location")?.addEventListener("click",()=>showDesign("locations",p.location));
  $("suggest")?.addEventListener("click",suggest);
  $("copy")?.addEventListener("click",async ()=>{
    const t=$("prompt");
    try { await navigator.clipboard.writeText(t.value); toast("空景提示词已复制"); }
    catch { t.focus();t.select();toast("已选中提示词，请按 ⌘ C 或 Ctrl C 复制"); }
  });
  dirty(false);
}
function switchTab(tab) {
  if(tab!==state.tab && leave()) { state.tab=tab; renderEditor(); }
}
function updateEditor(e) {
  const field=e.target;
  if(!field.matches("[data-edit]")) return;
  $("count-"+field.id).textContent=field.value.length+" 字符";
  if(state.tab==="line") {
    const n=active();
    $("line").textContent=display($("editor-text").value);
    (n.choices||[]).forEach((_,i)=>{
      const label=$("choices").children[i]?.querySelector("span");
      if(label) label.firstChild.textContent=display($("label-"+i).value);
    });
    dirty(n.text!==$("editor-text").value||(n.choices||[]).some((c,i)=>c.label!==$("label-"+i).value));
  } else if(state.tab==="scene") {
    $("prompt").value=promptFor({...shot(),dressing:$("dressing").value});
    $("shot-summary").textContent=$("description").value;
    dirty(["description","dressing","overlay"].some(k=>$(k).value!==shot()[k]));
  }
}
async function suggest() {
  const instruction=$("instruction").value.trim(), btn=$("suggest"), result=$("result");
  if(!instruction) return toast("先写下你的改稿要求",true);
  btn.disabled=true;
  result.textContent="正在生成…";
  try {
    const answer=await request("/api/suggest",{instruction,id:state.id});
    result.textContent=answer.suggestion;
    const accept=document.createElement("button"); accept.textContent="填入编辑框"; accept.className="btn stretch";
    accept.onclick=()=>{ $("editor-text").value=answer.suggestion; $("editor-text").dispatchEvent(new Event("input",{bubbles:true})); };
    result.append(accept);
  } catch(e) {result.textContent=e.message;} finally {btn.disabled=false;}
}
async function save() {
  if(state.saving||!state.dirty) return;
  const scene=state.tab==="scene", n=active(), s=shot(), ch=chapter().chapterId;
  const payload=scene ? {kind:"scene",id:s.id,revision:book.artRevision,
    description:$("description").value,dressing:$("dressing").value,overlay:$("overlay").value} :
    {kind:"line",chapter:ch,id:n.id,revision:book.revisions[ch],text:$("editor-text").value,
      labels:(n.choices||[]).map((_,i)=>$("label-"+i).value)};
  state.saving=true; dirty(true);
  document.querySelectorAll("[data-edit]").forEach(el=>el.readOnly=true);
  try {
    const out=await request("/api/draft/save",payload);
    Object.assign(scene?s:n,out.item);
    if(scene) book.artRevision=out.revision;
    else book.revisions[ch]=out.revision;
    state.saving=false;
    dirty(false);
    render(false);
    toast(scene?"已保存分场与提示词":"已写入本章原稿");
  } catch(e) {
    state.saving=false;
    document.querySelectorAll("[data-edit]").forEach(el=>el.readOnly=false);
    dirty(true); toast(e.message,true);
  }
}

function render(reset=true) {
  const ch=chapter();
  $("title").textContent=display(ch.title);
  $("crumb").innerHTML="<b>"+esc(shot().id)+"</b>　/　"+esc(display(isCutaway()?stagePlace():shot().title));
  $("play-here").href=$("play").href+"#"+encodeURIComponent(state.id);
  $("play-here").title="独立试读从这一拍开始，不补前文经历";
  history.replaceState(null,"","#"+encodeURIComponent(state.id));
  renderNav(); renderStage(); renderControls(); renderScript(); renderEditor();
  if(reset) $("center").scrollTop=0;
}
function travel(id,flags=[]) {
  if(!nodes.has(id)) throw new Error("找不到节点 "+id);
  state.history.push({id:state.id,flags:[...state.flags]});
  state.id=id;
  for(const flag of [...flags,...(active().effects?.flags||[])]) state.flags.add(flag);
}
function back() {
  if(!state.history.length||!leave()) return;
  const previous=state.history.pop();
  state.id=previous.id; state.flags=new Set(previous.flags); render();
}
function jump(id) {
  if(!nodes.has(id)||!leave()) return;
  travel(id);
  state.flags=new Set(active().effects?.flags || []);
  render();
}
function stepChoice(i) {
  const c=options(active())[i];
  if(!c||!choose(c)||!leave()) return;
  travel(c.next,c.effects?.flags); render();
}
function advance(fast=false) {
  if(!active().next||!leave()) return;
  let guard=nodes.size;
  do { travel(linearTarget(active())); }
  while(fast&&active().next&&--guard);
  render();
}
function wire() {
  $("nav-tabs").onclick=e=>{
    const selected=e.target.dataset.nav;
    if(!selected) return;
    state.nav=selected; $("search").value=""; renderNav();
    $("nav-list").scrollTop=0;
  };
  $("editor-tabs").onclick=e=>{ if(e.target.dataset.tab) switchTab(e.target.dataset.tab); };
  $("workspace").addEventListener("click",e=>{
    const b=e.target.closest("button"); if(!b) return;
    if(b.dataset.jump) jump(b.dataset.jump);
    else if(b.dataset.person) showDesign("characters",b.dataset.person);
    else if(b.dataset.book) showDesign(b.dataset.book);
  });
  $("panel").oninput=updateEditor;
  $("back").onclick=back;
  $("next").onclick=()=>advance();
  $("seek").onclick=()=>advance(true);
  $("stage").onclick=e=>{
    if(!e.target.closest("button,#desk-stage")&&!window.getSelection()?.toString())advance();
  };
  $("search").oninput=()=>{renderNav();$("nav-list").scrollTop=0;};
  $("locate").onclick=()=>document.querySelector(".script-row.active")?.scrollIntoView({block:"center"});
  $("save").onclick=save;
  $("cancel").onclick=()=>render(false);
  $("close").onclick=()=>$("dialog").close();
  $("keys").onclick=()=>modal("工作台操作",[
    "空格或 →　下一拍","←　返回上一步","1 / 2 / 3　选择可用回答","/　搜索台词、角色、场名或节点编号",
    "⌘ S 或 Ctrl S　保存当前编辑","Esc　关闭弹窗或退出搜索","",
    "正常推进会累积本轮经历。点击章节、分场或某句台词可独立跳读，跳读会从该拍重新开始记录。上一步可回到跳读前。台本列出了同场的所有分支。"
  ].join("\n"));
  $("export").onclick=async()=>{
    if(state.dirty) return toast("请先保存或还原，再导出剧本");
    $("export").disabled=true;
    try {
      const out=await request("/api/export?target="+target(),{});
      modal("剧本已导出",out.chaptersCount+" 章 · "+out.totalCompiledNodes+" 拍\n\n"+out.exportedFiles.join("\n")+
        (out.preview?"\n\n独立试读页\n"+out.preview:"")+(out.shorts?"\n短剧台本\n"+out.shorts:""));
    } catch(e) { toast(e.message,true); }
    finally { $("export").disabled=false; }
  };
  for(const id of ["download","play","play-here","shorts"]) $(id).onclick=e=>{
    if(state.dirty){ e.preventDefault();toast("请先保存或还原，以免看到修改前的版本"); }
  };
  window.addEventListener("beforeunload",e=>{ if(state.dirty){e.preventDefault();e.returnValue="";} });
  document.addEventListener("keydown",e=>{
    if($("dialog").open||$("desk-dialog").open||e.isComposing) return;
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="s") { e.preventDefault(); save();return; }
    if(e.key==="Escape"&&e.target===$("search")) { $("search").value="";$("search").blur();renderNav();return; }
    if(e.metaKey||e.ctrlKey||e.altKey||e.target.closest("input,select,textarea,[contenteditable]")) return;
    if(e.key==="/"){e.preventDefault();$("search").focus();return;}
    if(e.key===" "&&e.target.closest("button,summary")) return;
    if(e.key==="ArrowRight"||e.key===" "){e.preventDefault();advance();}
    else if(e.key==="ArrowLeft"){e.preventDefault();back();}
    else if(["1","2","3"].includes(e.key)) stepChoice(Number(e.key)-1);
  });
}
function showLibrary() {
  const a=book.art;
  $("room-image").src="/scene-reference/1704.jpg";
  $("world").onclick=()=>showDesign("worldview");
  $("close").onclick=()=>$("dialog").close();
  for (const id of ["player","deepseek","grok"]) {
    const person=cast[id], row=document.createElement("button");
    row.innerHTML='<b>'+esc(id==="player" ? person.camp : speaker(id))+'</b><span>'+esc(display(person.title))+'</span>';
    row.onclick=()=>showDesign("characters",id);
    $("library-intro").insertBefore(row,$("world"));
  }
  for (const person of Object.values(cast)) {
    if(person.id==="narrator") continue;
    const link=document.createElement("button");
    link.innerHTML='<b>'+esc(speaker(person.id))+'</b><small>'+esc(display(person.badge))+'</small>';
    link.style.setProperty("--marker",person.color);
    link.onclick=()=>showDesign("characters",person.id);
    $("library-people").append(link);
  }
  for(const p of Object.values(a.plates)) {
    const link=document.createElement("button");
    link.textContent=p.name;
    link.onclick=()=>modal(p.name,[a.style,p.camera,p.light,a.space,a.avoid].join("\n\n"));
    $("library-plates").append(link);
  }
  $("library").hidden=false;
  $("loading").hidden=true;
}

async function boot() {
  book=await request("/api/draft");
  cast=book.manifest.characters;
  $("project").textContent=book.manifest.title;
  document.title=book.manifest.title+" · Omni Studio";
  configureNames();
  if(!book.chapters.length) return showLibrary();
  nodes=new Map(); chapters=new Map(); numbering=new Map(); decisions=[];
  scenes=new Map(book.art.scenes.map(s=>[s.id,s]));
  sceneNodes=new Map(book.art.scenes.map(s=>[s.id,[]]));
  for (const ch of book.chapters) ch.nodes.forEach((n,i)=>{
    nodes.set(n.id,n);chapters.set(n.id,ch);numbering.set(n.id,i+1);
    sceneNodes.get(book.sceneByNode[n.id]).push(n);
    if(options(n).length) decisions.push(n);
  });
  const id=location.hash.slice(1);
  state.id=nodes.has(id)?id:book.manifest.chapters[0].entryNode;
  state.target=target();
  $("toolbar").hidden=false;
  $("shorts").hidden=!book.hasShorts;
  wire();render();wireDesktop();
  $("workspace").hidden=false;
  $("loading").hidden=true;
}
boot().catch(e=>{ $("loading").textContent="无法打开当前稿件。"+e.message; });

function deskManifest(){
  const characters=Object.fromEntries(Object.entries(cast).map(([id,c])=>[id,{...c,displayName:speaker(id)}]));
  return {desktop:book.manifest.desktop,characters};
}

function wireDesktop(){
  const cfg=book.manifest.desktop, dlg=$("desk-dialog"), select=$("desk-select");
  if(!cfg?.stills.length){$("open-desk").hidden=true;return;}
  let lens="screens";
  const paint=(from=null)=>{
    const n=nodes.get(select.value),v=cfg.views[n.desk];
    const angle=v.onlySide?"left":lens;
    for(const b of $("desktop-views").children){
      b.disabled=!!v.onlySide&&b.dataset.lens!=="left";
      b.setAttribute("aria-pressed",String(angle===b.dataset.lens));
    }
    $("desk-prev").disabled=select.selectedIndex===0;
    $("desk-next").disabled=select.selectedIndex===select.length-1;
    $("desk-cue").textContent=v.title;
    $("desk-line").textContent=speaker(n.speaker)+"　"+display(n.text);
    $("desk-jump").disabled=state.dirty||state.saving;
    OmniDesk.show($("desk-display"),n,deskManifest(),angle,book.images,{
      from,
      choose:n.id===state.id?next=>{
        dlg.close();
        OmniDesk.focusChoice($("choices"),n,next);
      }:null,
      report:message=>{$("desk-cue").textContent=message;}
    });
  };
  const open=id=>{
    const entry=nodes.get(id);
    const rows=cfg.stills.slice();
    if(entry?.desk&&!rows.some(row=>row.id===id))rows.unshift({id,label:"当前拍 · "+id});
    select.replaceChildren(...rows.map(row=>new Option(display(row.label),row.id)));
    if(entry?.desk)select.value=id;
    lens="screens";
    dlg.showModal();paint($("desk-stage"));
  };
  const move=delta=>{
    const at=select.selectedIndex+delta;
    if(at>=0&&at<select.length){select.selectedIndex=at;paint();}
  };
  $("open-desk").onclick=()=>open(state.id);
  $("expand-desk").onclick=()=>open(state.id);
  $("close-desk").onclick=()=>dlg.close();
  $("desk-prev").onclick=()=>move(-1);
  $("desk-next").onclick=()=>move(1);
  $("desktop-views").onclick=e=>{if(e.target.dataset.lens&&!e.target.disabled){lens=e.target.dataset.lens;paint();}};
  $("desk-jump").onclick=()=>{dlg.close();jump(select.value);};
  select.onchange=()=>paint();
  dlg.onkeydown=e=>{
    if(e.target===select||e.target.matches("input")||e.isComposing)return;
    if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1);}
  };
  const initial=new URLSearchParams(location.search).get("desktop");
  if(initial&&nodes.get(initial)?.desk)open(initial);
  dlg.addEventListener("close",()=>{
    if(select.value===state.id&&active().desk)renderStage($("desk-display"));
    OmniDesk.hide($("desk-display"));
    const url=new URL(location.href);
    if(url.searchParams.has("desktop")){
      url.searchParams.delete("desktop");history.replaceState(null,"",url);
    }
  });
}
