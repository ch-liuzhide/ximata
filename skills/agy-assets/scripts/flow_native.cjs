#!/usr/bin/env node
'use strict'
// Chrome remains the signed-in client. Only a pre-existing Flow project tab can be used.
// No navigation, DOM actions, credentials on disk, debugging HTTP server or silent fallback.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),cp=require('node:child_process')
const exists=fs.existsSync
const sum=b=>crypto.createHash('sha256').update(b).digest('hex')
const sha=f=>sum(fs.readFileSync(f))
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const uuid=/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const timestamp=()=>new Date().toISOString()
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'))
const save=(file,obj)=>fs.writeFileSync(file,JSON.stringify(obj,null,2)+'\n',{flag:'wx',mode:0o600})
const norm=s=>String(s||'').replace(/\s+/g,' ').trim()
function matches(page,project){
 if(!URL.canParse(page.url())||!uuid.test(project))return false
 const u=new URL(page.url())
 return u.origin==='https://flow.google.com'&&u.pathname.split('/')[1]==='project'&&u.pathname.split('/')[2]===project
}
function findTab(browser,project){
 check(uuid.test(project),'Select --project with the ID from a Google Flow project already open in Chrome.')
 const tabs=browser.contexts()[0].pages().filter(p=>matches(p,project))
 check(tabs.length,'Open this Flow project in Chrome first. No new window was opened.')
 return tabs.find(p=>new URL(p.url()).pathname.endsWith(project))||tabs[0]
}
// Flow RPCs as documented by the installed gflow-cli client. RPC execution is same-origin.
// Only validated, project-specific media fields are returned. Never return the session contents.
async function inFlow({op,project,value}) {
 const host='https://flow.google.com'
 if(location.origin!==host||location.pathname.split('/')[1]!=='project'||location.pathname.split('/')[2]!==project)throw Error('Flow project changed')
 const wiz=globalThis.WIZ_global_data
 if(!wiz?.SNlM0e||!wiz?.cfb2h)throw Error('Flow session is not ready. No request sent.')
 const idRE=/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i
 const id=s=>typeof s==='string'&&idRE.test(s)
 const rpc=async(key,payload)=>{
   const url=new URL('/_/AiSandboxAngularFrontend/data/batchexecute',host)
   const args={'rpcids':key,'source-path':'/project/'+project,bl:wiz.cfb2h,hl:'en',rt:'c',_reqid:String(Math.floor(Math.random()*8000+1000))}
   if(wiz.FdrFJe)args['f.sid']=wiz.FdrFJe
   url.search=new URLSearchParams(args).toString()
   const body=new URLSearchParams({'f.req':JSON.stringify([[[key,JSON.stringify(payload),null,'generic']]]),at:wiz.SNlM0e})
   const r=await fetch(url,{method:'POST',mode:'same-origin',credentials:'same-origin',redirect:'error',body,headers:{'X-Same-Domain':'1'},signal:AbortSignal.timeout(90000)})
   if(!r.ok)throw Error('Flow '+key+' HTTP '+r.status+'. Stopped.')
   const text=await r.text(),frames=[]
   for(const line of text.split('\n')){
     if(!line.trim().startsWith('['))continue
     let packet
     try{packet=JSON.parse(line)}catch{continue}
     for(const f of packet){
       if(f[0]!=='wrb.fr'||f[1]!==key)continue
       if(!f[2]){
         const reason=JSON.stringify(f[5]||[]).match(/PUBLIC_ERROR_[A-Z_]+|RESOURCE_EXHAUSTED|PERMISSION_DENIED|INVALID_ARGUMENT|UNAUTHENTICATED/)?.[0]||'refused'
         throw Error('Flow '+key+' '+reason+' ('+(Number(f[5]?.[0])||'no code')+'). No retry.')
       }
       frames.push(JSON.parse(f[2]))
     }
   }
   if(!frames.length)throw Error('Unrecognized reply from Flow '+key)
   return frames[0]
 }
 if(op==='list'){
   const a=await rpc('Zzl0ze',['projects/'+project,null,null,null,[1]])
   if(!Array.isArray(a[1])||!Array.isArray(a[2]))throw Error('Unexpected project structure')
   const items=a[1].filter(e=>id(e?.[0])).map(e=>({media:e[0],ref:id(e?.[3]?.[4])?e[3][4]:null,name:typeof e[3]?.[0]==='string'?e[3][0].slice(0,115):null}))
   const media=a[2].filter(e=>id(e?.[0])).map(e=>({media:e[0],kind:Array.isArray(e[5])?'asset':'other'}))
   return {items,media}
 }
 if(op==='credits'){
   const r=await rpc('nzlxg',[])
   let balance=r[0]
   if(balance==null&&Number.isInteger(r[2])&&Number.isInteger(r[3])&&Array.isArray(r[6]))balance=0
   if(!Number.isInteger(balance)||balance<0)throw Error('Unrecognized balance')
   return {balance}
 }
 function actual(r){
   if(!Array.isArray(r)||r[1]!==project||typeof r[0]!=='string')return null
   const video=r[5]?.[6],settings=video?.[1],params=settings?.[0]
   const frames=(Array.isArray(settings?.[1])?settings[1]:[]).filter(a=>id(a?.[2])).map(a=>({position:a[1],ref:a[2],crop:a[3]}))
   return {workflow:r[0],media:id(r[2])?r[2]:null,status:r[5]?.[8]?.[0]??null,
     bytes:Number(r[5]?.[13])||0,model:typeof params?.[0]==='string'?params[0]:null,aspect:params?.[1],
     frames,prompt:typeof video?.[2]?.[0]?.[0]==='string'?video[2][0][0]:''}
 }
 function records(input,result=[]){
   if(Array.isArray(input)){
     const rec=actual(input)
     if(rec&&/^[a-f0-9-]{36}(?:_upsampled)?$/i.test(rec.workflow))result.push(rec)
     else for(const child of input)if(Array.isArray(child))records(child,result)
   }
   return result
 }
 const validFlow=t=>typeof t==='string'&&id(t.replace(/_upsampled$/,''))
 if(op==='models'){
    const catalog=await rpc('HTrJv',[])
    const keys=new Set()
    const scan=v=>{if(Array.isArray(v))v.forEach(scan);else if(typeof v==='string'&&/^(?:macaron_cookie_i2v_fl_\d+s|veo_3_1_interpolation_lite)$/.test(v))keys.add(v)}
    scan(catalog)
    return [...keys].sort()
 }
 if(op==='status'){
   if(!validFlow(value.workflow))throw Error('Invalid workflow')
   const a=await rpc('jwpduf',[null,null,[[value.workflow]]])
   return records(a).find(r=>r.workflow===value.workflow)||{status:null}
 }
 if(op==='metadata'||op==='download'){
   if(!validFlow(value.workflow))throw Error('Invalid workflow')
   const r=await rpc('as29s',[value.workflow])
   if(r[0]!==value.workflow||r[1]!==project)throw Error('Clip unavailable in this project')
   const rec=actual(r)
   if(op==='metadata')return rec
   if(rec.status!==3||!r[7]?.[0]?.[8])throw Error('No completed video')
   const url=new URL(r[7][0][8])
   if(url.protocol!=='https:'||url.port||url.username||url.password||!/(^|\.)flow-content\.google$/.test(url.hostname))throw Error('Unrecognized Flow delivery host')
   const media=await fetch(url,{credentials:'omit',redirect:'error',signal:AbortSignal.timeout(110000),referrerPolicy:'no-referrer'})
   if(!media.ok)throw Error('Media HTTP '+media.status)
   const file=await media.blob()
   if(file.size>150000000||file.size<4096||rec.bytes&&file.size!==rec.bytes)throw Error('Unexpected Flow file size')
   const bytes=await new Promise((res,rej)=>{const reader=new FileReader();reader.onload=()=>res(reader.result.split(',')[1]);reader.onerror=()=>rej(Error('Media read failed'));reader.readAsDataURL(file)})
   return {bytes,rec}
 }
 if(op==='jobs'){
   const a=await rpc('Zzl0ze',['projects/'+project,null,null,null,[1]])
   return records(a[2]).filter(x=>x.model&&x.frames.length===2)
 }
 // Verification is performed by Flow's own loaded service. If verification isn't
 // available or is declined, stop. No external auth service and no token leaves this tab.
 async function context(action){
   const verify=globalThis.grecaptcha?.enterprise
   const script=Array.from(document.scripts).find(s=>s.src.includes('/recaptcha/enterprise.js?')&&new URL(s.src).searchParams.has('render'))
   if(!verify||!script)throw Error('Flow site verification unavailable. Stop before submission.')
   const key=new URL(script.src).searchParams.get('render')
   const proof=await new Promise((resolve,reject)=>{
     const timeout=setTimeout(()=>reject(Error('Flow verification timed out')),24000)
     verify.ready(()=>verify.execute(key,{action}).then(resolve,()=>reject(Error('Verification was declined'))).finally(()=>clearTimeout(timeout)))
   })
   if(!proof||location.pathname.split('/')[2]!==project)throw Error('Flow verification or project changed')
   return [null,22,null,null,null,project,null,null,null,null,[proof,1]]
 }
 const newID=()=>crypto.randomUUID().toUpperCase()
 if(op==='enhance'){
   if(!id(value.workflow)||!id(value.media)||![1,2].includes(value.aspect))throw Error('Expected a completed clip')
   const input=await rpc('as29s',[value.workflow])
   const job=actual(input)
   if(!job||job.workflow!==value.workflow||job.media!==value.media||job.aspect!==value.aspect||job.status!==3)throw Error('No matching clip to enhance')
   const body=Array(32).fill(null)
   body[0]=[null,value.workflow];body[2]=value.aspect;body[4]=[null,value.media,null,null,newID()]
   body[6]=2;body[31]='veo_3_1_upsampler_1080p'
   const a=await rpc('p0UkFb',[[body],await context('VIDEO_GENERATION'),[newID()]])
   return {workflow:value.workflow+'_upsampled',recognized:JSON.stringify(a).includes(value.workflow+'_upsampled')}
 }
 if(op==='upload'){
   if(!['image/png','image/jpeg','image/webp'].includes(value.type)||!value.img||value.img.length>55000000||!value.name||/[/\\\x00-\x1f]/.test(value.name))throw Error('Invalid image')
   const a=await rpc('maseQ',[await context('UPLOAD_IMAGE'),value.img,value.type,1,null,null,null,null,value.name,null,newID(),newID()])
   const find=v=>id(v)?v:Array.isArray(v)?v.map(find).find(Boolean):null
   const ref=find(a)
   if(!ref||ref===project)throw Error('Flow upload did not confirm asset. Check project.')
   return {ref,name:value.name}
 }
 if(op==='generate'){
   const {start,end,model,aspect,prompt,batch}=value
   if(!id(start)||!id(end)||start===end||!id(batch)||![1,2].includes(aspect)||!prompt?.trim())throw Error('Require two uniquely uploaded assets and a prompt')
   if(!/^(?:macaron_cookie_i2v_fl_(?:[3-9]|10)s|veo_3_1_interpolation_lite)$/.test(model))throw Error('Unavailable model for dual frame animation')
   const frame=ref=>[null,ref,null,null,null,[null,null,1,1]]
   const entry=[[null,null,[[[prompt]]]],model,aspect,null,frame(start),frame(end),[null,null,null,null,newID(),newID()]]
   const a=await rpc('nprQif',[[entry],await context('VIDEO_GENERATION'),[batch,1]])
   const jobs=records(a)
   if(jobs.length!==1)throw Error('Unconfirmed submit. Inspect existing project before any additional action.')
   return jobs[0]
 }
 throw Error('Invalid operation')
}
class Client{
 constructor(browser,project){this.browser=browser;this.tab=findTab(browser,project);this.project=project}
 async request(op,value={}){
   if(this.tab.isClosed?.()||!matches(this.tab,this.project))this.tab=findTab(this.browser,this.project)
   check(matches(this.tab,this.project),'Flow tab has changed')
   return this.tab.evaluate(inFlow,{op,project:this.project,value})
 }
}
module.exports={Client,matches,findTab,inFlow}
function inspectMedia(file){
 const probe=(fields,...more)=>JSON.parse(cp.execFileSync('ffprobe',['-v','error','-protocol_whitelist','file,pipe','-select_streams','v:0',...more,'-show_entries','stream='+fields,'-of','json',file],{encoding:'utf8'})).streams?.[0]
 const fmt=probe('codec_name,width,height,nb_frames,r_frame_rate,duration,pix_fmt')
 check(fmt?.width&&fmt.height,'No decodable visual track')
 // Check the received picture stream before publishing. Fragments may not declare
 // a sample count. If the container has one, it must match the decoded count.
 if(path.extname(file).toLowerCase()==='.mp4'){
    const counted=probe('nb_read_frames','-count_frames','-err_detect','explode')
    const frames=Number(counted?.nb_read_frames)
    check(Number.isInteger(frames)&&frames>0,'No decoded video frames')
    check(!Number(fmt.nb_frames)||Number(fmt.nb_frames)===frames,'Decoded frame count differs from MP4 sample count. Review partial.')
    fmt.nb_frames=String(frames)
 }
 return fmt
}
const types={png:'image/png',mjpeg:'image/jpeg',webp:'image/webp'}
function verifySpec(spec){
 check(['16:9','9:16'].includes(spec.ratio)&&typeof spec.prompt==='string'&&norm(spec.prompt),'Prompt and exact aspect required')
 const omni=spec.model==='omni-1.2-flash'
 check((omni&&Number.isInteger(spec.seconds)&&spec.seconds>=3&&spec.seconds<=10)||(spec.model==='veo-lite'&&spec.seconds===8),'Omni 1.2 Flash 3–10s or Veo 3.1 Lite 8s')
 check(spec.maxCredits==null,'Live quote limit cannot be verified via this route. No submit.')
 const model=omni?'macaron_cookie_i2v_fl_'+spec.seconds+'s':'veo_3_1_interpolation_lite'
 const aspect=spec.ratio==='16:9'?2:1
 const [a,b]=[spec.first_frame,spec.last_frame].map((e,k)=>{
   check(e&&e.file&&e.sha256===sha(e.file),'Missing or changed '+(k?'last':'first')+' frame')
   const {width,height,codec_name}=inspectMedia(e.file)
   check(types[codec_name]&&width*(aspect===2?9:16)===height*(aspect===2?16:9),'Input image size or format mismatch')
   return {name:path.basename(e.file),type:types[codec_name],source:e.file,sha256:e.sha256,width,height,chip_label:k?'End':'Start',argument:k?'--end-frame':'--initial-frame'}
 })
 check(a.width===b.width&&a.height===b.height&&a.name!==b.name,'Use two separately named files of identical dimensions')
 return {a,b,model,aspect}
}
const fileFor=(q,name)=>path.join(q.dir,name+'.json')
const confirm=(spec,job,bind,proj)=>{
 const {model,aspect,a,b}=verifySpec(spec)
 check(job?.model===model&&job?.aspect===aspect,'Model or aspect differed. No automatic retry.')
 check(norm(job.prompt)===norm(spec.prompt),'Recorded prompt mismatch')
 check(job.frames.length===2&&job.frames[0].ref!==job.frames[1].ref,'Flow did not confirm the exact two frames')
 for(let i=0;i<2;i++){
   const el=job.frames[i],orig=i?b:a,expect=bind[i]
   check(el.position===i+1&&el.ref===expect.ref&&expect.sha256===orig.sha256&&expect.name===orig.name,'Incorrect '+orig.chip_label+' slot or media')
 }
 check(uuid.test(job.workflow)&&uuid.test(job.media)&&uuid.test(proj),'Invalid project / media identifier')
 return {key:spec.key,project:proj,model:job.model,aspect,workflow:job.workflow,media:job.media,prompt:job.prompt,bindings:bind.map((q,i)=>({...q,position:i+1,confirmedRef:job.frames[i].ref,crop:job.frames[i].crop})),checked:timestamp()}
}
const already=f=>check(!exists(f),'Already requested, inspect '+path.basename(f)+' before taking further action.')
Object.assign(Client.prototype,{
 async capabilities(){
   if(!this.catalog)this.catalog=await this.request('models')
   return this.catalog
 },
 async upload(spec,entry){
   const key=entry.chip_label,savePath=fileFor(spec,'upload-'+key)
   if(exists(savePath)){
      const prior=read(savePath)
      check(prior.project===this.project&&prior.sha256===entry.sha256&&prior.name===entry.name&&uuid.test(prior.ref),'Prior upload does not match input')
      return prior
   }
   const image=fs.readFileSync(entry.source)
   check(sum(image)===entry.sha256,'Input changed before upload')
   const attempt=fileFor(spec,'attempt-'+key)
   if(exists(attempt)){
      // A response may be lost after upload. Match the local immutable copy and
      // the single per-job name in this project before doing anything billable.
      const prior=read(attempt)
      check(prior.project===this.project&&prior.name===entry.name&&prior.sha256===entry.sha256,'Interrupted upload does not match this input')
      const {items}=await this.request('list')
      const hits=items.filter(i=>i.name===entry.name)
      check(hits.length===1&&uuid.test(hits[0].ref),'Unconfirmed upload. Check the project before continuing.')
      const data={...entry,project:this.project,ref:hits[0].ref,reconciled:timestamp()}
      save(savePath,data)
      return data
   }
   save(attempt,{project:this.project,name:entry.name,sha256:entry.sha256,at:timestamp()})
   const {ref}=await this.request('upload',{img:image.toString('base64'),name:entry.name,type:entry.type})
   const data={...entry,project:this.project,ref,uploaded:timestamp()}
   save(savePath,data)
   return data
 },
 async prepare(spec){
   check(!spec.project||spec.project===this.project,'Wrong project for this upload')
   already(fileFor(spec,'submit'))
   const {a,b,model,aspect}=verifySpec(spec)
   check((await this.capabilities()).includes(model),'This Flow session does not advertise '+model)
   const before=await this.request('credits')
   check(before.balance>0,'No available balance')
   const pair=[]
   for(const f of [a,b])pair.push(await this.upload(spec,f))
   let ready=false
   for(const ms of [1200,3500,8000]){
     await sleep(ms)
     const {items}=await this.request('list')
     ready=pair.every(f=>items.some(x=>x.ref===f.ref&&x.name===f.name))
     if(ready)break
   }
   check(ready,'Upload ID not found under this name. Stop before submitting.')
   check(pair[0].ref!==pair[1].ref,'Two separate media IDs required')
   return {pair,model,aspect,balance:before.balance}
 },
 async submit(spec){
   const {pair,model,aspect,balance}=await this.prepare(spec)
   const [start,end]=pair.map(e=>e.ref),batch=crypto.randomUUID().toUpperCase()
   const call={model,aspect,start,end,prompt:spec.prompt,batch}
   verifySpec(spec)
   const receipt={project:this.project,key:spec.key,model:spec.model,wireModel:model,seconds:spec.seconds,aspect,route:'Flow direct /animate (CDP session)',count:1,bindings:pair,prompt:spec.prompt,created:timestamp(),batch,before:balance}
   save(fileFor(spec,'submit'),receipt)
   const result=await this.request('generate',call)
   save(fileFor(spec,'accepted'),result)
   const evidence=confirm(spec,result,pair,this.project)
   const after=await this.request('credits')
   save(fileFor(spec,'verified'),{...evidence,before:balance,after:after.balance})
   return result
 }
})
module.exports.verifySpec=verifySpec
module.exports.confirm=confirm
function verifyDownload(rec,original,hd){
   const expected=hd?original.workflow+'_upsampled':original.workflow
   check(rec?.workflow===expected&&rec.status===3&&uuid.test(rec.media),'Unexpected download result')
   check(hd?rec.model==='veo_3_1_upsampler_1080p':rec.media===original.media,'Unexpected media identifier or export type')
}
function writeVideo(result,bytes,{scale,ratio,seconds}){
   const media=Buffer.from(bytes,'base64')
   check(media.toString('ascii',4,8)==='ftyp','Unexpected downloaded media')
   const file=result+'.partial.mp4'
   fs.writeFileSync(file,media,{flag:'wx',mode:0o600})
   const fmt=inspectMedia(file)
   const [short,long]=[Math.min(fmt.width,fmt.height),Math.max(fmt.width,fmt.height)]
   check(short===scale&&long===Math.round(scale*16/9)&&(seconds==null||Math.abs(+fmt.duration-seconds)<.07),'Unexpected video size or duration. Review partial.')
   check((fmt.width>fmt.height)===(ratio==='16:9'),'Aspect mismatch')
   fs.linkSync(file,result);fs.unlinkSync(file)
   return {sha256:sum(media),format:fmt}
}
Object.assign(Client.prototype,{
 async downloadExisting(workflow,result,hd=false){
   check(uuid.test(workflow),'Give the original workflow UUID from list')
   check(path.extname(result).toLowerCase()==='.mp4'&&!exists(result)&&!exists(result+'.flow')&&!exists(result+'.partial.mp4'),'Use a new MP4 file path')
   const origin=await this.request('metadata',{workflow})
   check(origin?.workflow===workflow&&origin.status===3&&uuid.test(origin.media)&&[1,2].includes(origin.aspect),'Clip not ready in this project')
   check(origin.frames?.length===2&&origin.frames.every((item,i)=>item.position===i+1&&uuid.test(item.ref))&&origin.frames[0].ref!==origin.frames[1].ref,'Expected a verified dual-frame clip')
   const exportId=hd?workflow+'_upsampled':workflow
   if(hd){
     const prior=await this.request('status',{workflow:exportId})
     check(prior.status===3,'No completed HD version. No enhancement was requested.')
   }
   const {rec,bytes}=await this.request('download',{workflow:exportId})
   verifyDownload(rec,origin,hd)
   const ratio=origin.aspect===2?'16:9':'9:16',scale=hd?1080:720
   fs.mkdirSync(path.dirname(result),{recursive:true})
   const info=writeVideo(result,bytes,{scale,ratio})
   return {project:this.project,workflow,media:origin.media,exportId,file:path.resolve(result),scale,...info}
 },
 async wait(workflow,seconds=840,allowMissing=false){
   const end=Date.now()+seconds*1000
   for(let i=0;Date.now()<end;i++){
     const r=await this.request('status',{workflow})
     if(r.status===3)return r
     if(r.status==null&&allowMissing)return null
     check([2,6,null].includes(r.status),'Flow marked this job unsuccessful. Inspect before proceeding.')
     await sleep(i<2?5500:9200)
   }
   throw Error('Flow is still working. Resume this job with its receipt, not a new submit.')
 },
 async verifyExisting(spec,items,jobs){
   const old=read(fileFor(spec,'submit'))
   check(old.project===this.project&&old.prompt===spec.prompt,'Prior project or prompt differs')
   const pair=old.bindings.map(f=>{
     const found=items.filter(t=>t.name===f.name)
     check(found.length===1,'Ambiguous or missing frame: '+f.name)
     if(f.ref)check(f.ref===found[0].ref,'Frame ID disagreement')
     return {...f,ref:found[0].ref}
   })
   const hits=jobs.filter(r=>r.frames?.[0]?.ref===pair[0].ref&&r.frames?.[1]?.ref===pair[1].ref&&norm(r.prompt)===norm(spec.prompt))
   check(hits.length===1,'Resolve submitted job in existing project first.')
   const e=confirm(spec,hits[0],pair,this.project)
   if(!exists(fileFor(spec,'verified')))save(fileFor(spec,'verified'),e)
   return e
 },
 async enhance(spec,original,capped=false){
    const workflow=original.workflow+'_upsampled'
    // Read first, including at restart. Never fire off a second upscale for the same clip.
    const job=await this.request('status',{workflow})
    if(job.status===3)return workflow
    if(job.status==null){
      check(!capped,'No enhanced export yet. With a spending limit set, no new enhancement will be requested.')
      already(fileFor(spec,'hd-request'))
      save(fileFor(spec,'hd-request'),{workflow,media:original.media,started:timestamp()})
      const accepted=await this.request('enhance',original)
      save(fileFor(spec,'hd-accepted'),accepted)
    }else check([6,2].includes(job.status),'Failed export, no automatic retries.')
    await this.wait(workflow,540)
    return workflow
 },
 async collect(spec,scale=1080,{capped=false}={}){
   const source=read(fileFor(spec,'submit'))
   const e=read(fileFor(spec,'verified'))
   const result=spec.out||path.join(spec.dir,'take.mp4')
   check(this.project===e.project&&source.project===this.project,'Wrong project')
   check(norm(e.prompt)===norm(source.prompt)&&e.media&&e.workflow&&norm(spec.prompt)===norm(source.prompt),'Invalid job provenance')
   check([720,1080].includes(scale),'Unknown export resolution')
   if(exists(fileFor(spec,'done'))){
      const done=read(fileFor(spec,'done'))
      check(exists(result)&&sha(result)===done.sha256&&e.media===done.media&&done.project===this.project&&e.workflow===done.workflow&&done.scale===scale&&done.request_sha256===sha(fileFor(spec,'submit')),'Local output or receipt mismatch')
      return done
   }
   check(!exists(result),'Output already exists. No overwrite.')
   const job=await this.wait(e.workflow)
   const original=await this.request('metadata',{workflow:job.workflow})
   confirm(spec,original,e.bindings,this.project)
   check(original.workflow===e.workflow&&original.media===e.media,'The retrieved clip does not match the submitted media')
   const workflow=scale===1080?await this.enhance(spec,original,capped):original.workflow
   const {rec,bytes}=await this.request('download',{workflow})
   verifyDownload(rec,original,scale===1080)
   const {sha256,format}=writeVideo(result,bytes,{scale,ratio:spec.ratio,seconds:spec.seconds})
   const info={key:spec.key,shot:spec.shot,media:e.media,workflow:e.workflow,exportId:rec.workflow,project:this.project,finished:timestamp(),file:path.relative(process.cwd(),result),sha256,format,scale,sourceResolution:'720p',model:source.model,request_sha256:sha(fileFor(spec,'submit'))}
   save(fileFor(spec,'done'),info)
   return info
 }
})
module.exports.inspectMedia=inspectMedia
/* EOF Flow */
