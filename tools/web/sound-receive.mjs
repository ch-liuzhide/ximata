// Receive *only* the Sound plugin's original WAV and paired latent file for
// a single cue. The short-lived links never enter the asset manifest or log.
import {resolve} from 'node:path'
import {statSync,writeFileSync,readFileSync,existsSync} from 'node:fs'
import {createInterface} from 'node:readline'
import {root} from './content.mjs'
import assert from 'node:assert/strict'

const dir=resolve(root,'.raw_assets/web-sound')
const tty=process.stdin.isTTY
if(tty)process.stdin.setRawMode(true)
const reader=createInterface({input:process.stdin,terminal:false})
console.log('Waiting for generated sound pair')
try{
  for await(const line of reader){
    const pair=JSON.parse(line)
    assert(Array.isArray(pair)&&pair.length===2)
    const names=pair.map(file=>file.name).sort()
    assert(/^music-[\d.]+s-[0-9a-f]+\.dat$/.test(names[0])&&names[1]===names[0].replace('.dat','.wav'))
    const materials=[]
    for(const {name,link,size} of pair){
      const url=new URL(link)
      assert(url.protocol==='https:'&&url.hostname.endsWith('.oaiusercontent.com')&&!url.port&&!url.username&&!url.password)
      assert(Number.isSafeInteger(size)&&size>0&&size<=40*1024*1024)
      const res=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(75000)})
      if(!res.ok)throw Error('Download failed (HTTP '+res.status+')')
      const b=Buffer.from(await res.arrayBuffer())
      assert(b.length===size,'Wrong length for '+name)
      if(name.endsWith('.wav'))assert(b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WAVE')
      const path=resolve(dir,name)
      if(existsSync(path))assert(statSync(path).size===size&&b.equals(readFileSync(path)),name+' already exists')
      else materials.push({path,b})
    }
    for(const {path,b} of materials)writeFileSync(path,b,{flag:'wx'})
    console.log(names.join(' '))
    break
  }
}finally{
  reader.close()
  if(tty)process.stdin.setRawMode(false)
  process.stdin.pause()
}
