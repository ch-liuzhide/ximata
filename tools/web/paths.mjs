// Exercise the shipped VM. These are deterministic engineering cases, separate
// from player sessions. A route is always entered from day one with legal picks.
import {buildSync} from 'esbuild'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {getContent,root} from './content.mjs'
import assert from 'node:assert/strict'

export function compile(source,platform='node'){
  const built=buildSync({stdin:{contents:source,resolveDir:root,loader:'ts'},
    bundle:true,write:false,format:'esm',target:'es2022',platform})
  return built.outputFiles[0].text
}
export const engine=await import('data:text/javascript;base64,'+Buffer.from(compile(
  "export * from './src/core/story.ts';export * from './src/core/frame.ts';export * from './src/core/saves.ts';" +
  "export {character, displayPlace, thought} from './src/ui/screen.ts'"
)).toString('base64'))
const {Story,Saves,resolveFrame,currentFrame,imagesFor}=engine

// Each sequence was replayed from the first page in Studio. Keep page
// counts beside those results, separate from the historical player reports.
export function routes(){
  const report=readFileSync(resolve(root,'docs/plans/54-routes.md'),'utf8')
  const tests=[]
  for(const row of report.split('\n').filter(s=>s.includes('<a id="run-'))){
    const m=/id="run-([^"]+)".*?\| (\d+) \/ (\d+) \| `([\w-]+)` `([\w-]+)` \| `([a-f0-9]{12}-([123]+))`/.exec(row)
    assert(m,row)
    const [,label,count,pages,end,last,code,picks]=m
    assert.equal(Number(count),picks.length,label)
    tests.push({label,count:+count,pages:+pages,end,last,picks,code})
  }
  assert.equal(tests.length,90)
  assert.equal(new Set(tests.map(t=>t.label)).size,tests.length)
  return tests
}
export function simulate(game,picks,visit,choose){
  const s=new Story(game)
  const trace=new Set()
  let step=0
  while(true){
    const {key}=s.current
    assert(!trace.has(key),'cycle at '+key);trace.add(key)
    const options=s.options
    visit?.(s,options)
    if(s.node.endingId){
      assert(step>=picks.length,'unused picks at '+key)
      return s
    }
    const i=options.length?(step<picks.length ? Number(picks[step])-1:choose?.(s,options)):undefined
    if(options.length){
      assert(i>=0&&i<options.length&&!options[i].lock,'unavailable choice '+i+' at '+key+' after '+picks.slice(0,step))
      step++
    }
    assert(s.step(i),'cannot advance '+key)
  }
}

// The day 19 invitation can be reconsidered inside every pair. Only the
// invited character's own history and answers carry into her relationship.
export function invitations(game,visit){
  const cast=['chatgpt','claude','gemini','deepseek','grok','qwen','doubao']
  const seats=[[1,1],[1,2],[2,1],[1,3],[2,2],[3,1],[2,3]]
  const nodes=new Map(game.chapters.flatMap(c=>c.nodes.map(n=>[n.id,n])))
  let total=0
  for(const [i,seat] of seats.entries()){
    const from='c0'+(i+3)+'_d19_'
    function run(j,relation,cancel=0,low=false){
      const heroine=cast[j],to='c0'+(j+3)+'_d19_',target='flag_d19_to_0'+(j+3)
      const changed=i!==j
      let affection,met=false
      const story=simulate(game,'',(s,options)=>{
        const id=s.current.key
        if(id===from+'menu')affection=s.state.affection[heroine]
        if(id===to+'yes')assert.equal(s.state.affection[heroine],affection+2,id)
        if(id===to+'return'+relation)assert.equal(s.state.affection[heroine],affection+(relation===1?5:4),id)
        visit?.(s,options)
      },(s,options)=>{
        const id=s.node.id,rows=s.node.choices??s.node.promptChallenge.tags
        if(id==='c02_n227')return seat[0]-1
        if(id==='c02_n'+(227+seat[0]))return seat[1]-1
        if(id==='c01_n210'||id==='c02_n222')return 0
        if(id===from+'menu')return changed||cancel?1:0
        const match=row=>row.effects?.flags?.includes(target)
        if(id===from+'think')return cancel?cancel-1:rows.findIndex(row=>nodes.get(row.next).choices.some(match))
        if(id.startsWith(from+'pair'))return cancel?2:rows.findIndex(match)
        if(id===to+'play')return relation-1
        if(rows.some(row=>row.condition?.minAffection)){
          assert(!met&&id.startsWith(to.slice(0,4)),id)
          assert.equal(!!options[0].lock,low,id+' via '+from)
          assert(!options[1].lock)
          met=true
          return relation-1
        }
        const legal=rows.map((_,i)=>i).filter(i=>!options[i].lock&&!options[i].next.startsWith('c10_'))
        const score=i=>(rows[i].effects?.affection?.[heroine]??0)*(low?-1:1)
        return legal.reduce((a,b)=>score(b)>score(a)?b:a)
      })
      const ids=new Set(story.pages.map(p=>p.key))
      assert(met&&ids.has(from+'menu'))
      assert.equal(ids.has(from+'stay'),!changed)
      for(const suffix of ['finish','answer','bye'])assert.equal(ids.has(from+suffix),changed,from+suffix)
      for(const suffix of ['invite','yes','play','return'+relation,'remember'+relation])
        assert.equal(ids.has(to+suffix),changed,to+suffix)
      assert(!ids.has(to+'remember'+(3-relation)))
      assert.equal(story.state.flags.includes('flag_d19_changed'),changed)
      assert.equal(story.state.flags.filter(k=>k.startsWith('flag_d19_to_')).length,Number(changed))
      assert(story.node.endingId.startsWith((relation===1?'TE-':'FE-')+heroine),story.node.id)
      total++
    }
    for(let j=0;j<cast.length;j++){
      for(const relation of [1,2])run(j,relation)
      run(j,2,0,true)
    }
    for(const pair of [1,2,3])run(i,2,pair)
  }
  return total
}

export function fixtures(game,onTerminal) {
  const samples=new Map(),frames=new Map(),menus=new Map()
  const unique=(key,story,f)=>{
    if(!key||samples.has(key))return
    const {day,place,text}=story.current
    samples.set(key,{mark:story.mark(),plate:f.plate,day,place,text})
    frames.set(key,f)
  }
  function collect(s,options){
    const {key}=s.current
    if(s.node.endingId)onTerminal?.(s)
    if(options.length){
      const signature=options.map(o=>o.lock||'').join(',')
      const view=key+'|'+signature
      if(!menus.has(view))menus.set(view,{
        options,desk:!!s.node.desk||!!s.node.omni,node:s.node.id,prefix:s.mark().choices
      })
    }
    if(samples.has(key)&&!game.shots.nodes[key]?.hold&&!game.shots.nodes[key]?.enter?.seatedFrom&&!game.direction.nodes[key]?.saleCg)return
    const f=currentFrame(s)
    unique(key,s,f)
    unique(f.cg,s,f)
    unique(f.plate,s,f)
    unique(s.node.endingId,s,f)
    if(f.shot.hold||f.shot.enter?.seatedFrom)unique(key+'/'+s.previous.id,s,f)
    if(options.length)unique('choice',s,f)
    if(options.some(o=>o.lock))unique('locked',s,f)
    if(s.node.promptChallenge&&!s.reply)unique('prompt',s,f)
    if(s.reply)unique('reply',s,f)
    if(f.voice)unique('voice',s,f)
    if(f.desk)unique('desk',s,f)
    if(s.node.think)unique('think',s,f)
    if(f.actors.length)unique('cast-'+f.actors.length,s,f)
    if(f.blocking.mode==='remote')unique('remote',s,f)
  }
  const paths=routes()
  for(const test of paths){
    const s=simulate(game,test.picks,collect)
    assert.equal(s.node.endingId,test.end,test.label)
    assert.equal(s.node.id,test.last,test.label)
    assert.equal(s.pages.length,test.pages,test.label)
  }
  // The rarer intersections need compatible choices in all three acts.
  // Each case must witness the named page via the unmodified public VM.
  const branches={
    c04_n551_hand:'13132232321111321311122121312121221311311111221212111221211111112121222112122132',
    c04_n555:'1112111112211132332212113122122112122212311222132211112212121121111212111213',
    c06_n816_poem:'212311222212223133121222221111212211211131111121321121221132111221112122222121111111121',
    c07_te_ind06_poem:'1233123112211212131212213212121131112222211111222212222121212121112111222221222121111',
    c08_fst_04_poem:'2311211212122212312111221311111111321213121223122111213221112211313221221211111131',
    c09_n640_boxes:'1121222222211111121122122111121121112122121212311111221211212111211111111111112211111',
    c10_end1_01:'223222322212221213112112212221233233113111213121211111212122211121211111211'
  }
  for(const [key,picks] of Object.entries(branches)){
    assert(simulate(game,picks,collect).pages.some(p=>p.key===key),key)
  }
  const invitationPaths=invitations(game,collect)
  return {samples,frames,menus,collect,paths,invitationPaths}
}

// Collect the legal walks already made during the content audit. Reduce them
// to a deterministic set that still reads every page and clicks every button
// shown as available in these walks. Locked answers do not count as clicks.
export function coverage(game,trials=700){
  const candidates=[],expected=new Set(),seen=new Set(),clicked=new Set()
  const suite=fixtures(game,s=>{
    const mark=s.mark()
    if(seen.has(mark.choices))return
    seen.add(mark.choices)
    const tags=[]
    for(const p of s.pages){
      tags.push(p.key)
      if(p.selection){
        const tag=p.key+'@'+mark.choices[p.choiceCount]
        clicked.add(tag)
        tags.push(tag)
      }
    }
    candidates.push({mark,tags})
  })
  explore(game,suite,trials)
  for(const chapter of game.chapters)for(const n of chapter.nodes){
    expected.add(n.id)
    for(const tag of n.promptChallenge?.tags||[])expected.add(n.id+'#'+tag.tagId)
  }
  const pages=expected.size
  // A rare menu can occur only once in the sample. Replay its actual prefix
  // for each untried, unlocked button, then finish with legal choices.
  for(const {node,options,prefix} of suite.menus.values()){
    options.forEach((o,i)=>{
      if(o.lock)return
      const tag=node+'@'+(i+1)
      expected.add(tag)
      if(!clicked.has(tag)){
        simulate(game,prefix+(i+1),suite.collect,(_,rows)=>rows.findIndex(row=>!row.lock))
        assert(clicked.has(tag),'unconfirmed button '+tag)
      }
    })
  }
  const buttons=expected.size-pages
  const remaining=new Set(expected),plan=[]
  const freq=new Map()
  for(const {tags} of candidates)for(const id of tags)freq.set(id,(freq.get(id)||0)+1)
  while(remaining.size){
    let best,score=0
    for(const c of candidates){
      let weight=0
      for(const id of c.tags)if(remaining.has(id))weight+=1/freq.get(id)
      if(weight>score){best=c;score=weight}
    }
    assert(best,'no legal case for '+[...remaining].slice(0,6).join(' '))
    plan.push(best.mark)
    for(const id of best.tags)remaining.delete(id)
  }
  return {suite,plan,pages,buttons,expected}
}

export function explore(game,suite,amount=600){
  let seed=1704
  const draw=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
  const visited=new Map(),endings=new Map(),last=new Set()
  for(let j=0;j<amount;j++){
    let prefix=''
    if(j%3===1){
      const {picks}=suite.paths[draw(suite.paths.length)]
      prefix=picks.slice(0,draw(picks.length))
    }
    const s=simulate(game,prefix,suite.collect,(s,choices)=>{
      const ready=choices.map((o,i)=>({o,i})).filter(({o})=>!o.lock)
      assert(ready.length,s.current.key)
      const key=s.current.key
      const counts=visited.get(key)||[0,0,0]
      const min=Math.min(...ready.map(({i})=>counts[i]))
      const priority=j%5?ready.filter(({i})=>counts[i]===min):ready
      const {i}=priority[draw(priority.length)]
      counts[i]++;visited.set(key,counts)
      return i
    })
    const id=s.node.endingId
    endings.set(id,(endings.get(id)||0)+1)
    last.add(s.node.id)
  }
  return {endings,last}
}

export function prove(game,suite){
  const {samples,menus}=suite
  const locks=new Set()
  for(const [key,row] of menus){
    assert(row.options.length>=1&&row.options.length<=3,key)
    assert(row.options.some(o=>!o.lock),'all locked at '+key)
    for(const o of row.options)if(o.lock)locks.add(o.lock)
  }
  const used={pictures:new Set(),music:new Set(),ambience:new Set(),effects:new Set(),scenes:new Set()}
  const nodes=game.chapters.flatMap(ch=>ch.nodes)
  const ids=new Set(nodes.map(n=>n.id))
  const endings=new Set(),last=new Set()
  const unvisited=[]
  for(const node of nodes){
    if(!samples.has(node.id))unvisited.push(node.id)
    else {
      const slot=samples.get(node.id)
      assert(slot.day&&slot.place,'missing time or location at '+node.id)
    }
    if(node.endingId){
      assert(samples.has(node.id),'terminal not reached '+node.id)
      endings.add(node.endingId);last.add(node.id)
    }
    const hold=game.shots.nodes[node.id]?.hold
    for(const tag of node.promptChallenge?.tags||[])assert(ids.has(tag.next))
    for(const flags of [[],[game.shots.rentalFlag]]){
      const f=resolveFrame(game,node,flags)
      assert(game.backgrounds[f.plate],node.id+' plate '+f.plate)
      if(!hold)assert.equal(f.cg,(flags.length&&f.blocking.saleCg)||node.anchors?.cg,node.id)
      if(f.cg)assert(!f.actors.length&&!f.desk,node.id)
      for(const file of imagesFor(game,f))used.pictures.add(file)
      used.scenes.add(f.scene)
      const {music,ambience,sfx,layer}=f.sound
      assert.equal(sfx,game.score.nodes[node.id]?.sfx??node.anchors?.sfx??
        game.score.scenes[f.scene]?.sfx??game.score.backgrounds[f.room]?.sfx,node.id+' sound')
      if(music){assert(game.score.music[music],music);used.music.add(music)}
      if(ambience){assert(game.score.ambience.includes(ambience),ambience);used.ambience.add(ambience)}
      for(const fx of [sfx,layer])if(fx){assert(game.score.effects.includes(fx),fx);used.effects.add(fx)}
    }
  }
  // Each recording and its answer must carry the same audible detail.
  for(const [branch,take] of [['l','sfx_bass_open'],['f','sfx_bass_slap']]){
    for(const tail of ['1','_back']){
      const id='c07_'+branch+'28_mkb'+tail
      const shot=resolveFrame(game,nodes.find(n=>n.id===id),[])
      assert.equal(shot.sound.sfx,take,id)
      assert.equal(game.score.nodes[id].sfx,take,id+' replay')
      if(tail==='_back')assert.equal(shot.sound.layer,'sfx_count_in')
    }
  }
  assert.equal(endings.size,Object.keys(game.manifest.endings).length)
  const cases=[...endings,...last,...Object.keys(game.manifest.cutaways),'locked','prompt','reply']
  const missing=cases.filter(k=>!samples.has(k))
  assert(!missing.length,'no witness '+missing.join(', '))
  let restored=0
  for(const key of new Set(cases)){
    const slot=samples.get(key)
    const before=Story.restore(game,slot.mark)
    const after=Story.restore(game,before.mark())
    assert.deepEqual(before.state,after.state)
    assert.deepEqual(before.options,after.options)
    assert.equal(currentFrame(before).plate,slot.plate,key)
    assert.equal(after.current.text,slot.text)
    const mark=after.mark()
    assert.throws(()=>Story.restore(game,{...mark,version:'foreign'}))
    assert.throws(()=>Story.restore(game,{...mark,choices:mark.choices+'1'}))
    assert.throws(()=>Story.restore(game,{...mark,id:'missing'}))
    restored++
  }
  const held=[...samples.keys()].filter(k=>k.startsWith('c04_n562/'))
  assert.equal(held.length,2,'both hand positions')
  const plates=new Set(held.map(k=>currentFrame(Story.restore(game,samples.get(k).mark)).cg))
  assert.deepEqual(plates,new Set(['cg_claude_signed_invite','cg_claude_six_characters']))
  const lock=Story.restore(game,samples.get('locked').mark)
  const state=JSON.stringify(lock.state)
  assert(!lock.step(lock.options.findIndex(o=>o.lock)))
  assert(!lock.step(3));assert(!lock.step(-1))
  assert.equal(JSON.stringify(lock.state),state)
  const storage=new Map()
  const bridge={getStorage:k=>storage.get(k),setStorage:(k,v)=>storage.set(k,v)}
  const saves=new Saves(game,bridge)
  const start=samples.get('reply')
  assert(saves.put(1,Story.restore(game,start.mark),start.plate))
  const notice=samples.get('c01_n095_1')
  assert(saves.put(2,Story.restore(game,notice.mark),notice.plate))
  // Old previews must pick up the current names, including prompt replies.
  for(const [key,data] of storage)storage.set(key,JSON.stringify({...JSON.parse(data),text:'旧存档摘要'}))
  const original=new Map(storage)
  const reloaded=new Saves(game,bridge)
  assert.equal(reloaded.slots[1].text,start.text)
  assert.equal(reloaded.slots[2].text,notice.text)
  assert(reloaded.slots[2].text.includes(game.manifest.characters.dario.displayName))
  for(const i of [1,2])assert.deepEqual(reloaded.slots[i].mark,saves.slots[i].mark)
  assert.deepEqual(storage,original)
  assert(new Saves(game,{getStorage:()=>'{',setStorage(){throw Error('denied')}}).put(1,lock,'')===false)
  return {script:game.manifest.version,priorPaths:suite.paths.length,invitationPaths:suite.invitationPaths,
    nodes:nodes.length,visited:nodes.length-unvisited.length,
    unreached:unvisited.length,scenes:used.scenes.size,terminals:last.size,endings:endings.size,restored,
    art:Object.keys(game.manifest.cutaways).length,menuVariants:menus.size,lockTexts:locks.size,
    used:[...Object.entries(used)].map(([k,v])=>k+' '+v.size)}
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){
  const {game}=getContent()
  if(process.argv[2]==='--coverage'){
    const {plan,pages,buttons}=coverage(game)
    console.log({pages,buttons,paths:plan.length,inputs:plan.reduce((n,b)=>n+1+b.page,0)})
    process.exit(0)
  }
  const suite=fixtures(game)
  const trials=Number(process.argv[2]||700)
  const counts=explore(game,suite,trials)
  console.log('automated paths',trials,[...counts.endings.keys()].sort().join(' '),counts.last.size)
  console.log('missing illustrations',Object.keys(game.manifest.cutaways).filter(k=>!suite.samples.has(k)))
  console.log('missing terminals',game.chapters.flatMap(c=>c.nodes.filter(n=>n.endingId&&!suite.samples.has(n.id)).map(n=>n.id)))
  const summary=prove(game,suite)
  console.log(summary)
  assert.equal(summary.unreached,0,'unreached pages')
}
