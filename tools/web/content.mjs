import {execFileSync} from 'node:child_process'
import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'

export const root = fileURLToPath(new URL('../../', import.meta.url))
const path = (...parts) => resolve(root,...parts)
const read = p => JSON.parse(readFileSync(path(p),'utf8'))
const performance = (key, optional) => {
  const p = 'scripts/performance/' + key + '.json'
  return optional && !existsSync(path(p)) ? {} : read(p)
}

// Use the same branch walk and platform names as Studio. Do not ship author
// notes, generation prompts, the asset catalog or a preview build.
function manuscript() {
  const program = [
    'from draft import reading_data',
    'from story_rules import check_text',
    'import json',
    'data=reading_data("web")',
    'for ch in data["chapters"]:',
    '    for node in ch["nodes"]: check_text(node)',
    'data["scenes"]={k:{"bg":s["bg"],"title":s["title"]} for k,s in data["scenes"].items()}',
    'print(json.dumps(data,ensure_ascii=False,separators=(",",":")))'
  ].join('\n')
  return JSON.parse(execFileSync('python3', ['-B','-c',program], {
    cwd:path('studio/server'), maxBuffer:32*1024*1024, encoding:'utf8'
  }))
}

export function getContent({dev=false}={}) {
  const data = manuscript()
  const media = new Set()
  const add = (url) => {
    if (!/^assets\/[\w/-]+\.(?:webp|mp3|mp4)$/.test(url))
      throw new Error('Invalid media reference '+url)
    if(!existsSync(path(url)) || !statSync(path(url)).size) {
      if(!dev) throw new Error('Missing '+url)
      return
    }
    media.add(url)
    return url
  }
  const backgrounds = {}, sprites = {}
  const direction=performance('staging',dev)
  const shots=performance('shots',dev)
  const plates=new Set([
    ...Object.values(data.scenes).map(row=>row.bg),
    ...Object.values(shots.pages||{}).map(row=>row.plate),
    ...Object.values(data.manifest.cutaways).map(row=>row.plate),
    ...Object.values(shots.nodes||{}).flatMap(row=>[row.plate,row.reveal?.from,row.reflection?.plate,row.device?.photo?.plate]), shots.cover
  ])
  // A scene can replace a manuscript expression for a specific context.
  // Only deliver a pose when its effective direction calls for it.
  const directed = new Set(Object.values(shots.nodes||{}).map(s=>s.lcd?.sprite).filter(Boolean))
  for(const group of [direction.scenes,direction.nodes]){
    for(const row of Object.values(group||{})){
      for(const key of [row.bg,row.saleBg,row.inset])if(key)plates.add(key)
    }
  }
  for(const {nodes} of data.chapters)for(const {id,speaker,anchors,stageCast} of nodes){
    const scene=direction.scenes?.[data.sceneByNode[id]]
    const block={...scene,...direction.nodes?.[id]}
    if(block.mode==='empty'||anchors?.cg||shots.nodes?.[id]?.plate)continue
    for(const actor of block.cast||stageCast||[]){
      const mood=block.moods?.[actor]||(speaker===actor&&anchors?.emotion)
      if(mood)directed.add(actor+'_'+(direction.emotions?.[actor]?.[mood]||mood))
    }
  }
  for (const file of readdirSync(path('assets/backgrounds')).filter(f=>f.endsWith('.webp'))) {
    const key=file.slice(0,-5)
    if(plates.has(key))backgrounds[key]=add('assets/backgrounds/'+file)
  }
  for (const {key,webp,eyes,art,status,action} of read('studio/cast/catalog.json').entries) {
    if (status!=='drawn' || /(silent_orb|final_verdict|negative_frame|abyss_cold|dead_air|broken_fan|velvet_echo)$/.test(key)) continue
    if (!key.endsWith('_base') && !directed.has(key)) continue
    sprites[key]={file:add(webp), eyes, action, top:art.bounds[1],bottom:art.bounds[3]}
  }
  for (const [key,{folder,eyes}] of Object.entries(read('docs/prompts/cast-editions.json').supporting.portraits)) {
    // All of the courier's appearances have their own blocking. His model
    // sheet includes an extra takeaway bag that is never in these scenes.
    if(key==='rider_qiang')continue
    sprites[key+'_base']={file:add('assets/characters/'+folder+'/'+key+'_base_v1.webp'),eyes:[eyes[0]+172,eyes[1]+288],top:298,bottom:1823}
  }
  const actions={...read('docs/prompts/neighbor-poses.json'),...read('docs/prompts/moment-poses.json')}
  for(const [key,{file,eyes,top,bottom,gesture,scale,paper}] of Object.entries(actions)){
    if(!directed.has(key)&&!/^(cafe_|film_li_|rider_qiang_)/.test(key))continue
    sprites[key]={file:add(file),eyes,top,bottom,action:{gesture,scale},paper}
  }
  const voice=performance('voice',dev)
  const score=performance('sound',dev)
  const nodes=new Set(data.chapters.flatMap(ch=>ch.nodes.map(n=>n.id)))
  const checkNode=id=>{if(!nodes.has(id.split('#')[0]))throw new Error('Unknown performance cue '+id)}
  for(const group of [direction.nodes,shots.nodes,score.nodes,voice]) Object.keys(group||{}).forEach(checkNode)
  for (const [key,shot] of Object.entries(data.manifest.cutaways)) {
    const m=shot.circled
    if(m&&(![m.x,m.y,m.rx,m.ry,m.angle].every(Number.isFinite)||m.rx<=0||m.ry<=0||
      m.x<m.rx||m.y<m.ry||m.x+m.rx>1920||m.y+m.ry>1080))throw new Error('Invalid marked area '+key)
    if (shot.plate.startsWith('cg_')) backgrounds[shot.plate]=add('assets/cg/'+shot.plate+'.webp')
    else if (!(shot.plate in backgrounds)) throw new Error('Missing background for '+key)
  }
  const allNodes=new Map(data.chapters.flatMap(ch=>ch.nodes.map(n=>[n.id,n])))
  for(const [name,{title,pictures}] of Object.entries(shots.photoSets||{})){
    if(!title||pictures.length!==9||new Set(pictures.map(([id])=>id)).size!==9||
        !Object.values(shots.nodes).some(row=>row.photos===name))
      throw new Error('Check photo sheet '+name)
    for(const [id,caption] of pictures){
      if(!/^cg_[a-z0-9_]+$/.test(id)||!caption||!existsSync(path('assets/cg/'+id+'.webp')))
        throw new Error('Incomplete photo '+id)
      backgrounds[id]=add('assets/cg/'+id+'.webp')
    }
  }
  for(const [id,{reveal,beats,captionWidth,captionSide,pen,device,lcd,enter,sign,tabletop,hand,signal}] of Object.entries(shots.nodes||{})){
    const n=allNodes.get(id)
    if(!n)throw new Error('Missing scene for shot '+id)
    const album=shots.nodes[id].photos
    if(album&&(!shots.photoSets?.[album]||device||n.anchors?.cg||n.desk||n.omni))
      throw new Error('Check photo overlay '+id)
    const {reflection,cards,page,record,leave,detail,screen}=shots.nodes[id]
    if(screen&&!['audit','interference','crt','starport','hangzhou','desk_left','desk_main','declaration','recommend','tablet','card'].includes(screen.kind))
      throw new Error('Invalid screen overlay '+id)
    if(record){
      const deck=data.manifest.cutaways[record.key]?.recording
      const cursor=record.cursor||[]
      if(!deck||!Array.isArray(deck.peaks)||deck.peaks.length<24||
        deck.peaks.some(a=>!Number.isFinite(a)||a<0||a>100)||
        record.labels?.some(t=>!t||t.length>18)||record.voice&&!voice[id]||
        record.view==='list'&&record.labels?.length!==3||
        cursor.some(([t,x],i)=>!(x>=0&&x<=1&&(i?t>cursor[i-1][0]:t===0))))
        throw new Error('Invalid archive display '+id)
    }
    if(page){
      const def=shots.pages?.[page.id]
      const block={...direction.scenes[data.sceneByNode[id]],...direction.nodes[id]}
      const cast=block.cast||n.stageCast||[]
      if(!def||!backgrounds[def.plate]||!block.inset||block.mode!=='remote'||cast.length!==1||
        def.lines.length!==3||def.lines.some(t=>!t||Array.from(t).length>14)||
        page.turnAt!=null&&!(page.turnAt>0&&page.turnAt<10)||
        [page.openAfter,page.lift].some(t=>typeof t==='string'&&(!t||!n.text.includes(t))))
        throw new Error('Invalid inset book '+id)
    }
    if(reflection){
      const [x,y,w,h]=reflection.rect
      if(!(backgrounds[reflection.plate]&&w>0&&w===h*16/9&&x>=0&&y>=0&&x+w<=1920&&y+h<=1080&&
        reflection.opacity>0&&reflection.opacity<=1))throw new Error('Invalid photo reflection '+id)
    }
    if(cards&&!(cards.cx>=612&&cards.cx<=1308&&cards.y>0&&cards.size>0&&cards.y+cards.size*496<740&&
       (cards.drop===undefined||cards.drop>0&&beats?.length)))
      throw new Error('Invalid fridge layout '+id)
    if(reveal?.timer&&!(reveal.timer>0&&reveal.timer<=10&&beats?.length))throw new Error('Invalid photo timer '+id)
    if(reveal?.sleep){
      const {ends,off,rect:[x,y,w,h]}=reveal.sleep
      if(ends.length!==shots.lights.length||new Set(ends.map(pair=>pair[0])).size!==ends.length||
        ends.some(([a,t],i)=>!shots.lights.includes(a)||!(t>(ends[i-1]?.[1]||0)&&t<off))||
        !(x>=0&&y>=0&&w>0&&h>0&&x+w<=1920&&y+h<=1080&&beats?.length))
        throw new Error('Invalid power sequence '+id)
    }
    if(hand!=null&&!(hand>=460&&hand<=685))throw new Error('Invalid gesture line '+id)
    if(signal){
      const ids=signal.lights,mark=signal.after
      if(!ids?.length||ids.some(a=>!shots.lights.includes(a))||new Set(ids).size!==ids.length||
         mark!=null&&(!mark||!n.text.includes(mark)||n.text.indexOf(mark)!==n.text.lastIndexOf(mark)||
           enter&&n.text.indexOf(mark)+mark.length>n.text.indexOf(enter.after)))
        throw new Error('Invalid permission signal '+id)
    }
    if(sign||enter||leave||tabletop||detail){
      const b={...direction.scenes[data.sceneByNode[id]],...direction.nodes[id]}
      const cast=b.cast||n.stageCast||[]
      if(b.portrait||b.mode==='empty'||n.anchors?.cg||shots.nodes[id].plate||
        [sign?.actor,tabletop?.actor,detail?.actor].some(a=>a&&!cast.includes(a))||
        [enter,leave].some(cue=>cue&&(!cue.after||!cue.actors?.length||cue.actors.some(a=>!cast.includes(a))||
          new Set(cue.actors).size!==cue.actors.length))||
        enter&&leave&&n.text.indexOf(leave.after)<n.text.indexOf(enter.after)+enter.after.length)
        throw new Error('Invalid cast detail '+id)
      for(const mark of [enter?.after,enter?.knockAfter,enter?.outAfter,leave?.after,sign?.after,sign?.erase?.after]){
        if(mark!=null&&(!mark||!n.text.includes(mark)||n.text.indexOf(mark)!==n.text.lastIndexOf(mark)))
          throw new Error('Ambiguous cast marker '+id+' '+mark)
      }
      if(enter?.knockAfter || enter?.outAfter){
        const end=word=>word?n.text.indexOf(word)+word.length:0
        if(!n.omni?.device || end(enter.knockAfter)>=end(enter.outAfter||enter.after) ||
          end(enter.outAfter)>end(enter.after))throw new Error('Check the light, screen exit and arrival '+id)
      }
      if(enter?.seats && (enter.seats.some(a=>!n.omni?.away?.includes(a))||
        !enter.actors.every(a=>enter.seats.includes(a))||new Set(enter.seats).size!==enter.seats.length))
        throw new Error('Check the incoming seats on the device '+id)
      for(const [previous,people] of Object.entries(enter?.seatedFrom||{})){
        const p=allNodes.get(previous),prev={...direction.scenes[data.sceneByNode[previous]],...direction.nodes[previous]}
        if(p?.next!==id||!people.length||prev.mode==='remote'||!people.every(a=>enter.actors.includes(a)&&
          (prev.cast||p.stageCast||[]).includes(a))||new Set(people).size!==people.length)
          throw new Error('Check the shared cast coming from '+previous+' to '+id)
      }
      if(detail){
        const pose=sprites[detail.actor+'_'+b.moods?.[detail.actor]]
        const [x,y]=detail.point
        if(!pose?.action||!(x>0&&x<1368&&y>pose.eyes[1]&&y<pose.bottom))
          throw new Error('Check the gesture in '+id)
      }
      if(sign){
        const {actor,lines,sketch}=sign
        const pose=sprites[actor+'_'+b.moods?.[actor]]
        if(pose?.paper?.length!==4||pose.paper.some(p=>p.length!==2||!p.every(Number.isFinite))||
          (!lines.length&&!sketch)||lines.some(t=>!t)||lines.length>3||sketch&&sketch!=='rain')
          throw new Error('Invalid paper or lettering '+id)
      }
      if(tabletop&&(tabletop.tips.length!==2||tabletop.tips.some(p=>!p.every(Number.isFinite))))
        throw new Error('Missing contact points '+id)
    }
    if(lcd){
      const {sprite,box,crown}=lcd
      const [x,y,w,h]=box
      if(!sprites[sprite]||!box.every(Number.isFinite)||x<0||y<0||w<1||h<1||
        x+w>1368||y+h>1824||y+h>=sprites[sprite].eyes[1]||
        (crown&&(!n.text.includes(crown[3])||!crown[3]||crown[2]<=0)))
        throw new Error('Invalid monitor detail '+id)
    }
    if(device?.photo||device?.view==='attachment'){
      const {plate,crop=[]}=device.photo||{}
      const [x,y,w]=crop
      if(device.view!=='attachment'||!backgrounds[plate]||!/^bg_/.test(plate)||
        crop.length!==3||!crop.every(Number.isFinite)||w<=0||x<0||y<0||x+w>1920||y+w>1080||
        device.entries?.length!==1)throw new Error('Invalid phone attachment '+id)
    }
    if(captionWidth!=null&&!(captionWidth>=700&&captionWidth<=1642))throw new Error('Invalid caption width '+id)
    if(captionSide!=null&&(captionSide!=='right'||!captionWidth))throw new Error('Invalid caption side '+id)
    if(pen){
      const m=data.manifest.cutaways[n.anchors?.cg]?.circled
      if(!m||('writeAfter' in pen&&!m.text))throw new Error('Missing marked area '+id)
      for(const after of [pen.circleAfter,pen.writeAfter]){
        if(after==null||after===false)continue
        if(!after||!n.text.includes(after)||n.text.indexOf(after)!==n.text.lastIndexOf(after))
          throw new Error('Invalid pen cue '+id)
      }
    }
    if(beats){
      let last=-1,seconds=-1
      for(const [mark,at] of beats){
        const i=n.text.indexOf(mark)
        if(!mark||i<=last||n.text.lastIndexOf(mark)!==i||!Number.isFinite(at)||at<=seconds||at<0)
          throw new Error('Invalid stage beat '+id+' '+mark)
        last=i
        seconds=at
      }
    }
    if(!reveal)continue
    const {from,after,rise}=reveal
    const room=/^bg_\w+$/.test(from)&&backgrounds[from]&&!rise
    if(!after||!n.text.includes(after)||n.text.indexOf(after)!==n.text.lastIndexOf(after)||
       !(room||/^cg_\w+$/.test(from)&&(n?.anchors?.cg||!rise&&Object.values(data.manifest.cutaways).some(c=>c.plate===from))))
      throw new Error('Invalid art reveal '+id)
    if(rise&&(!(rise.letters>0&&rise.distance>0)||
       ![rise.rim,rise.outline].every(p=>p.length>=3&&p.every(([x,y])=>x>=0&&x<=1920&&y>=0&&y<=1080))))
      throw new Error('Invalid layered reveal '+id)
    if(!room)backgrounds[from]=add('assets/cg/'+from+'.webp')
  }
  if(!backgrounds[shots.cover]) backgrounds[shots.cover]=add('assets/cg/'+shots.cover+'.webp')
  for (const name of new Set(Object.values(voice))) add('assets/audio/voice/'+name+'.mp3')
  for(const group of [score.backgrounds,score.scenes,score.nodes]){
    for(const [id,cue] of Object.entries(group)){
      if(cue.ambGain!==undefined&&!(Number.isFinite(cue.ambGain)&&cue.ambGain>0&&cue.ambGain<=1))
        throw new Error('Invalid ambience level '+id)
    }
  }
  for (const id of [...Object.keys(score.music||{}),...(score.ambience||[]),...(score.effects||[])]) {
    add('assets/audio/'+id.split('_')[0]+'/'+id+'.mp3')
  }
  for(const key of new Set(Object.values(shots.nodes||{}).map(s=>s.video).filter(Boolean)))add('assets/videos/'+key+'.mp4')
  if(!dev) {
    for(const scene of Object.values(data.scenes)) if(!backgrounds[scene.bg])throw new Error('Missing plate '+scene.bg)
    for(const row of [...Object.values(direction.nodes),...Object.values(direction.scenes)]) {
      for(const bg of [row.bg,row.saleBg,row.inset])if(bg&&!backgrounds[bg])throw new Error('Missing alternate plate '+bg)
    }
    for(const ch of data.chapters)for(const n of ch.nodes){
      if(n.anchors?.cg&&!data.manifest.cutaways[n.anchors.cg])throw new Error('Missing cutaway '+n.id)
    }
    for(const [key,cue] of Object.entries(shots.nodes)){
      if(cue.plate&&!backgrounds[cue.plate])throw new Error('Missing insert '+key)
      if(cue.foreground){
        const {key:id,scale,edge}=cue.foreground
        if(!data.manifest.cutaways[id]?.inscription?.text||!(scale>0)||edge.length<3||
          !edge.every(([x,y])=>x>=0&&x<=1920&&y>=0&&y<=1080))throw new Error('Invalid foreground '+key)
      }
    }
  }
  return {game:{...data,backgrounds,sprites,direction,voice,score,shots},media}
}
