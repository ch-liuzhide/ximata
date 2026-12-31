#!/usr/bin/env node
'use strict'
// Standalone CLI for this project's direct Flow transport. No global gflow installation required.
const fs=require('node:fs'),path=require('node:path')
const {parseArgs}=require('node:util')
const {dispatch,safeMsg}=require('../skills/agy-assets/scripts/gflow_cdp.cjs')
const help=`用同一个已登录的 Chrome 项目调用 Google Flow 网页
  node tools/flow.cjs check
  node tools/flow.cjs projects
  node tools/flow.cjs status|credits|models|list [--project ID]
  node tools/flow.cjs download WORKFLOW --project ID --out file.mp4 [--hd]
  node tools/flow.cjs batch shots.json [--project ID] [--continue] [--submit [--in-flight 1..3] | --upload-only]
  node tools/flow.cjs execute shot.mp4.flow --submit
  node tools/flow.cjs resume shot.mp4.flow

batch 默认离线预检。文件为 JSON 数组，路径相对清单。每项提供 first、last、prompt、
out、model、seconds、ratio、scale。--upload-only 仅传双帧，execute 提交，resume 下载。
--submit 直接完成整批。--in-flight 限制同时在途的片段数，默认逐条处理。
--continue 核对本地记录后接续，不会重复提交已有任务。
可用 GFLOW_CDP_PROJECT 指定项目 ID。只允许当前 Google Flow 网页可用的双帧模式。`
const check=(ok,message)=>{if(!ok)throw new Error(message)}
function toPayload(argv,env=process.env){
 const {values:q,positionals:pos}=parseArgs({args:argv,allowPositionals:true,strict:true,options:{
  help:{type:'boolean',short:'h'},project:{type:'string',short:'p'},continue:{type:'boolean'},
  submit:{type:'boolean'},'upload-only':{type:'boolean'},'in-flight':{type:'string'},out:{type:'string'},hd:{type:'boolean'}
 }})
 if(q.help||!pos.length)return
 const [cmd,file]=pos
 const project=q.project||env.GFLOW_CDP_PROJECT
 const cap=env.GFLOW_CLI_MAX_CREDITS
 const upload=q['upload-only']
 check(['check','projects','status','credits','models','list','download','resume','execute','batch'].includes(cmd),'不支持此操作。运行 --help 查看命令。')
 check(pos.length===1+Number(['resume','execute','batch','download'].includes(cmd)),'请检查命令和参数数量。')
 check(cmd==='download'||q.out===undefined&&!q.hd,'仅 download 支持 --out 和 --hd。')
 check(cmd==='batch'||!upload&&!q.continue,'仅 batch 支持 --upload-only 和 --continue。')
 check(cmd==='execute'||cmd==='batch'||!q.submit,'这个命令不提交生成任务。')
 check(!(upload&&q.submit),'请单选 --submit 或 --upload-only。')
 const limit=q['in-flight']
 check(limit===undefined||cmd==='batch'&&q.submit&&/^[123]$/.test(limit),'仅 batch --submit 支持 --in-flight 1、2 或 3。')
 if(cmd==='download'){
    check(project&&q.out?.trim(),'请指定原项目 --project 和新文件 --out。')
    return {cmd,project,workflow:file,out:path.resolve(q.out),hd:!!q.hd}
 }
 const json=f=>{
    try{return JSON.parse(fs.readFileSync(f,'utf8'))}
    catch{throw Error('无法读取 JSON 文件 '+path.basename(f))}
 }
 if(cmd==='resume'||cmd==='execute'){
    check(cmd==='resume'||q.submit,'execute 会生成一条视频，请加 --submit。')
    const dir=path.resolve(file)
    const rec=json(path.join(dir,cmd==='resume'?'submit.json':'slate.json'))
    check(rec?.project&&(!project||project===rec.project),'请使用原项目的回执和项目 ID。')
    return {cmd,project:rec.project,dir,capped:!!cap}
 }
 if(cmd!=='batch')return {cmd,project}
 const items=json(file),base=path.dirname(path.resolve(file))
 check(Array.isArray(items)&&items.length>=1&&items.length<=150,'需要包含 1 至 150 个镜头的 JSON 数组。')
 check(!(q.submit||upload||q.continue)||project,'请用 --project 指定已打开的项目。')
 const allowed=new Set(['first','last','prompt','out','model','seconds','ratio','scale','count','maxCredits'])
 items.forEach((row,i)=>{
   check(row&&typeof row==='object'&&Object.keys(row).every(k=>allowed.has(k)),'第 '+(i+1)+' 行有未知字段。')
   for(const k of ['first','last','out']){
     check(typeof row[k]==='string'&&row[k].trim(),'第 '+(i+1)+' 行缺少路径 '+k)
     row[k]=path.resolve(base,row[k])
   }
   if(cap)row.maxCredits=cap
 })
 return {cmd:q.submit?'i2v':upload?'upload':'preview',project,items,continue:!!q.continue,inFlight:Number(limit??1)}
}
async function run(){
 const args=toPayload(process.argv.slice(2))
 if(!args){console.log(help);return}
 const info=await dispatch(args,v=>process.stderr.write(JSON.stringify(v)+'\n'))
 await new Promise(resolve=>process.stdout.write(JSON.stringify(info,null,2)+'\n',resolve))
}
if(require.main===module)run().then(()=>process.exit(0),err=>{console.error(safeMsg(err));process.exit(1)})
module.exports={toPayload}
