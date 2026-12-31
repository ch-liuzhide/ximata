'use strict'
// The entire suite is local. Calls are recorded by a fake Flow project page.
const {test}=require('node:test'),assert=require('node:assert/strict')
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process')
const {randomUUID}=require('node:crypto')
const direct=require('./gflow_cdp.cjs')
const {Client,verifySpec,confirm,matches}=require('./flow_native.cjs')
const {toPayload}=require('../../../tools/flow.cjs')
const root=path.resolve(__dirname,'../../..')
const trial=path.join(__dirname,'../references/flow-shot.example.json')
const project=randomUUID(),other=randomUUID()
const config=(dir,n='sample')=>({...toPayload(['batch',trial],{}).items[0],out:path.join(dir,n+'.mp4'),seconds:3,project})
function tmp(t){
 const d=fs.mkdtempSync(path.join(os.tmpdir(),'wandan-flow-check-'))
 t.after(()=>fs.rmSync(d,{recursive:true,force:true}))
 return d
}
function browser(options={}){
 const calls=[],items=[],clips=[]
 const page={url:()=>('https://flow.google.com/project/'+project+'/animate'),evaluate:async (fn,{op,value,project:requested})=>{
  assert.equal(requested,project)
  calls.push(op)
  if(op==='models')return ['macaron_cookie_i2v_fl_3s']
  if(op==='credits')return {balance:102}
  if(op==='upload'){
    assert(value.img?.length>600)
    items.push({name:value.name,ref:randomUUID()})
    if(options.dropUpload&&items.length===2)throw Error('Connection ended after upload')
    return items.at(-1)
  }
  if(op==='list')return {items}
  if(op==='generate'){
    const start=items.findIndex(i=>i.ref===value.start)
    assert(start>=0&&start%2===0)
    const ids=items.slice(start,start+2).map(i=>i.ref)
    assert.deepEqual([value.start,value.end],ids)
    const job={workflow:randomUUID(),media:randomUUID(),model:value.model,aspect:value.aspect,prompt:value.prompt,status:3,frames:ids.map((ref,i)=>({ref,position:i+1}))}
    clips.push(job)
    if(options.dropResponse)throw Error('Connection interrupted after submit')
    return job
  }
  if(op==='jobs')return clips
  if(op==='status'||op==='metadata')return clips.find(x=>x.workflow===value.workflow)||{status:null}
  if(op==='enhance'){
    const src=clips.find(x=>x.workflow===value.workflow)
    const hd={...src,workflow:src.workflow+'_upsampled',model:'veo_3_1_upsampler_1080p'}
    clips.push(hd)
    return {workflow:hd.workflow}
  }
  if(op==='download'){
    const rec=clips.find(x=>x.workflow===value.workflow)
    assert(rec?.status===3)
    const hd=rec.workflow.endsWith('_upsampled')
    const spec=hd?'1920x1080':'1280x720'
    const video=cp.execFileSync('ffmpeg',['-loglevel','error','-f','lavfi','-i','color=navy:s='+spec+':r=24:d=3','-an','-pix_fmt','yuv420p','-c:v','libx264','-preset','ultrafast','-movflags','frag_keyframe+empty_moov','-f','mp4','pipe:1'])
    return {rec:{...rec,...options.badDownload},bytes:video.toString('base64')}
  }
  throw Error('Unexpected API '+op)
 }}
 return {contexts:()=>[{pages:()=>[page]}],version:()=>'stand-in',calls,items,clips}
}
test('standalone help, preview, unknown settings and spending caps',t=>{
 const dir=tmp(t),q=config(dir)
 assert.equal(toPayload(['--help'],{}),undefined)
 const args=toPayload(['batch',trial],{})
 assert.equal(args.cmd,'preview')
 assert.equal(direct.dry(args).submitted,false)
 assert(!fs.existsSync(q.out+'.flow'))
 assert.throws(()=>toPayload(['batch',trial,'--submit'],{}),/project/)
 assert.throws(()=>toPayload(['batch',trial,'--submit','--upload-only'],{}),/单选/)
 assert.throws(()=>toPayload(['batch',trial,'--in-flight','2'],{}),/in-flight/)
 for(const limit of ['0','4','2.5','3x']){
   assert.throws(()=>toPayload(['batch',trial,'--submit','--in-flight',limit],{GFLOW_CDP_PROJECT:project}),/in-flight/)
 }
 assert.equal(toPayload(['batch',trial,'--submit','--in-flight','2'],{GFLOW_CDP_PROJECT:project}).inFlight,2)
 assert.throws(()=>toPayload(['execute',dir],{}),/submit/)
 assert.throws(()=>direct.dry(toPayload(['batch',trial],{GFLOW_CLI_MAX_CREDITS:'0'})),/cap/)
 assert.equal(toPayload(['batch',trial,'--submit'],{GFLOW_CDP_PROJECT:project}).cmd,'i2v')
 for(const bad of [{last:null},{first:null},{prompt:' '},{ratio:'9:16'},{seconds:2},{seconds:11},{count:2},{model:'constructor'},{model:'veo-lite',seconds:6},{scale:480},{maxCredits:0},{out:'wrong.jpg'}]){
   assert.throws(()=>direct.makeSpec({...q,...bad}))
 }
 for(const [model,seconds] of [['omni-1.2-flash',3],['omni-1.2-flash',10],['veo-lite',8]]){
   const candidate=direct.makeSpec({...q,model,seconds})
   assert.equal(verifySpec(candidate).aspect,2)
 }
 assert(!fs.existsSync(q.out+'.flow'))
})
test('attach only to exact Flow project on a local socket',t=>{
 const d=tmp(t),f=path.join(d,'port')
 const write=v=>fs.writeFileSync(f,v)
 write('9043\n/devtools/browser/'+project)
 assert.equal(direct.socketUrl(f),'ws://127.0.0.1:9043/devtools/browser/'+project)
 for(const invalid of ['9043\n/wrong','99999\n/devtools/browser/'+project,'80\n/devtools/browser/'+project+'?foo']){
   write(invalid);assert.throws(()=>direct.socketUrl(f))
 }
 const page=url=>({url:()=>url})
 assert(matches(page('https://flow.google.com/project/'+project+'/animate'),project))
 for(const url of ['','https://flow.google.com.example/project/'+project,'https://flow.google.com/project/'+other,'http://flow.google.com/project/'+project,'https://flow.google.com/project/'+project+'x']){
   assert(!matches(page(url),project))
 }
 const br=browser()
 assert.throws(()=>new Client(br,other))
 assert.deepEqual(br.calls,[])
})
test('two immutable positions including a loop. Reject swapped order, duplicates and changed files',t=>{
 const q=config(tmp(t))
 q.last=q.first
 const cfg=direct.stageSpec(q),{a,b,model,aspect}=verifySpec(cfg)
 assert.notEqual(a.name,b.name)
 assert.equal(a.sha256,b.sha256)
 assert.throws(()=>direct.stageSpec(q))
 const pair=[a,b].map(x=>({...x,ref:randomUUID()}))
 const frames=pair.map((x,i)=>({position:i+1,ref:x.ref}))
 const job={model,aspect,prompt:cfg.prompt,workflow:randomUUID(),media:randomUUID(),frames}
 assert.equal(confirm(cfg,job,pair,project).bindings[0].chip_label,'Start')
 for(const candidate of [{frames:[...frames].reverse()},{frames:[frames[0],frames[0]]},{frames:[frames[0]]},{model:'x'},{prompt:'unrelated'},{aspect:1}]){
   assert.throws(()=>confirm(cfg,{...job,...candidate},pair,project))
 }
 fs.appendFileSync(cfg.first_frame.file,'x')
 assert.throws(()=>verifySpec(cfg),/changed/)
})
test('reject the last invalid shot and duplicate targets before uploading the first',async t=>{
 const d=tmp(t),q=config(d),br=browser()
 const submit=items=>direct.operate(br,{cmd:'i2v',project,items})
 await assert.rejects(submit([q,q]),/Duplicate/)
 await assert.rejects(submit([q,{...config(d,'next'),seconds:10}]),/available/)
 assert(!br.calls.includes('upload'))
 assert.equal(fs.readdirSync(d).length,0)
})
test('split upload, submit and HD download. Resume exactly once after two lost replies',async t=>{
 const d=tmp(t),q=config(d),dir=q.out+'.flow',br=browser({dropUpload:true,dropResponse:true})
 const batch={cmd:'upload',items:[q],project}
 await assert.rejects(direct.operate(br,batch),/Connection/)
 assert.equal(br.items.length,2)
 const staged=await direct.operate(br,{...batch,continue:true})
 assert.equal(staged.finished[0].submitted,false)
 assert.equal(br.clips.length,0)
 const issue=()=>direct.operate(br,{cmd:'execute',dir,project})
 await assert.rejects(direct.operate(br,{cmd:'execute',dir,project,capped:true}),/spending limit/)
 assert(!br.calls.includes('generate'))
 await assert.rejects(issue(),/interrupted/)
 await assert.rejects(issue(),/Already/)
 assert.equal(br.clips.length,1)
 await assert.rejects(direct.operate(br,{cmd:'resume',dir,project,capped:true}),/spending limit/)
 assert(!br.calls.includes('enhance'))
 const receipt=await direct.operate(br,{cmd:'resume',dir,project})
 assert.equal(receipt.scale,1080)
 assert.equal(receipt.format.width,1920)
 assert.equal(receipt.format.height,1080)
 assert.equal(Number(receipt.format.nb_frames),72)
 const rerun={cmd:'i2v',items:[q],project,continue:true}
 assert.equal((await direct.operate(br,rerun)).finished[0].sha256,receipt.sha256)
 assert.equal((await direct.operate(br,{...rerun,cmd:'upload'})).finished[0].skipped,true)
 await assert.rejects(direct.operate(br,{...rerun,items:[{...q,prompt:'something else'}]}),/Changed/)
 assert.throws(()=>direct.receipt(dir,other,true),/different project/)
 for(const [op,n] of [['upload',2],['generate',1],['enhance',1],['download',1]])assert.equal(br.calls.filter(x=>x===op).length,n)
})
test('one browser connection, bounded web queue and stable output order even on resume',async t=>{
 const d=tmp(t),br=browser()
 assert.deepEqual((await direct.operate(br,{cmd:'models',project})).models,[{model:'omni-1.2-flash',seconds:[3]}])
 const items=['first','second','third'].map(n=>({...config(d,n),prompt:n,scale:720}))
 const cmd={cmd:'i2v',project,items,inFlight:2}
 for(const inFlight of [0,4,'3',2.1]){
    await assert.rejects(direct.operate(br,{...cmd,inFlight}),/in-flight/)
 }
 assert(!br.calls.includes('upload'))
 const {finished}=await direct.operate(br,cmd)
 assert.deepEqual(finished.map(x=>x.key),['first','second','third'])
 assert.deepEqual(finished.map(x=>x.media),br.clips.map(x=>x.media))
 assert.deepEqual(br.calls.filter(x=>['generate','download'].includes(x)),['generate','generate','download','generate','download','download'])
 const retry=[{...config(d,'fourth'),scale:720},items[2],items[0]]
 const next=await direct.operate(br,{...cmd,items:retry,continue:true})
 assert.deepEqual(next.finished.map(x=>x.key),['fourth','third','first'])
 assert.equal(br.clips.length,4)
 assert.equal(br.items.length,8)
})
test('no silent retry if the upload record is absent or ambiguous',async t=>{
 const d=tmp(t),q=config(d),br=browser({dropUpload:true})
 const args={cmd:'i2v',items:[q],project,continue:true}
 await assert.rejects(direct.operate(br,args),/Connection/)
 const last=br.items.pop()
 await assert.rejects(direct.operate(br,args),/Unconfirmed/)
 br.items.push(last,last)
 await assert.rejects(direct.operate(br,args),/Unconfirmed/)
 assert.equal(br.calls.filter(k=>k==='upload').length,2)
 assert(!br.calls.includes('generate'))
})
test('one pass at source resolution. Omit enhancement and protect the existing result',async t=>{
 const br=browser(),q={...config(tmp(t)),scale:720}
 const request={cmd:'i2v',items:[q],project}
 const report=await direct.operate(br,request)
 assert.equal(report.finished[0].scale,720)
 assert.equal(report.finished[0].format.width,1280)
 assert(!br.calls.includes('enhance'))
 await assert.rejects(direct.operate(br,request))
 fs.appendFileSync(q.out,'x')
 await assert.rejects(direct.operate(br,{...request,continue:true}),/changed/)
 assert.equal(br.clips.length,1)
})
test('download by workflow only reads existing versions of a dual-frame job',async t=>{
 const d=tmp(t),br=browser(),workflow=randomUUID(),media=randomUUID()
 const source={workflow,media,aspect:2,model:'macaron_cookie_i2v_fl_3s',status:3,frames:[1,2].map(position=>({position,ref:randomUUID()}))}
 br.clips.push(source)
 const out=path.join(d,'copy.mp4')
 const cfg=toPayload(['download',workflow,'--out',out],{GFLOW_CDP_PROJECT:project})
 assert.equal(cfg.out,out)
 await assert.rejects(direct.operate(br,{...cfg,project:other}),/project/)
 await assert.rejects(direct.operate(br,{...cfg,workflow:'?' }),/UUID/)
 await assert.rejects(direct.operate(br,{...cfg,hd:true}),/No completed HD/)
 assert(!fs.existsSync(out))
 assert.equal((await direct.operate(br,cfg)).format.width,1280)
 await assert.rejects(direct.operate(br,cfg),/in use/)
 const args=toPayload(['download',workflow,'--out',path.join(d,'hd.mp4'),'--hd','--project',project],{})
 br.clips.push({...source,workflow:workflow+'_upsampled',model:'veo_3_1_upsampler_1080p',frames:[]})
 assert.equal((await direct.operate(br,args)).format.width,1920)
 assert(br.calls.every(x=>['metadata','status','download'].includes(x)))
})
test('refuse a mismatched download, then recover the same generation and HD job',async t=>{
 const d=tmp(t)
 for(const scale of [720,1080]){
   const opts={badDownload:scale===720?{media:randomUUID()}:{model:'unknown'}}
   const br=browser(opts),q={...config(d,'verify-'+scale),scale}
   const run={cmd:'i2v',project,items:[q]}
   await assert.rejects(direct.operate(br,run),/media identifier or export type/)
   assert(!fs.existsSync(q.out))
   assert(!fs.existsSync(q.out+'.flow/done.json'))
   opts.badDownload=null
   const result=await direct.operate(br,{...run,continue:true})
   assert.equal(result.finished[0].format.nb_frames,'72')
   assert.equal(br.calls.filter(n=>n==='generate').length,1)
   assert.equal(br.calls.filter(n=>n==='enhance').length,Number(scale===1080))
 }
})
