import {execFileSync} from 'node:child_process'
import {copyFileSync,mkdirSync,statSync} from 'node:fs'
import {dirname,resolve} from 'node:path'
import assert from 'node:assert/strict'

/** The game only requests a short interval of some approved clips. Keep the
 * preceding IDR and original frames. No seeking into the full reel on the web. */
function nearestStart(file,min){
  if(!min)return 0
  const metadata=execFileSync('ffprobe',['-v','error','-skip_frame','nokey','-select_streams','v:0',
    '-show_entries','frame=pts_time','-of','json',file],{encoding:'utf8'})
  const frames=JSON.parse(metadata).frames.map(f=>Number(f.pts_time))
  return Math.max(0,...frames.filter(t=>t<min-.01))
}

export function planMedia(content,root,resolveFrame){
  const {game,media}=content
  const plates=new Set([game.shots.cover,...Object.values(game.manifest.cutaways).map(s=>s.plate)])
  for(const {nodes} of game.chapters)for(const n of nodes){
    for(const flags of [[],[game.shots.rentalFlag]]){
      const f=resolveFrame(game,n,flags)
      plates.add(f.plate)
      if(f.shot.reveal)plates.add(f.shot.reveal.from)
      if(f.shot.device?.photo)plates.add(f.shot.device.photo.plate)
      if(f.shot.reflection)plates.add(f.shot.reflection.plate)
      if(f.shot.page)plates.add(game.shots.pages[f.shot.page.id].plate)
      if(f.shot.photos)for(const [id] of game.shots.photoSets[f.shot.photos].pictures)plates.add(id)
      if(f.cg)plates.add(f.room)
      if(f.blocking.inset)plates.add(f.blocking.inset)
    }
  }
  for(const [key,file] of Object.entries(game.backgrounds)){
    if(plates.has(key))continue
    media.delete(file)
    delete game.backgrounds[key]
  }
  const offsets=new Map()
  const shots=Object.values(game.shots.nodes).filter(s=>s.video)
  for(const id of new Set(shots.map(s=>s.video))){
    const group=shots.filter(s=>s.video===id)
    const path='assets/videos/'+id+'.mp4'
    const from=Math.min(...group.map(s=>s.from||0))
    const offset=nearestStart(resolve(root,path),from)
    if(!offset)continue
    offsets.set(path,offset)
    for(const s of group){
      s.from=Number((s.from-offset).toFixed(6))
      if(s.to!=null)s.to=Number((s.to-offset).toFixed(6))
    }
  }
  return offsets
}

export function packageMedia(files,offsets,root,out){
  let saved=0
  for(const file of files){
    const src=resolve(root,file),dest=resolve(out,file)
    mkdirSync(dirname(dest),{recursive:true})
    if(!offsets.has(file)){copyFileSync(src,dest);continue}
    const at=String(offsets.get(file))
    execFileSync('ffmpeg',['-v','error','-nostdin','-y','-ss',at,'-i',src,'-map','0:v:0','-an','-c:v','copy',
      '-map_metadata','-1','-movflags','+faststart',dest])
    // Compare every decoded frame. A timestamp issue or a broken GOP must
    // fail the build even when a browser can still play the resulting MP4.
    const hashes=(path,start=[])=>execFileSync('ffmpeg',['-v','error','-nostdin',...start,'-i',path,
      '-an','-f','framemd5','-'],{encoding:'utf8'}).split('\n').filter(x=>/^\d/.test(x)).map(x=>x.split(',').at(-1).trim())
    const original=hashes(src,['-ss',at])
    assert(original.length>0)
    assert.deepEqual(hashes(dest),original,file+' frame mismatch')
    saved+=statSync(src).size-statSync(dest).size
    console.log(file,'lossless remux from',at,'s ·',original.length,'frames verified')
  }
  if(saved)console.log('Removed unused clip prefix · '+(saved/1e6).toFixed(2)+' MB')
}
