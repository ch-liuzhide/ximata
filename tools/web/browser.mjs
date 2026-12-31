// Exercise the production entry and real inputs, without a debug API in the game.
// All starting slots have been reached by walking the public story VM from day 1.
import runtime from 'playwright-core'
import {mkdirSync,existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {preview} from 'vite'
import {getContent,root} from './content.mjs'
import {fixtures,explore,engine,coverage} from './paths.mjs'
const target=process.argv.find(s=>s.startsWith('--browser='))?.slice(10)??'chrome'
assert(['chrome','webkit','firefox'].includes(target),'--browser=chrome, webkit or firefox')
const {game}=getContent()
const only=process.argv.find(s=>s.startsWith('--only='))?.slice(7)
const jobs=Number(process.argv.find(s=>s.startsWith('--jobs='))?.slice(7)??1)
assert(Number.isInteger(jobs)&&jobs>=1&&jobs<=4,'--jobs must be between 1 and 4')
const audit=only==='coverage'?coverage(game):undefined
const tests=audit?.suite||fixtures(game)
if(!audit)explore(game,tests,700)
const {samples}=tests
const prefix='ximata.story.'+game.manifest.version+'.'
const prefs='ximata.preferences'
const out=resolve(root,process.argv.find(s=>s.startsWith('--dist='))?.slice(7)??'dist/game')
const proof=process.argv.includes('--proof')&&resolve(root,'dist/web-proof')
if(proof)mkdirSync(proof,{recursive:true})
const local=pathToFileURL(resolve(out,'index.html')).href
assert(existsSync(resolve(out,'index.html')),'run npm run build:web first')
const base='/games/1704/'
const server=await preview({base,root,configFile:false,logLevel:'error',publicDir:false,build:{outDir:out},
  preview:{host:'127.0.0.1',port:0,open:false}})
const site='http://127.0.0.1:'+server.httpServer.address().port+base
const browser=target==='chrome'?await runtime.chromium.launch({channel:'chrome',headless:true})
  :await runtime[target].launch({headless:true})
const issues=[]
const still={speed:100,motion:false,muted:true,autoDelay:0}
const button=key=>'#controls [data-key="'+key+'"]'
const paint=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
const save=(p,id='0')=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),prefix+id)
const pref=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),prefs)
const waitKey=(p,key)=>p.waitForSelector(button(key),{state:'attached'})
const expectPage=(p,id)=>p.waitForFunction(([key,id])=>JSON.parse(localStorage.getItem(key)||'null')?.mark?.id===id,[prefix+'0',id])
const findKeys=p=>p.evaluate(()=>[...document.querySelectorAll('#controls button')].map(x=>x.dataset.key))
const key=async(p,k)=>{await p.keyboard.press(k);await paint(p)}
const act=async(p,k)=>{
  await waitKey(p,k)
  const status=await p.evaluate(sel=>{
    const items=document.querySelectorAll(sel)
    if(items.length!==1||items[0].disabled)return false
    items[0].click()
    return true
  },button(k))
  assert(status,'missing, duplicate or disabled control '+k)
  await paint(p)
}
async function tap(p,x,y,touch=false) {
  const at=await p.evaluate(([x,y])=>{
    const b=document.getElementById('game-canvas').getBoundingClientRect()
    const rotate=document.getElementById('theater').classList.contains('turned')
    return [b.left+b.width*(rotate?1-y/1080:x/1920),b.top+b.height*(rotate?x/1920:y/1080)]
  },[x,y])
  if(touch)await p.touchscreen.tap(...at)
  else await p.mouse.click(...at)
  await paint(p)
}
const photo=async(p,name)=>{
  if(!proof)return
  await p.waitForTimeout(240)
  await p.screenshot({path:resolve(proof,name+'.jpg'),type:'jpeg',quality:96})
}
async function open(url,options={},deny=false) {
  const p=await browser.newPage({viewport:{width:proof?1920:1280,height:proof?1080:720},...options})
  p.setDefaultTimeout(8500)
  const isOffline=url.startsWith('file:')
  p.on('pageerror',e=>issues.push(e.message))
  p.on('request',r=>{
    const u=r.url()
    if(/^https?:/.test(u)&&(isOffline||!u.startsWith(site)))issues.push('outside package '+u)
  })
  p.on('response',r=>{if(r.status()>=400)issues.push('HTTP '+r.status()+' '+r.url())})
  if(isOffline)await p.context().setOffline(true)
  await p.addInitScript(deny=>{
    if(deny)Object.defineProperty(window,'localStorage',{get(){throw Error('test: storage unavailable')}})
    // Observe real decoders and playback. Nothing is substituted.
    window.events=[]
    window.playbacks=[]
    const create=document.createElement.bind(document)
    document.createElement=function(tag,...args){
      const el=create(tag,...args)
      if(tag==='video'){
        for(const event of ['playing','loadedmetadata','error','ended','pause','emptied','seeking']){
          el.addEventListener(event,()=>window.events.push([event,el.currentTime,el.duration]))
        }
      }
      return el
    }
    const play=HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play=function(...args){
      const id=this.src.split('/').at(-1)
      const result=play.apply(this,args)
      result.then(()=>window.playbacks.push({id,loop:this.loop,el:this,duration:this.duration}),()=>{})
      return result
    }
    if(window.AudioBufferSourceNode){
      const start=AudioBufferSourceNode.prototype.start
      AudioBufferSourceNode.prototype.start=function(...args){
        const result=start.apply(this,args)
        const data={id:'context',duration:this.buffer?.duration,loop:this.loop,time:performance.now(),ended:false}
        this.addEventListener('ended',()=>{data.ended=true})
        window.playbacks.push(data)
        return result
      }
    }
  },deny)
  await p.goto(url)
  await waitKey(p,'new')
  await p.waitForSelector('#splash.ready',{state:'attached'})
  return p
}
async function resume(p,name,settings=still) {
  const slot=samples.get(name)
  assert(slot,'no path to '+name)
  await p.evaluate(([prefix,slot,settings])=>{
    localStorage.setItem('ximata.preferences',JSON.stringify(settings))
    localStorage.setItem(prefix+'0',JSON.stringify(slot))
  },[prefix,slot,settings])
  await p.reload()
  await waitKey(p,'continue')
  await p.keyboard.press('Enter')
  await waitKey(p,'pause')
  await paint(p)
  const caption=await p.locator('#caption').textContent()
  assert(caption.includes(slot.text),'wrong line for '+name+' got '+caption.slice(-70))
  const b=(await save(p)).mark
  const {mark:a}=slot
  assert.deepEqual([b.id,b.choices,b.page],[a.id,a.choices,a.page])
  return slot
}

async function main(url){
  const p=await open(url,{reducedMotion:'reduce'})
  const offline=url===local
  await p.waitForTimeout(400)
  if(offline)await photo(p,'01-title')
  assert.equal(await p.evaluate(()=>window.playbacks.length),0,'pre-gesture soundtrack')
  await tap(p,1746,73)
  await waitKey(p,'mute')
  await p.waitForFunction(()=>window.playbacks.some(c=>c.loop&&c.duration>10))
  await key(p,'m')
  assert.equal((await pref(p)).muted,true)
  await key(p,'m')
  assert.equal((await pref(p)).muted,false)
  await tap(p,1646,73)
  await waitKey(p,'back')
  await key(p,'Escape')
  await key(p,'Tab')
  await key(p,'ArrowDown')
  await key(p,'Enter')
  await waitKey(p,'slot-1')
  await key(p,'Escape')
  await act(p,'settings')
  await act(p,'font-2')
  await tap(p,532,356)
  assert(Math.abs((await pref(p)).music-50)<=1)
  assert.equal((await pref(p)).motion,false)
  await act(p,'motion')
  assert.equal((await pref(p)).motion,true)
  await act(p,'defaults')
  assert.equal((await pref(p)).motion,false)
  assert.equal((await pref(p)).font,1)
  await tap(p,1673,356)
  assert.equal((await pref(p)).speed,100)
  await act(p,'back-done')
  await key(p,'Enter')
  await waitKey(p,'pause')
  await expectPage(p,'c01_n001')
  if(offline)await photo(p,'02-opening')
  await key(p,'h')
  assert.deepEqual(await findKeys(p),['hide'])
  await tap(p,930,560)
  await act(p,'pause')
  await act(p,'status')
  await key(p,'Escape')
  await key(p,'Escape')
  await key(p,'Space')
  await expectPage(p,'c01_p_work')
  await act(p,'pause')
  await act(p,'save')
  await act(p,'slot-1')
  const first=await save(p,'1')
  assert.equal(first.mark.id,'c01_p_work')
  await act(p,'export')
  const area=p.locator('dialog textarea')
  const code=await area.inputValue()
  assert(code.startsWith('W1704-'))
  await p.locator('dialog [value="close"]').click()
  await key(p,'Escape')
  await key(p,'Escape')
  await key(p,'Space')
  await expectPage(p,'c01_p02')
  await act(p,'pause')
  await act(p,'save')
  await act(p,'slot-1')
  await act(p,'no')
  assert.deepEqual(await save(p,'1'),first)
  await act(p,'slot-1')
  await act(p,'yes')
  assert.equal((await save(p,'1')).mark.id,'c01_p02')
  await key(p,'Escape')
  await key(p,'Escape')
  await key(p,'Space')
  await expectPage(p,'c01_p03')
  await act(p,'pause')
  await act(p,'load')
  await act(p,'slot-1')
  await expectPage(p,'c01_p02')
  await act(p,'pause')
  await act(p,'load')
  for(const [bad,warning] of [['123 ABC','存档码格式不正确'],['W1704-'+Buffer.from(JSON.stringify({...first.mark,version:'old'})).toString('base64'),'存档版本或格式不符']]){
    await act(p,'import')
    await area.fill(bad)
    await p.locator('dialog .primary').click()
    await p.waitForFunction(w=>document.querySelector('#caption').textContent===w,warning)
    assert.equal((await save(p)).mark.id,'c01_p02')
  }
  await act(p,'import')
  await area.fill(code)
  await p.locator('dialog .primary').click()
  await expectPage(p,'c01_p_work')
  await key(p,'s')
  await expectPage(p,'c01_p04')
  await p.waitForTimeout(330)
  assert.equal((await save(p)).mark.id,'c01_p04','skip stopped at first unread')
  await key(p,'l')
  await waitKey(p,'prev')
  // The club chat is also readable in history, so the opening now spans pages.
  for(let i=0;i<4&&!(await findKeys(p)).includes('jump-0');i++)await act(p,'prev')
  await act(p,'jump-0')
  await act(p,'yes')
  await expectPage(p,'c01_n001')
  await key(p,'Escape')
  await act(p,'settings')
  await key(p,'Escape')
  await act(p,'home')
  await act(p,'yes')
  await act(p,'new')
  await act(p,'no')
  await act(p,'continue')
  await expectPage(p,'c01_n001')
  await p.close()
  console.log(offline?'offline':'hosted','title, sliders, audio, help, keyboard, tap, 3 save methods, history, skip passed')
}

async function routes(url) {
  const p=await open(url)
  const offline=url===local
  const lock=await resume(p,'locked')
  const reader=engine.Story.restore(game,lock.mark)
  const blocked=reader.options.findIndex(o=>o.lock)
  assert(await p.isDisabled(button('choice-'+blocked)))
  await key(p,String(blocked+1))
  assert.equal((await save(p)).mark.id,lock.mark.id)
  assert.equal(await p.textContent('#caption'),reader.options[blocked].lock)
  const next=reader.options.findIndex(o=>!o.lock)
  await key(p,String(next+1))
  await expectPage(p,reader.options[next].next)
  const prompt=await resume(p,'prompt')
  const pc=engine.Story.restore(game,prompt.mark)
  await key(p,'3')
  assert.equal((await save(p)).mark.id,prompt.mark.id)
  await key(p,'1')
  pc.step(0)
  await expectPage(p,pc.current.key)
  const check=(await save(p)).mark
  await p.reload()
  await act(p,'continue')
  await waitKey(p,'pause')
  assert((await p.textContent('#caption')).includes(pc.current.text))
  await key(p,'Space')
  pc.step()
  await expectPage(p,pc.current.key)
  await key(p,'l')
  const keys=await findKeys(p)
  assert.equal(keys.length,new Set(keys).size,'keyboard trap in history')
  await act(p,'last-'+prompt.mark.page)
  await act(p,'yes')
  await expectPage(p,prompt.mark.id)
  await key(p,'2')
  assert.notEqual(check.id,(await save(p)).mark.id)
  assert.equal(check.choices.slice(0,-1)+'2',(await save(p)).mark.choices)
  await resume(p,'think')
  await act(p,'heart')
  await act(p,'back')
  await waitKey(p,'pause')
  const first=await resume(p,'desk')
  await key(p,'d')
  assert.deepEqual(await findKeys(p),[],'magnifier input isolation')
  await key(p,'Space')
  await key(p,'Escape')
  await waitKey(p,'pause')
  assert.equal((await save(p)).mark.id,first.mark.id)
  const margin=await resume(p,'choice')
  assert.equal(margin.mark.id,'c01_p04_hand')
  assert.equal(margin.mark.page,5)
  assert.equal(margin.mark.choices,'')
  for(const [i,target] of ['c01_p05','c01_p04_free'].entries()){
    await key(p,String(i+1))
    await expectPage(p,target)
    assert.equal((await save(p)).mark.choices,String(i+1))
    await key(p,'l')
    await act(p,'last-'+margin.mark.page)
    await act(p,'yes')
    await expectPage(p,margin.mark.id)
    await waitKey(p,'choice-1')
  }
  // Rewind each first-night choice. The reaction to a hand, a desk or
  // a shopkeeper must resume on that dinner, with the earlier reply intact.
  for(const [id,prefix,targets] of [
    ['c01_n013c',/^[12]$/,['013_draft','013_mute','013_fingers']],
    ['c01_n014_ask',/^[12][123]$/,['014_thought','014_secret','014_exit']],
    ['c01_n019a_read',/^[12][123][123]1$/,['019a_edge','019a_hold']],
    ['c01_n018b_bead',/^[12][123][123]2$/,['018b_again','018b_tap']],
    ['c01_n018c_read',/^[12][123][123]3$/,['018c_guess','018c_wait']],
    ['c01_n028_pick',/^[12][123][123][123][12][12]$/,['028_second','028_verbatim','028_online']],
    ['c01_n028_wait',/^[12][123][123][123][12][12][123]$/,['028_voice','028_hand']]
  ]){
    const {mark}=await resume(p,id)
    assert.equal(mark.id,id)
    assert.match(mark.choices,prefix)
    for(const [i,target] of targets.entries()){
      await key(p,String(i+1))
      await expectPage(p,'c01_n'+target)
      assert.equal((await save(p)).mark.choices,mark.choices+String(i+1))
      await key(p,'l')
      await act(p,'last-'+mark.page)
      await act(p,'yes')
      await expectPage(p,mark.id)
      await waitKey(p,'choice-'+(targets.length-1))
      assert.equal((await save(p)).mark.choices,mark.choices)
    }
  }
  // The morning gift changes the conversation after work. Rewind from the shared street.
  const morningGift=await resume(p,'c09_n914')
  for(const pick of [1,2]){
    await waitKey(p,'choice-1')
    await key(p,String(pick))
    const route=pick===1?['915','916']:['917','918']
    route.push('919','920','921','922',...(pick===1?['923','924']:['923_chestnuts','924_chestnuts']),'925')
    for(const suffix of route){
      const id='c09_n'+suffix
      await expectPage(p,id)
      await waitKey(p,'advance')
      assert((await p.textContent('#caption')).includes(samples.get(id).text),id)
      if(suffix!=='925')await key(p,'Enter')
    }
    assert.equal((await save(p)).mark.choices,morningGift.mark.choices+pick)
    await key(p,'l')
    await act(p,'last-'+morningGift.mark.page)
    await act(p,'yes')
    await expectPage(p,morningGift.mark.id)
    assert.equal((await save(p)).mark.choices,morningGift.mark.choices)
  }
  const voiced={...still,muted:false}
  await resume(p,'c01_n015b',voiced)
  const waitVoice=async(n=1)=>p.waitForFunction(n=>window.playbacks.filter(c=>!c.loop&&c.duration>.5).length>=n,n)
  await waitVoice()
  await key(p,'v')
  await waitVoice(2)
  await key(p,'l')
  const again='again-'+samples.get('c01_n015b').mark.page
  await act(p,again)
  await waitVoice(3)
  await key(p,'l')
  await key(p,'v')
  await waitVoice(4)
  await key(p,'a')
  const elapsed=await p.evaluate(()=>window.playbacks.filter(c=>!c.loop&&c.duration>.5).at(-1).duration)
  const began=Date.now()
  await expectPage(p,'c01_n016')
  assert(Date.now()-began>elapsed*1000-330,'auto overtook voice')
  await waitKey(p,'choice-2')
  await key(p,'a')
  await key(p,'Space')
  await p.waitForTimeout(750)
  const dinner=(await save(p)).mark
  assert.equal(dinner.id,'c01_n016')
  assert.match(dinner.choices,/^[12][123][123]$/)
  if(offline)await photo(p,'03-supper')
  for(const [i,target] of ['c01_n017b','c01_n017c'].entries()){
    await key(p,String(i+2))
    await expectPage(p,target)
    await waitKey(p,'pause')
    assert.deepEqual(await p.evaluate(()=>window.events),[])
    await key(p,'l')
    await act(p,'last-'+dinner.page)
    await act(p,'yes')
    await waitKey(p,'choice-1')
    const restored=(await save(p)).mark
    assert(restored.saved>=dinner.saved)
    assert.deepEqual(restored,{...dinner,saved:restored.saved})
  }
  await p.close()
  console.log(offline?'offline':'hosted','locks, prompt replies, rollback, thoughts, LCD, voice, automatic reading, dinner passed')
}

async function clip(url,mode){
  const p=await open(url)
  const missing=mode==='missing'
  if(missing)await p.route('**/*.mp4',r=>r.abort())
  const dinner=await resume(p,'c01_n016',{...still,motion:mode!=='still'})
  await key(p,'1')
  await expectPage(p,'c01_n017a_water')
  await waitKey(p,'pause')
  const stove=await save(p)
  assert.equal(stove.mark.choices,dinner.mark.choices+'1')
  assert.equal(stove.text,samples.get('c01_n017a_water').text)
  assert.deepEqual(await p.evaluate(()=>window.events),[])
  await key(p,'Space')
  await expectPage(p,'c01_n017a')
  if(mode==='skip'||mode==='play'){
    await p.waitForFunction(()=>window.events.some(([k])=>k==='playing'))
    assert.equal(await p.textContent(button('advance')),'跳过片段')
    if(mode==='skip')await key(p,'Space')
  }
  await waitKey(p,'pause')
  const log=await p.evaluate(()=>window.events)
  if(mode==='still')assert.deepEqual(log,[])
  if(missing)assert(log.some(([e])=>e==='error'))
  if(mode==='play'){
    const start=log.find(([e])=>e==='playing')
    assert(start&&log.some(([e])=>['pause','ended','emptied'].includes(e)),JSON.stringify(log))
  }
  const parked=await save(p)
  assert.equal(parked.mark.id,'c01_n017a')
  assert.equal(parked.mark.choices,dinner.mark.choices+'1')
  assert.equal(parked.text,samples.get('c01_n017a').text)
  await key(p,'Space')
  const chapter=engine.Story.restore(game,parked.mark)
  chapter.step()
  await expectPage(p,chapter.current.key)
  await p.close()
  console.log(url===local?'offline':'hosted','video',mode,'→',chapter.current.key,log.map(([k,t])=>k+' '+t.toFixed(2)).join(', '))
}

async function photographs(url,compact=false) {
  const p=await open(url,compact?{viewport:{width:844,height:390},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce'}:{})
  await resume(p,'c02_n098_zoom',{...still,font:2})
  const initial=await save(p)
  const mark=async()=>assert.deepEqual((await save(p)).mark,initial.mark)
  await waitKey(p,'choice-0')
  assert.equal((await findKeys(p)).filter(k=>/^photo-[0-9]+$/.test(k)).length,9)
  await photo(p,compact?'bay-compact':'bay-choice')
  await tap(p,275,272,compact)
  await waitKey(p,'photo-close')
  assert(!(await findKeys(p)).includes('choice-0'))
  assert(await p.isDisabled(button('photo-prev')))
  await key(p,'2')
  await key(p,'ArrowLeft')
  for(let i=1;i<=8;i++){
    await key(p,'ArrowRight')
    if(i===7)await photo(p,compact?'bay-shore-compact':'bay-shore')
    assert.equal(await p.isDisabled(button('photo-next')),i===8)
  }
  await key(p,'ArrowRight')
  if(!compact){
    // Try to swipe beyond the ninth picture and then back through the roll.
    const b=await p.locator('#game-canvas').boundingBox()
    async function drag(a,z){
      await p.mouse.move(b.x+b.width*a,b.y+b.height*.5)
      await p.mouse.down()
      await p.mouse.move(b.x+b.width*z,b.y+b.height*.5,{steps:5})
      await p.mouse.up();await paint(p)
    }
    await drag(.74,.26)
    assert(await p.isDisabled(button('photo-next')))
    await drag(.26,.74)
    assert(!(await p.isDisabled(button('photo-next'))))
    await act(p,'photo-next')
  }
  await photo(p,compact?'bay-sky-compact':'bay-sky')
  await act(p,'photo-prev')
  await key(p,'Escape')
  await waitKey(p,'choice-0')
  await mark()
  await act(p,'photo-2')
  if(!compact)await photo(p,'bay-bottle')
  await tap(p,960,540,compact)
  await mark()
  await key(p,'3')
  await expectPage(p,'c02_n099_all')
  await resume(p,'c02_n101',{...still,font:2})
  await photo(p,compact?'bay-reveal-compact':'bay-reveal')
  await act(p,'photo-8')
  await act(p,'photo-close')
  await key(p,'Enter')
  await expectPage(p,'c02_n101_tenth')
  await waitKey(p,'photo-8')
  await key(p,'Space')
  await expectPage(p,'c02_n101_later')
  await waitKey(p,'pause')
  assert(!(await findKeys(p)).some(id=>id.startsWith('photo-')))
  if(compact){
    await p.route('**/cg_gemini_east_marble.*',r=>r.abort())
    await resume(p,'c02_n098_zoom')
    assert(await p.isDisabled(button('photo-4')))
    await act(p,'photo-3')
    for(let i=0;i<5;i++)await act(p,'photo-next')
    assert(await p.isDisabled(button('photo-next')))
    await act(p,'photo-close')
    await key(p,'1')
    await expectPage(p,'c02_n099')
  }
  await p.close()
  console.log(compact?'touch and missing file':'local and swipe','nine photographs, boundaries, decision and resume passed')
}

async function touch(width,height){
  const p=await open(site,{viewport:{width,height},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce'})
  await p.evaluate(value=>localStorage.setItem('ximata.preferences',JSON.stringify(value)),still)
  await p.reload()
  await waitKey(p,'new')
  if(width<height)await p.tap('#rotate')
  await tap(p,265,556,true)
  await waitKey(p,'pause')
  await expectPage(p,'c01_n001')
  await tap(p,1836,64,true)
  await waitKey(p,'status')
  await act(p,'status')
  await waitKey(p,'back')
  await tap(p,104,96,true)
  await tap(p,1332,220,true)
  await waitKey(p,'pause')
  await tap(p,945,869,true)
  await expectPage(p,'c01_p_work')
  await resume(p,'c01_n016',{...still,font:2})
  if(width<height)await p.tap('#rotate')
  await photo(p,'touch-'+width)
  await tap(p,1504,435,true)
  await expectPage(p,'c01_n017b')
  await p.close()
  console.log('touch',width,height,'rotate, title, status, tap, choice passed')
}
async function deny(){
  const p=await open(site,{reducedMotion:'reduce'},true)
  await act(p,'new')
  await act(p,'pause')
  await act(p,'save')
  await act(p,'slot-7')
  assert.match(await p.textContent('#caption'),/本次会话/)
  await act(p,'export')
  const code=await p.locator('dialog textarea').inputValue()
  assert.equal(JSON.parse(Buffer.from(code.slice(6),'base64').toString('utf8')).id,'c01_n001')
  await p.close()
  console.log('disabled storage: readable in-memory slot and export passed')
}
async function album(){
  const p=await open(site)
  const {manifest,chapters,score}=game
  const endings=Object.keys(manifest.endings)
  const images=Object.keys(manifest.cutaways)
  const tracks=Object.keys(score.music)
  const tails=chapters.flatMap(c=>c.nodes.filter(n=>n.endingId))
  const unsealed=new Set()
  for(const node of tails){
    await resume(p,node.id)
    await key(p,'Space')
    await waitKey(p,'album-end')
    const label=manifest.endings[node.endingId].title
    assert.equal(await p.textContent('#caption'),label)
    unsealed.add(node.endingId)
    const shelf=await save(p,'album')
    assert.equal(shelf.ends[node.endingId].id,node.id)
    assert.equal(Object.keys(shelf.ends).length,unsealed.size)
    if(proof&&(node.endingId==='XE-echo'||node.endingId==='TE-qwen'))await photo(p,node.endingId)
  }
  assert.equal(unsealed.size,endings.length)
  console.log(tails.length,'terminals and',unsealed.size,'ending cards reached')
  await act(p,'album-end')
  await act(p,'end-'+endings[0])
  await act(p,'revisit-'+endings[0])
  await act(p,'yes')
  await waitKey(p,'pause')
  const again=await save(p)
  const store=await save(p,'album')
  assert(again.mark.page<=store.ends[endings[0]].page)
  assert(again.mark.page>=store.ends[endings[0]].page-12)
  for(const id of images){
    const before=await save(p,'album')
    const s=await resume(p,id)
    const shelf=await save(p,'album')
    assert.equal(shelf.gallery[id],before.gallery[id]??s.text,id)
    if(proof)await photo(p,id)
  }
  const remaining=tracks.filter(k=>!store.songs.includes(k)&&k!==score.menu)
  for(const track of remaining){
    const found=[...tests.frames].find(([,frame])=>frame.sound.music===track)
    assert(found,track)
    await resume(p,found[0])
  }
  const collection=await save(p,'album')
  assert.deepEqual(new Set(Object.keys(collection.gallery)),new Set(images))
  assert.deepEqual(new Set(collection.songs),new Set(tracks))
  await key(p,'Escape')
  await act(p,'home')
  await act(p,'yes')
  await act(p,'album')
  await photo(p,'album')
  await act(p,'picture-'+images[0])
  await key(p,'ArrowRight')
  assert.equal(await p.textContent('#caption'),manifest.cutaways[images[1]].alt)
  await act(p,'hide')
  await key(p,'Escape')
  await act(p,'back')
  await act(p,'tab-endings')
  await act(p,'end-'+endings[2])
  await act(p,'back')
  await act(p,'tab-music')
  await key(p,'m')
  await act(p,'track-'+tracks[1])
  await p.waitForFunction(()=>window.playbacks.some(c=>c.loop&&c.duration>10))
  await act(p,'next')
  await act(p,'track-'+tracks.at(-1))
  await p.waitForFunction(()=>window.playbacks.filter(c=>c.loop&&c.duration>10).length>=2)
  await photo(p,'jukebox')
  await p.close()
  console.log(images.length,'illustrations,',tracks.length,'songs, ending replay and gallery controls passed')
}

async function tour(){
  const p=await open(site)
  const stops=['c01_n002a','c01_p03','c01_p04','c01_p04_hand','c01_p_rail','c01_p10','c01_p11','c01_p_mic',
    'c01_n010','c01_n010_seek','c01_n011a','c01_n013c','c01_n013_mute','c01_n013_count','c01_n014_turn','c01_n014_ask','c01_n014c',
    'c01_n019b_wait_hall','c01_n019b_pickup','c01_n056','c01_n064','c03_n332','c09_n951_shake',
    'c01_p_hall','c01_n019b_bell','c01_n028_wait','c01_n078teaa2','c01_n078tea_ask','c01_n078teab1',
    'c02_n056','c02_n101_tenth','c03_n321','c04_n562','c05_ls024','c08_n173','c09_n243','c09_n986','c11_b17_window',
    'c03_n069','c01_n022a','c01_n034','c01_n015b','prompt','locked','desk','think','c10_s15p_open','c04_n463','c08_l_001',
    'cast-1','cast-2','cast-3','cast-4','cast-5','cast-6','cast-7']
  for(const name of stops){
    await resume(p,name)
    await photo(p,name)
  }
  await key(p,'l')
  for(let i=0;i<10;i++)await key(p,'PageUp')
  for(let i=0;i<30;i++){
    const keys=(await findKeys(p)).filter(k=>k.startsWith('jump-')).map(k=>Number(k.slice(5)))
    if(await p.isDisabled(button('next')))break
    await key(p,'PageDown')
    const after=(await findKeys(p)).filter(k=>k.startsWith('jump-')).map(k=>Number(k.slice(5)))
    assert(keys.at(-1)+1>=after[0],'history skipped content')
  }
  assert(await p.isDisabled(button('next')))
  await photo(p,'history')
  await p.close()
  console.log(stops.length,'scene states and bidirectional history passed')
}

// Let the prologue play at the original pace with all sounds enabled.
// Follow all three responses on separate new games. The file player exposes
// the real media end state, including when a frame sees it before onended.
async function opening(){
  const stops=['c01_p04_hand','c01_n013c','c01_n014_ask']
  await Promise.all([1,2,3].map(async choice=>{
    const p=await open(local,{reducedMotion:'no-preference'})
    const story=new engine.Story(game)
    await p.evaluate(slot=>{
      const trace=window.openingTrace=[]
      const write=Storage.prototype.setItem
      Storage.prototype.setItem=function(k,value){
        if(k===slot)trace.push({key:JSON.parse(value).mark.id,at:performance.now(),voices:[]})
        return write.call(this,k,value)
      }
      const play=HTMLMediaElement.prototype.play,pause=HTMLMediaElement.prototype.pause
      const turns=new WeakMap()
      HTMLMediaElement.prototype.play=function(...args){
        if(this.src.includes('/audio/voice/')&&!turns.has(this)){
          const voice={name:this.src.split('/').pop().slice(0,-4),ended:false}
          trace.at(-1).voices.push(voice)
          turns.set(this,voice)
          this.addEventListener('ended',()=>{voice.ended=true},{capture:true,once:true})
        }
        return play.apply(this,args)
      }
      HTMLMediaElement.prototype.pause=function(){
        const voice=turns.get(this)
        if(voice&&!voice.at){
          voice.ended=voice.ended||this.ended
          voice.at=performance.now()
          voice.cursor=this.currentTime
          voice.duration=this.duration
        }
        return pause.call(this)
      }
    },prefix+'0')
    await key(p,'Enter')
    for(const [i,stop] of stops.entries()){
      // Wait for the previous choice panel to be replaced, including on
      // an image cache miss. A keyboard shortcut during load is ignored.
      await p.waitForSelector(button('choice-0'),{state:'detached'})
      await waitKey(p,'advance')
      await waitKey(p,'pause')
      await key(p,'a')
      await p.waitForSelector(button('choice-0'),{state:'attached',timeout:200000})
      assert.equal((await save(p)).mark.id,stop)
      while(!story.options.length)assert(story.step())
      assert.equal(story.current.key,stop)
      await p.waitForFunction(()=>window.openingTrace.at(-1).voices.every(x=>x.at))
      await p.waitForTimeout(500)
      if(i===stops.length-1)break
      const answer=i===0?2:choice
      assert(story.step(answer-1))
      await key(p,String(answer))
    }
    const trace=await p.evaluate(()=>window.openingTrace)
    assert.deepEqual(trace.map(r=>r.key),story.pages.map(r=>r.key))
    const gaps=[]
    for(const [i,{key,voices}] of trace.entries()){
      assert.deepEqual(voices.map(v=>v.name),game.voice[key]?[game.voice[key]]:[],key)
      for(const v of voices){
        assert(v.ended&&v.at,key+' stopped before the end '+JSON.stringify(v))
        if(trace[i+1])gaps.push(trace[i+1].at-v.at)
      }
    }
    const gap=Math.min(...gaps)
    assert(gaps.length&&gap>240,'no breathing room at an automatic page turn')
    console.log('opening',choice,trace.length,'pages',trace.flatMap(r=>r.voices).length,'complete voices, minimum gap',Math.round(gap),'ms')
    await p.close()
  }))
}

// A separate soak test. Do not use a bookmark, an internal jump, an
// unbounded skip mode or a mock clock. Each input goes to the rendered UI.
async function fullRuns(all=false){
  const terminals=game.chapters.flatMap(ch=>ch.nodes.filter(n=>n.endingId))
  const starts=(audit?.plan||terminals.map(n=>samples.get(n.id).mark)).map(mark=>{
    const s=engine.Story.restore(game,mark)
    return {node:s.node,mark,pages:s.pages}
  }).sort((a,b)=>b.pages.length-a.pages.length)
  const stats={runs:0,pages:0,answers:0,unique:new Set(),buttons:new Set(),terminals:new Set(),endings:new Set()}
  console.log('Planned',all?starts.length:1,'new games')
  const runs=all?starts:starts.slice(0,1)
  async function run(index){
    const {node,mark,pages}=runs[index]
    const p=await open(index%2?local:site,{reducedMotion:'reduce',viewport:{width:1184,height:666}})
    await p.evaluate(value=>localStorage.setItem('ximata.preferences',JSON.stringify(value)),still)
    await p.reload()
    await waitKey(p,'new')
    const start=performance.now()
    await key(p,'Enter')
    const actual=await p.evaluate(async({prefix,script,end,answers})=>{
      const paint=()=>new Promise(r=>requestAnimationFrame(()=>r()))
      const btn=k=>document.querySelector('#controls [data-key="'+k+'"]')
      const slot=()=>JSON.parse(localStorage.getItem(prefix+'0')||'null')?.mark
      const caption=()=>document.querySelector('#caption').textContent
      let decision=0,wait=0,peak=0
      for(const [i,[key,text,selection,action]] of script.entries()){
        const began=performance.now()
        await paint()
        while(!btn('pause')||slot()?.id!==key){
          await paint()
          if(performance.now()-began>10000)throw Error('expected '+key+', reached '+slot()?.id+', '+caption())
        }
        wait=Math.max(wait,performance.now()-began)
        if(!caption().endsWith(text))throw Error('caption '+key+' / '+caption())
        const mark=slot()
        if(mark.page!==i||mark.choices!==answers.slice(0,decision))throw Error('save drift '+key)
        const id=selection?'choice-'+(Number(answers[decision++])-1):action?'interact':'advance'
        if((btn('interact')?.textContent||'')!==(action||''))throw Error('wrong reading action '+key)
        const control=btn(id)
        if(!control||control.disabled||selection&&!control.textContent.startsWith(selection))throw Error('invalid button '+id+' on '+key)
        if(performance.memory)peak=Math.max(peak,performance.memory.usedJSHeapSize)
        control.click()
      }
      await paint()
      const saved=JSON.parse(localStorage.getItem(prefix+'album'))
      if(!btn('album-end')||!saved?.ends[end])throw Error('missing ending '+end)
      return {wait:Math.round(wait),peak:Math.round(peak/1048576),answers:decision,
        seen:JSON.parse(localStorage.getItem(prefix+'read')).length,pictures:Object.keys(saved.gallery).length}
    },{prefix,script:pages.map(r=>[r.key,r.text,r.selection,game.shots.nodes[r.key]?.action?.label]),answers:mark.choices,end:node.endingId})
    assert.equal(actual.answers,mark.choices.length)
    assert.equal(actual.seen,pages.length)
    stats.runs++;stats.pages+=pages.length;stats.answers+=actual.answers
    stats.endings.add(node.endingId)
    stats.terminals.add(node.id)
    for(const r of pages){
      stats.unique.add(r.key)
      if(r.selection)stats.buttons.add(r.key+'@'+mark.choices[r.choiceCount])
    }
    await p.close()
    console.log('end to end',index+1,node.id,node.endingId,pages.length,'pages',actual.answers,'picks',actual.pictures,
      'artworks',Math.round((performance.now()-start)/1000)+'s','max wait '+actual.wait+'ms, JS heap '+actual.peak+'MiB')
    assert.deepEqual(issues,[])
  }
  // Each open() gets a fresh browser context. Never split a single saved
  // game across contexts or skip a chapter to parallelise the coverage pass.
  const queue=runs.keys()
  await Promise.all(Array.from({length:Math.min(jobs,runs.length)},async()=>{
    for(const index of queue)await run(index)
  }))
  assert.equal(stats.runs,runs.length)
  if(all)assert.deepEqual(stats.terminals,new Set(terminals.map(n=>n.id)))
  if(audit)assert.deepEqual(new Set([...stats.unique,...stats.buttons]),audit.expected)
  console.log('UI from new game',JSON.stringify(stats,(_k,v)=>v instanceof Set?v.size:v))
}

try{
  console.log(target,browser.version(),game.manifest.version)
  if(!only||only==='main'){await main(local);await main(site)}
  if(!only||only==='routes'){await routes(local);await routes(site)}
  if(!only||only==='photos'){await photographs(local);await photographs(site,true)}
  if(!only||only==='clip'){
    for(const mode of ['play','skip','still','missing'])await clip(site,mode)
    await clip(local,'play')
  }
  if(!only||only==='touch'){await deny();for(const [w,h] of [[844,390],[667,375],[390,844]])await touch(w,h)}
  if(!only||only==='tour')await tour()
  if(!only||only==='album')await album()
  if(only==='opening')await opening()
  if(['long','all-routes','coverage'].includes(only))await fullRuns(only!=='long')
  assert.deepEqual(issues,[])
}finally{
  await browser.close()
  await new Promise(resolve=>server.httpServer.close(resolve))
}
