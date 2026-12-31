#!/usr/bin/env node
'use strict'
// gflow local extension. No launch, navigation, keyboard, mouse, login storage or desktop dependency.
const fs=require('node:fs'), path=require('node:path'), os=require('node:os'), crypto=require('node:crypto')
const {Client,inspectMedia,verifySpec}=require('./flow_native.cjs')
const hash=buf=>crypto.createHash('sha256').update(buf).digest('hex')
const loadJson=f=>JSON.parse(fs.readFileSync(f,'utf8'))
const save=(f,obj)=>fs.writeFileSync(f,JSON.stringify(obj,null,2)+'\n',{mode:0o600,flag:'wx'})
const uuid=/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i
const models={'omni-1.2-flash':'Omni 1.2 Flash','veo-lite':'Veo 3.1 - Lite'}
const safeMsg=e=>String(e.message||e).split('\n')[0].replace(/(?:https?|wss?):\/\/\S+/gi,'[url]').slice(0,210)
function check(ok,s){if(!ok)throw new Error(s)}
function socketUrl(file){
 const [port,route]=fs.readFileSync(file,'utf8').trim().split(/\s+/)
 check(/^\d{1,5}$/.test(port)&&+port>0&&+port<65536&&route?.startsWith('/devtools/browser/')&&uuid.test(route.slice('/devtools/browser/'.length)),'Invalid local DevToolsActivePort')
 return 'ws://127.0.0.1:'+port+route
}
function activePort(){
 const root=process.env.GFLOW_CDP_USER_DATA||(
    process.platform==='darwin'?path.join(os.homedir(),'Library/Application Support/Google/Chrome'):
    process.platform==='win32'?path.join(process.env.LOCALAPPDATA||'','Google/Chrome/User Data'):
    path.join(os.homedir(),'.config/google-chrome'))
 return path.join(root,'DevToolsActivePort')
}
function chromeInfo(){
 const file=activePort()
 const ok=fs.existsSync(file)
 if(ok)socketUrl(file)
 return {transport:'cdp',portFilePresent:ok,host:'127.0.0.1',launch:false}
}
async function connect(){
 const info=chromeInfo()
 check(info.portFilePresent,'In Chrome, allow remote debugging at chrome://inspect/#remote-debugging. This command does not launch Chrome.')
 const core=process.env.GFLOW_CDP_PLAYWRIGHT||path.resolve(__dirname,'../../../tools/room1704/node_modules/playwright-core')
 const {chromium}=require(core)
 let br
 try{
  br=await chromium.connectOverCDP(socketUrl(activePort()),{timeout:120000,noDefaults:true})
 }catch{
  throw Error('Cannot attach to Chrome. Check chrome://inspect/#remote-debugging and approve the connection request. No browser was launched.')
 }
 check(br.contexts().length>0,'Chrome has no default profile')
 return br
}
function inputInfo(f){
 const abs=path.resolve(f)
 const info=fs.statSync(abs)
 check(info.isFile()&&info.size>0&&info.size<41000000,'Input must be a local image smaller than 41 MB')
 const sig=Buffer.alloc(12),fd=fs.openSync(abs,'r')
 try{fs.readSync(fd,sig,0,12,0)}finally{fs.closeSync(fd)}
 check(sig[0]===0xff&&sig[1]===0xd8||sig.subarray(0,8).toString('hex')==='89504e470d0a1a0a'||sig.toString('ascii',0,4)==='RIFF'&&sig.toString('ascii',8,12)==='WEBP','PNG, JPG or WebP required')
 const m=inspectMedia(abs)
 check(['png','mjpeg','webp'].includes(m.codec_name),'PNG, JPG or WebP required')
 return {file:abs,sha256:hash(fs.readFileSync(abs)),format:m}
}
function makeSpec(q,reuse=false){
 check(typeof q.prompt==='string','Text prompt required')
 const prompt=q.prompt.trim()
 check(prompt&&q.first&&q.last&&q.out,'Both local frames, a prompt and an output path are required')
 check(q.maxCredits==null,'Direct submit cannot guarantee a live UI quote, so capped requests are blocked.')
 check(q.count===undefined||q.count===1,'One clip per request only')
 const first=inputInfo(q.first),last=inputInfo(q.last)
 const wide=q.ratio==='16:9'
 check(wide||q.ratio==='9:16','Use --aspect 16:9 or 9:16')
 check(first.format.width===last.format.width&&first.format.height===last.format.height&&first.format.width*(wide?9:16)===first.format.height*(wide?16:9),'Two matching frames with the selected aspect required')
 const dir=path.resolve(q.out+'.flow'),key=path.parse(q.out).name,model=q.model||'veo-lite',seconds=Number(q.seconds??8)
 check(Object.hasOwn(models,model)&&Number.isInteger(seconds)&&(model==='veo-lite'?seconds===8:seconds>=3&&seconds<=10),'Invalid dual-frame model or duration')
 check(path.extname(q.out).toLowerCase()==='.mp4'&&(reuse||!fs.existsSync(q.out)&&!fs.existsSync(dir)&&!fs.existsSync(q.out+'.partial.mp4')),'Choose a new .mp4 path. Never retry a pending job without reconciling it first.')
 const scale=Number(q.scale??720)
 check(scale===720||scale===1080,'Choose 720p original or enhanced 1080p')
 return {dir,key,project:q.project,scale,model,prompt,seconds,ratio:q.ratio,first_frame:first,last_frame:last,maxCredits:q.maxCredits??undefined,out:path.resolve(q.out)}
}
function stageSpec(q){
 const cfg=makeSpec(q)
 fs.mkdirSync(path.dirname(cfg.dir),{recursive:true})
 fs.mkdirSync(cfg.dir,{mode:0o700})
 const prefix=crypto.randomBytes(5).toString('hex')
 for(const [k,pos] of [['first_frame','start'],['last_frame','end']]){
   const frame=cfg[k]
   frame.source=frame.file
   frame.file=path.join(cfg.dir,prefix+'-'+pos+path.extname(frame.source))
   fs.copyFileSync(frame.source,frame.file,fs.constants.COPYFILE_EXCL)
   fs.chmodSync(frame.file,0o600)
   check(hash(fs.readFileSync(frame.file))===frame.sha256,'Image changed while staging')
 }
 save(path.join(cfg.dir,'slate.json'),cfg)
 return cfg
}

function projects(br){
 const ids=br.contexts()[0].pages().map(p=>{
    if(!URL.canParse(p.url()))return undefined
    const u=new URL(p.url()),v=u.pathname.split('/')
    if(u.origin==='https://flow.google.com'&&v[1]==='project'&&uuid.test(v[2]))return v[2]
 }).filter(Boolean)
 return [...new Set(ids)]
}
function receipt(dir,project,submitted=false){
 dir=path.resolve(dir)
 const rec=n=>path.join(dir,n+'.json')
 const cfg=loadJson(rec('slate'))
 check(path.resolve(cfg.dir||dir)===dir,'Source directory changed')
 cfg.dir=dir
 check(!cfg.out||path.resolve(cfg.out+'.flow')===dir,'Invalid output path in receipt')
 check(!cfg.project||cfg.project===project,'Receipt belongs to a different project')
 if(submitted||fs.existsSync(rec('submit'))){
   const proof=loadJson(rec('submit'))
   check(proof.project===project&&proof.prompt===cfg.prompt&&proof.key===cfg.key,'Unrelated submission receipt')
 }
 verifySpec(cfg)
 return cfg
}
function checkPlan(q){
 const list=q.items||[q]
 check([1,2,3].includes(q.inFlight??1)&&((q.inFlight??1)===1||q.cmd==='i2v'),'Only submit supports 1 to 3 in-flight jobs.')
 check(Array.isArray(list)&&list.length>0&&list.length<=150,'Expected 1 to 150 shots.')
 const seen=new Set()
 return list.map((r,i)=>{
   check(r&&typeof r==='object'&&typeof r.out==='string'&&r.out.trim(),'Missing out for shot '+(i+1))
   const file=path.resolve(r.out)
   const key=process.platform==='linux'?file:file.normalize('NFC').toLowerCase()
   check(!seen.has(key),'Duplicate output path')
   seen.add(key)
   const prior=q.continue===true&&fs.existsSync(file+'.flow')
   const spec=makeSpec(r,prior)
   if(!prior)return {spec,r,stage:'new'}
   const before=receipt(spec.dir,q.project)
   check(before.project===q.project&&before.out===spec.out,'Wrong project or output')
   for(const k of ['prompt','ratio','model','seconds','scale']){
     check(before[k]===spec[k],'Changed '+k+' for '+spec.key+'. Use a different output filename.')
   }
   for(const k of ['first_frame','last_frame']){
     check(before[k].sha256===spec[k].sha256,'Changed '+k+' for '+spec.key)
   }
   const saved=id=>fs.existsSync(path.join(spec.dir,id+'.json'))
   const stage=saved('done')?'done':saved('submit')?'submitted':'staged'
   check(stage==='done'||!fs.existsSync(spec.out),'Unverified video exists. Inspect before continuing.')
   if(stage==='done'){
      const done=loadJson(path.join(spec.dir,'done.json'))
      check(fs.existsSync(spec.out)&&hash(fs.readFileSync(spec.out))===done.sha256,'Completed movie is missing or has changed')
   }
   return {spec:before,r,stage}
 })
}
async function reconcile(client,cfg){
 if(!fs.existsSync(path.join(cfg.dir,'verified.json'))){
    const items=await client.request('list'),jobs=await client.request('jobs')
    await client.verifyExisting(cfg,items.items,jobs)
 }
}
async function resume(client,cfg,capped=false){
 await reconcile(client,cfg)
 return client.collect(cfg,cfg.scale||1080,{capped})
}
function checkProject(args){
 if(['resume','execute','upload','list','download','i2v'].includes(args.cmd))check(uuid.test(args.project),'Choose an existing Flow project UUID.')
 if(args.cmd==='download'){
   check(uuid.test(args.workflow)&&typeof args.out==='string'&&path.extname(args.out).toLowerCase()==='.mp4','Give the original workflow UUID and an unused --out file.mp4')
   check(![args.out,args.out+'.flow',args.out+'.partial.mp4'].some(f=>fs.existsSync(f)),'File already in use. Choose a different output.')
 }
 check(!(args.capped&&args.cmd==='execute'),'A spending limit is set. A live quote cannot be verified, so no submission was attempted.')
}
async function operate(br,args,log=()=>{}){
 checkProject(args)
 const ids=projects(br)
 const project=args.project||(['status','credits','models'].includes(args.cmd)?ids[0]:null)
 if(args.cmd==='projects')return {transport:'web-session',open:ids}
 check(project&&ids.includes(project),'Open your chosen Flow project in Chrome and supply its --project UUID. No tab was opened or selected.')
 const client=new Client(br,project)
 if(['credits','status'].includes(args.cmd)){
   const {balance}=await client.request('credits')
   return {transport:'web-session',signed_in:true,project,chrome:br.version(),balance,openedTabs:0}
 }
 if(args.cmd==='models'){
   const offered=await client.capabilities()
   const models=[]
   const times=Array.from({length:8},(_,n)=>n+3).filter(s=>offered.includes('macaron_cookie_i2v_fl_'+s+'s'))
   if(times.length)models.push({model:'omni-1.2-flash',seconds:times})
   if(offered.includes('veo_3_1_interpolation_lite'))models.push({model:'veo-lite',seconds:[8]})
   return {transport:'web-session',project,mode:'first-and-last-frame',models}
 }
 if(args.cmd==='list'){
   const jobs=await client.request('jobs')
   return {project,clips:jobs.map(({prompt,...v})=>v)}
 }
 if(args.cmd==='download')return client.downloadExisting(args.workflow,path.resolve(args.out),!!args.hd)
 if(args.cmd==='resume'||args.cmd==='execute'){
   const execute=args.cmd==='execute'
   const cfg=receipt(args.dir,project,!execute)
   if(!execute)return resume(client,cfg,args.capped)
   check(cfg.project===project,'Expected a local upload receipt')
   for(const name of ['Start','End']){
     check(fs.existsSync(path.join(cfg.dir,'upload-'+name+'.json')),'Upload both frames before executing')
   }
   const job=await client.submit(cfg)
   return {accepted:true,project,workflow:job.workflow,frameCount:job.frames.length,dir:cfg.dir}
 }
 check(['upload','i2v'].includes(args.cmd),'Unknown action')
 const plan=checkPlan(args)
 if(plan.some(x=>['staged','new'].includes(x.stage))){
   // Fail the entire batch before any upload if even the last model isn't available.
   const keys=await client.capabilities()
   for(const {spec,stage} of plan){
     if(!['staged','new'].includes(stage))continue
     const wire=spec.model==='veo-lite'?'veo_3_1_interpolation_lite':'macaron_cookie_i2v_fl_'+spec.seconds+'s'
     check(keys.includes(wire),'Model not available in this web session: '+wire)
   }
 }
 // Check any uncertain previous submissions before starting any new generation.
 // A bounded queue overlaps the service's own renders. It never issues concurrent
 // paid requests or keeps another browser connection.
 const finished=[],pending=[]
 const finish=async()=>{
   const {cfg,index}=pending.shift()
   const item=await resume(client,cfg)
   finished[index]=item
   log({key:cfg.key,file:item.file,done:true})
 }
 const indexed=plan.map((s,index)=>({...s,index}))
 if(args.cmd!=='upload'){
   for(const {spec,stage} of plan)if(stage==='submitted')await reconcile(client,spec)
   indexed.sort((a,b)=>Number(!['submitted','done'].includes(a.stage))-Number(!['submitted','done'].includes(b.stage)))
 }
 for(const {spec,r,stage,index} of indexed){
   if(args.cmd==='upload'&&['submitted','done'].includes(stage)){
     finished[index]={key:spec.key,dir:spec.dir,submitted:true,skipped:true,stage}
     continue
   }
   if(pending.length>=(args.inFlight??1))await finish()
   const cfg=stage==='new'?stageSpec({...r,project}):spec
   const proof=verifySpec(cfg)
   check(proof.a.sha256===spec.first_frame.sha256&&proof.b.sha256===spec.last_frame.sha256,'Frame changed after batch preflight.')
   log({key:cfg.key,dir:cfg.dir,stage,verified:[proof.a.sha256,proof.b.sha256]})
   if(args.cmd==='upload'){
     const {pair}=await client.prepare(cfg)
     finished[index]={key:cfg.key,dir:cfg.dir,submitted:false,inputs:pair.map(x=>({slot:x.chip_label,id:x.ref,sha256:x.sha256}))}
     continue
   }
   if(stage==='new'||stage==='staged'){
     const job=await client.submit(cfg)
     log({key:cfg.key,workflow:job.workflow,accepted:true,model:job.model,frameCount:job.frames.length})
   }
   pending.push({cfg,index})
 }
 while(pending.length)await finish()
 return {transport:'web-session',project,finished}
}
const dry=args=>{
 if(args.cmd==='check')return chromeInfo()
 if(args.cmd==='preview'){
    const plan=checkPlan(args)
    if(!args.items)return {submitted:false,config:plan[0].spec}
    return {submitted:false,items:plan.map(({spec,stage})=>({key:spec.key,stage,model:spec.model,seconds:spec.seconds,scale:spec.scale,out:spec.out,first:spec.first_frame.sha256,last:spec.last_frame.sha256}))}
 }
 return null
}
async function dispatch(input,progress){
 const result=dry(input)
 if(result)return result
 checkProject(input)
 if(['i2v','upload'].includes(input.cmd))checkPlan(input)
 if(['resume','execute'].includes(input.cmd))receipt(input.dir,input.project,input.cmd==='resume')
 const browser=await connect()
 return operate(browser,input,progress)
}
async function command(){
 const input=JSON.parse(fs.readFileSync(0,'utf8'))
 const result=await dispatch(input,o=>process.stderr.write(JSON.stringify(o)+'\n'))
 await new Promise(resolve=>process.stdout.write(JSON.stringify(result)+'\n',resolve))
}
module.exports={chromeInfo,socketUrl,connect,makeSpec,stageSpec,receipt,checkPlan,operate,projects,dry,safeMsg,dispatch}
if(require.main===module)command().then(()=>process.exit(0),e=>{console.error(JSON.stringify({error:safeMsg(e),transport:'web-session',retry:false}));process.exit(1)})
