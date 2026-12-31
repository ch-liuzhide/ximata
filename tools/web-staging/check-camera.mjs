// Replay legal bookmarks in Chrome, offline. No saves, fabricated state, or
// alternate renderers. Pass --proof and specific keys for in-memory filmstrips.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {join} from 'node:path'
import {getContent,root} from '../web/content.mjs'
import {explore,fixtures} from '../web/paths.mjs'
import {buildSync} from 'esbuild'
const {chromium}=createRequire(new URL('../room1704/package.json',import.meta.url))('playwright-core')

const required={
  deepseek_playback:'c01_n040_share c01_n040a c01_n040c',
  deepseek_mouth:'c01_n040_replay c01_n040_lips',
  doubao_measure:'c01_n045_wrap c01_n045_size',
  gemini_spoon:'c01_n045_spoon c01_n045_note',
  doubao_cards:'c01_n075s1 c01_n075s2',
  claude_four:'c01_n075s7',
  qwen_soup:'c01_n064_soup',
  qwen_shield:'c01_n078teaa1',
  grok_pair:'c01_n078game c01_n082d',
  doubao_pair:'c01_n081b c01_n082b c01_n082b1 c01_n082b2 c01_n082b_half',
  gemini_pair:'c01_n081c c01_n082c1',
  deepseek_pair:'c01_n082d c01_n082e',
  chatgpt_level:'c01_n137 c01_n138c',
  chatgpt_peek:'c01_n139b',
  chatgpt_casual:'c03_n335',
  chatgpt_casual_sweat:'c03_n321 c03_n339',
  chatgpt_casual_hide:'c03_n323 c03_n326',
  chatgpt_casual_duck:'c03_n327 c03_n334 c03_n533',
  claude_takehand:'c01_n094_count c04_n551_other',
  claude_teacup:'c02_n217 c02_n220_sip',
  gemini_snicker:'c05_f046 c05_f137',
  gemini_listen:'c05_n105 c05_n185',
  deepseek_manual:'c06_n732 c06_n738',
  deepseek_watch:'c06_n734 c06_n740',
  deepseek_lunchbox:'c06_rib_taste c06_n742',
  deepseek_again:'c06_n861',
  deepseek_warmcup:'c08_n099c',
  grok_earbud:'c07_l27b_front_mic',
  grok_tremble:'c07_l25b_x_02',
  qwen_write:'c08_n078 c08_n111 c08_n136_x4',
  qwen_letter:'c08_d30_05_extra',
  qwen_creased:'c08_n281 c08_l_002',
  qwen_twopalms:'c08_l_005',
  doubao_hush:'c09_n977',
  doubao_sticks:'c01_n019a_edge c01_n019a_return c01_n019a_wipe',
  claude_casual:'c10_end1_03 c10_end1_10',
  gemini_casual:'c02_bay c02_bay_gold5',
  deepseek_casual:'c06_bay_home',
  grok_casual:'c02_bay c02_bay_gold5',
  qwen_casual:'c02_bay c02_bay_gold5',
  doubao_casual:'c09_n599',
  chatgpt_swim:'c02_bay_glass c06_bay10',
  claude_swim:'c02_bay_press1 c06_bay27',
  gemini_swim:'c02_bay_view c06_bay2',
  deepseek_swim:'c02_bay_ferry c06_bay12',
  grok_swim:'c02_bay8 c06_bay5',
  qwen_swim:'c02_bay_fan2 c06_bay3',
  doubao_swim:'c02_bay_hush7 c06_bay8',
  chatgpt_emptyhand:'c01_n045_shift',
  deepseek_emptyhand:'c06_n033',
  deepseek_bashful:'c06_n364 c06_n366',
  grok_unarmed:'c01_n018c2 c07_te_clink01',
  grok_tender:'c07_d17c_a1',
  grok_bass:'c07_l24b_02 c07_l25b_x_05',
  chatgpt_listening:'c03_n795',
  claude_nearsight:'c05_n155',
  doubao_emptyhand:'c01_n019a_offer',
  doubao_flinch:'c01_n018a1',
}
const controls=`
  c01_n037_group c01_n037_charge c01_n037_study c01_n037_writer c01_n156 c01_n157 c01_n158 c01_n159 c01_n159_1 c01_n159_2
  c09_n149 c09_n150 c09_n151 c09_n153 c09_n642_save c09_n643
  c01_n144_time c01_n145 c01_n146 c03_n486 c05_n099 c05_f080 c07_d15d_x_01 c07_d15d_seat c08_n138 c08_n248
  c01_n045_round c01_n045_two c01_n135 c01_n136 c01_n214 c01_n215 c01_n037_dark c10_s01z_03
  c03_n489 c03_n688 c03_n691 c04_n560_palm c04_n561 c06_n824 c06_n825 c06_n833 c06_n834 c06_n835
  c01_n001 c01_p_work c01_p02 c01_p03 c01_p04 c01_p04_hand c01_p04_free c01_p05 c01_p_rail c01_p10
  c01_p_hall c01_p_mic c01_n014 c01_n019a_read c01_n019b_wait_hall c01_n019b_pickup c01_n028_ask c01_n028_ink c01_n028_wait
  c01_n010 c01_n014_turn c01_n018b_look c01_n019b_bell c01_n154b c02_n176_bill c02_bay7 c03_n795 c04_n005
  c04_n460 c04_n462 c04_n463 c04_n464 c04_n464_photo c04_n465 c04_n481
  c04_n562/c04_n560_palm c04_n562/c04_n561 c05_te_a009 c06_n369 c08_fe_13 c08_n150_watch
  c09_n243/c09_n236_draw c09_n243/c09_n242
  c09_n433 c09_n435 c09_n439_two c09_n440 c09_n524_two c09_n596 c09_n958 c10_end1_15 c10_s15p_open c11_b15_sign
  c11_b16_off c11_b16_socket c11_b16_seven c11_b16_back c11_b16_chair cast-7
  c01_n039 c01_n040_replay c01_n041_yes c02_n157_rice c03_n227_back c04_reboot_votes c06_n168_me c07_d20b_06 c11_b16_reboot_votes
`.trim().split(/\s+/)
const check=new Set([...controls,...Object.values(required).flatMap(ids=>ids.split(' '))])
const {game}=getContent({dev:true})
for(const [id,shot] of Object.entries(game.shots.nodes))if(shot.action||shot.reveal||shot.enter||shot.leave||shot.signal||shot.photos)check.add(id)
const suite=fixtures(game)
const {samples,frames}=suite
const args=process.argv.slice(2),proof=args.includes('--proof')
const wanted=args.filter(id=>!id.startsWith('--'))
if(![...check,...wanted].every(k=>samples.has(k)))explore(game,suite,550)
for(const [role,ids] of Object.entries(required)){
  for(const id of ids.split(' '))assert(frames.get(id)?.actors.some(a=>a.art===game.sprites[role]),id+' '+role)
}
const gestures=new Set()
for(const [key,f] of frames){
  if(args.includes('--all-remote')&&f.blocking.mode==='remote')check.add(key)
  if(key===f.node.id&&(f.node.choices||f.node.promptChallenge)&&f.actors.length)check.add(key)
  if(key===f.node.id&&!f.desk&&!f.blocking.portrait&&f.blocking.mode!=='remote'){
    for(const a of f.actors)if(a.art.action&&!gestures.has(a.art.file)){
      gestures.add(a.art.file)
      check.add(key)
    }
  }
}
const targets=wanted.length?wanted:[...check]
const entry=`
  import {Story} from './src/core/story.ts'
  import {Saves} from './src/core/saves.ts'
  import {currentFrame,imagesFor} from './src/core/frame.ts'
  import {Hotspots} from './src/ui/ink.ts'
  import {drawBackdrop,drawCast,pendingSeats} from './src/ui/stage.ts'
  import {reading,topBar} from './src/ui/reading.ts'
  import {WebDesk} from './src/platform/web-desk.ts'
  const canvas=document.querySelector('canvas')
  const c=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.lineJoin=c.lineCap='round'
  const hot=new Hotspots(), images=new Map()
  window.paint=async(mark,small,pixels)=>{
    const game=window.book
    const story=Story.restore(game,mark),frame=currentFrame(story)
    const saves=new Saves(game,{getStorage:()=>null,setStorage(){throw Error('unexpected save')}},small)
    const v={story,saves,game,frame,mode:'story',elapsed:7,time:7,full:true,visible:10000,small}
    const needed=imagesFor(game,frame)
    const desk=frame.desk?new WebDesk(game.manifest):undefined
    if(desk)await desk.preload()
    for(const src of needed)if(!images.has(src)){
      const img=new Image()
      img.src=src
      await img.decode()
      images.set(src,img)
    }
    // Measure where the renderer put each face, including portrait crops.
    const eyes=[],drawn=[],hands=[],draw=CanvasRenderingContext2D.prototype.drawImage
    c.drawImage=function(img,...box){
      if(!img.src||!img.src.startsWith(location.origin+'/assets/'))return draw.call(c,img,...box)
      const src=new URL(img.src).pathname.slice(1)
      drawn.push(src)
      const who=frame.actors.find(a=>a.art.file===src)
      if(who){
        const [sx,sy,sw,sh,x,y,w,h]=box.length===8?box:[0,0,img.naturalWidth,img.naturalHeight,...box]
        const [ax,ay]=who.art.eyes
        if(ay>=sy&&ay<sy+sh){
          const project=([u,v])=>new DOMPoint(x+(u-sx)*w/sw,y+(v-sy)*h/sh).matrixTransform(c.getTransform())
          const pt=project([ax,ay])
          eyes.push([who.id,Math.round(pt.x),Math.round(pt.y)])
          if(who.art.action&&!frame.desk&&!frame.blocking.portrait){
            const hand=project(frame.shot.detail?.actor===who.id?frame.shot.detail.point:who.art.action.gesture)
            hands.push([who.id,Math.round(hand.x),Math.round(hand.y),Math.round(project([ax,who.art.bottom]).y)])
          }
        }
      }
      return draw.call(c,img,...box)
    }
    const s={v,c,hot,get:src=>images.get(src)}
    // A CG can finish in the middle of a line that takes place later.
    // Verify that the new time and place wait until the picture changes.
    const checkTitle=shown=>{
      if(frame.lineId!=='c05_l035')return
      const write=CanvasRenderingContext2D.prototype.fillText
      let appeared=false
      c.save()
      c.fillText=function(word,...args){
        if(args[0]===111&&args[1]===66&&word===frame.date)appeared=true
        return write.call(c,word,...args)
      }
      try{topBar(s)}finally{c.fillText=write;c.restore();hot.reset()}
      if(appeared!==shown)throw Error('date crosses the sunset cut '+frame.lineId)
    }
    let first
    if(frame.shot.page){
      const cue=frame.shot.page,src=game.backgrounds[game.shots.pages[cue.id].plate]
      const bar=game.backgrounds[frame.blocking.inset]
      const sample=(sheet)=>{
        const n=drawn.length
        drawBackdrop(s)
        drawCast(s)
        if(drawn[n+1]!== (sheet?src:bar))throw Error('folio position '+frame.lineId)
        eyes.length=hands.length=0
      }
      v.full=false;v.elapsed=.84;v.visible=0
      sample(!cue.openAfter)
      if(pixels&&(cue.openAfter||cue.turnAt||typeof cue.lift==='string')){
        const a=document.createElement('canvas');a.width=480;a.height=270
        a.getContext('2d').drawImage(canvas,0,0,480,270)
        first=a.toDataURL('image/jpeg',.93)
      }
      v.full=true;v.visible=10000;v.elapsed=7
      sample(!cue.turnAt)
      const saved=images.get(src)
      images.delete(src);sample(false);images.set(src,saved)
    }
    if(frame.shot.reveal){
      const {from,after}=frame.shot.reveal
      const src=game.backgrounds[from],end=game.backgrounds[frame.plate]
      v.full=false
      v.visible=[...frame.text.slice(0,frame.text.indexOf(after)+after.length)].length
      const show=(expected)=>{
        const start=drawn.length
        drawBackdrop(s)
        if(drawn[start]!==expected)throw Error('reveal mismatch '+frame.lineId)
        const inset=frame.shot.reflection
        if(inset&&drawn.slice(start+1).includes(game.backgrounds[inset.plate])!==(expected===src))
          throw Error('reflection at wrong time '+frame.lineId)
      }
      if(frame.shot.reveal.timer){
        v.elapsed=frame.shot.reveal.timer-.26
        saves.prefs.motion=false
        show(end)
        saves.prefs.motion=true
      }
      if(frame.shot.reveal.sleep){
        const {ends,off,rect:[x,y,w,h]}=frame.shot.reveal.sleep
        const at=(t)=>{
          v.elapsed=t+(frame.sound.voiceDelay||0)
          show(src)
          return game.shots.lights.filter((_,i)=>{
            const [r,g,b]=c.getImageData(x+w*(i+1)/8,y+h/2,1,1).data
            return r+g+b>525
          })
        }
        for(const [j,[id,t]] of ends.entries()){
          const lit=at(t-.18)
          if(!lit.includes(id)||lit.length!==ends.length-j)throw Error('sleep order '+frame.lineId+' '+id+' '+lit)
        }
        if(at(off-.13).length)throw Error('still active '+frame.lineId)
        v.elapsed=ends.at(-1)[1]-.25+(frame.sound.voiceDelay||0)
        const wait=frame.shot.beats.find(([,time])=>time>v.elapsed)?.[0]||after
        v.visible=[...frame.text.slice(0,frame.text.indexOf(wait)+wait.length)].length
      }
      show(src)
      checkTitle(false)
      if(pixels){
        reading(s)
        const a=document.createElement('canvas')
        a.width=480;a.height=270
        a.getContext('2d').drawImage(canvas,0,0,480,270)
        first=a.toDataURL('image/jpeg',.93)
      }
      if(frame.shot.reveal.timer){
        v.visible=10
        v.elapsed=frame.shot.reveal.timer
        show(end)
      }else{
        const start=[...frame.text.slice(0,frame.text.indexOf(after)+after.length)].length
        v.visible=start+1
        // A rising figure is clipped over the unmoving foreground until
        // the last letter. Check both layers and the reduced-motion cut.
        const rise=frame.shot.reveal.rise
        if(rise){
          const motion=saves.prefs.motion
          saves.prefs.motion=false
          show(end)
          saves.prefs.motion=true
          if(start+rise.letters>[...frame.text].length)throw Error('rise exceeds line '+frame.lineId)
          for(let i=1;i<rise.letters;i++){
            v.visible=start+i
            const n=drawn.length
            show(src)
            if(drawn[n+1]!==end)throw Error('missing rising layer '+frame.lineId)
          }
          v.visible=start+rise.letters
          show(end)
          saves.prefs.motion=motion
        }
      }
      show(end)
      v.visible=0;v.hidden=true;show(end)
      v.hidden=false
      const saved=images.get(src)
      images.delete(src);show(end);images.set(src,saved)
      v.full=true;v.visible=10000;v.elapsed=7
    }
    let seated
    if(frame.shot.enter){
      const {actors,after}=frame.shot.enter
      v.full=false
      const at=frame.text.indexOf(after)
      if(at<0)throw Error('missing entry line '+frame.node.id)
      v.visible=[...frame.text.slice(0,at+after.length)].length-1
      if(desk&&frame.shot.beats){
        const {beats,enter}=frame.shot
        const previous=enter.knockAfter
        const offset=previous?frame.text.indexOf(previous)+previous.length:0
        const start=previous?beats.find(([m])=>m===previous)[1]:0
        const end=beats.at(-1)[1]
        if(end-start<2.999||end-start>3.06||offset/11>start+.001)throw Error('knock interval '+frame.node.id)
        const answer=v.visible
        v.visible=offset
        const active=seconds=>{
          v.elapsed=seconds
          const invitation=pendingSeats(s)
          if(!invitation)throw Error('vacated on knock '+frame.node.id)
          return invitation.lit
        }
        if(start&&active(start-.01)||!active(start)||!active(end-.01)||active(end))
          throw Error('light did not track the knock '+frame.node.id)
        v.visible=answer
        v.elapsed=end-.01
      }
      const image=drawBackdrop(s)
      if(desk){
        desk.draw(c,frame.node,v.elapsed,saves.prefs.motion,{key:frame.plate,image},pendingSeats(s))
        const pending=pendingSeats(s)
        for(const id of pending?.ids||[]){
          const occupant=desk.inspector.occupants.find(a=>a.id===id)
          if(!occupant||occupant.away)throw Error('missing before permission '+frame.node.id+' '+id)
          if(desk.inspector.state&&!desk.inspector.state.actors.has(id))throw Error('unpainted seat '+frame.node.id+' '+id)
        }
        if(frame.shot.enter.outAfter){
          for(const id of actors)if(!desk.inspector.occupants.find(a=>a.id===id)?.away)
            throw Error('still calling before arrival '+frame.node.id+' '+id)
        }
      }
      drawCast(s)
      seated=eyes.splice(0)
      hands.length=0
      for(const a of frame.actors){
        if(seated.some(e=>e[0]===a.id)===actors.includes(a.id))throw Error('early entry or missing witness '+frame.node.id+' '+a.id)
      }
      if(pixels&&!first){
        reading(s)
        const a=document.createElement('canvas')
        a.width=480;a.height=270
        a.getContext('2d').drawImage(canvas,0,0,480,270)
        first=a.toDataURL('image/jpeg',.93)
      }
      v.visible=10000;v.full=true;v.elapsed=7
    }
    const gone=frame.shot.leave?.actors||[]
    if(frame.shot.leave){
      const {after}=frame.shot.leave,at=frame.text.indexOf(after)
      if(at<0)throw Error('missing departure '+frame.node.id)
      v.full=false
      v.visible=[...frame.text.slice(0,at+after.length)].length-1
      drawBackdrop(s);drawCast(s)
      const together=eyes.splice(0)
      if(together.length!==frame.actors.length)throw Error('left too early '+frame.node.id)
      seated=together.filter(([who])=>!gone.includes(who))
      if(pixels&&!first){
        reading(s)
        const a=document.createElement('canvas')
        a.width=480;a.height=270
        a.getContext('2d').drawImage(canvas,0,0,480,270)
        first=a.toDataURL('image/jpeg',.93)
      }
      v.visible++
      for(const hidden of [false,true]){
        v.hidden=hidden
        drawBackdrop(s);drawCast(s)
        if(eyes.splice(0).some(([who])=>gone.includes(who)))throw Error('late exit '+frame.node.id)
      }
      v.full=true;v.hidden=false;v.visible=10000
    }
    hot.reset()
    c.save()
    const image=drawBackdrop(s)
    if(desk){
      desk.draw(c,frame.node,v.elapsed,saves.prefs.motion,{key:frame.plate,image},pendingSeats(s))
      for(const id of frame.node.omni?.away||[]){
        if(!desk.inspector.occupants.find(a=>a.id===id)?.away)throw Error('still in seat '+frame.node.id+' '+id)
        if(desk.inspector.state?.actors.has(id))throw Error('double appearance '+frame.node.id+' '+id)
      }
    }
    drawCast(s)
    c.restore()
    for(const [id,x,y] of seated||[]){
      if(!eyes.some(e=>e[0]===id&&e[1]===x&&e[2]===y))throw Error('seat changed during entrance '+frame.node.id+' '+id)
    }
    checkTitle(true)
    reading(s)
    if(frame.shot.photos){
      const pictures=game.shots.photoSets[frame.shot.photos].pictures
      const cells=hot.list.filter(o=>/^photo-[0-9]+$/.test(o.id))
      if(cells.length!==9||cells.some((o,i)=>o.id!=='photo-'+i||o.locked||
        !drawn.includes(game.backgrounds[pictures[i][0]])||
        hot.hit(o.x+o.w/2,o.y+o.h/2)!==o||hot.hit(o.x+o.w-8,o.y+o.h-8)!==o))
        throw Error('incomplete photo grid or covered image '+frame.lineId)
    }
    if(frame.shot.choiceBand==='upper'){
      const options=hot.list.filter(o=>o.id.startsWith('choice-'))
      if(options.length!==2||options[0].y!==options[1].y||options[0].x+options[0].w>=options[1].x||
        options.some(o=>o.y<0||o.y+o.h>250||hot.hit(o.x+o.w/2,o.y+o.h/2)!==o))
        throw Error('unusable upper choices or covered eyes '+frame.lineId)
    }
    if(frame.shot.device?.photo){
      const file=game.backgrounds[frame.shot.device.photo.plate]
      if(drawn.filter(f=>f===file).length!==2)throw Error('Missing attachment detail '+frame.node.id)
    }
    desk?.reset()
    const action=hot.active('interact')
    if(frame.shot.action){
      if(!action||action.label!==frame.shot.action.label)throw Error('Missing action '+frame.node.id)
      const {x,y,w,h}=action
      if(x<0||y<0||x+w>1920||y+h>1080||hot.hit(x+w/2,y+h/2)!==action)throw Error('Covered action '+frame.node.id)
    }
    let proof
    if(pixels){
      const shot=document.createElement('canvas')
      shot.width=480;shot.height=270
      shot.getContext('2d').drawImage(canvas,0,0,480,270)
      proof=shot.toDataURL('image/jpeg',.93)
    }
    if(images.size>22)images.clear()
    return {node:story.current.key,plate:frame.plate,remote:frame.blocking.mode==='remote',lcd:!!frame.shot.lcd,inset:!!frame.blocking.inset,actors:frame.actors.map(a=>a.id),drawn,needed,
      options:hot.list.filter(t=>t.id.startsWith('choice-')||t.id==='interact'),eyes,hands,gone,proof,first}
  }
`
const source=buildSync({stdin:{contents:entry,resolveDir:root,loader:'ts'},
  bundle:true,write:false,format:'esm',target:'es2022',platform:'browser',
  loader:{'.webp':'dataurl'}}).outputFiles[0].text
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
  const page=await browser.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/*',route=>{
    const url=new URL(route.request().url())
    if(url.origin!=='https://stage.invalid')return route.abort()
    if(url.pathname==='/')return route.fulfill({contentType:'text/html',body:
      '<meta charset="utf-8"><canvas width="1920" height="1080"></canvas>'})
    if(!/^\/assets\/(?:cg|backgrounds|characters)\/[\w/-]+\.webp$/.test(url.pathname))return route.abort()
    return route.fulfill({path:join(root,url.pathname),contentType:'image/webp'})
  })
  await page.goto('https://stage.invalid/')
  await page.addScriptTag({type:'module',content:source})
  await page.evaluate(book=>{window.book=book},game)
  let actors=0,choices=0
  const collisions=[]
  for(const small of [false,true]){
    await page.setViewportSize(small?{width:844,height:390}:{width:1600,height:900})
    for(const k of targets){
      const sample=samples.get(k)
      assert(sample,'No legal replay for '+k)
      const r=await page.evaluate(p=>window.paint(...p),[sample.mark,small,proof&&!small])
      assert.equal(r.plate,sample.plate,k)
      assert.equal(r.node,sample.mark.id,k)
      assert.deepEqual([...new Set(r.drawn)].sort(),[...new Set(r.needed)].sort(),k)
      assert.deepEqual(r.eyes.map(t=>t[0]).sort(),r.actors.filter(id=>!r.gone.includes(id)).sort(),k)
      for(const [id,x,y,bottom] of r.hands){
        if(r.actors.length>=5&&r.options.length)continue
        const label=[k,id,'gesture',x,y,'bottom',bottom].join(' ')
        if(r.lcd){
          // 1704's portrait monitor with the same camera crop as the room.
          if(x<357||x>617||y<258||y>656)collisions.push([label,'side monitor'])
        }else if(r.remote){
          const choice=r.options.some(o=>o.id.startsWith('choice-'))
          const cx=choice?554:960
          const half=choice?(r.inset||r.actors.length>1?470:355):r.inset?615:r.actors.length>1?540:348
          if(x<cx-half+25||x>cx+half-25||y<145||y>629)collisions.push([label,'remote'])
        }else if(x<25||x>1895||y<70||y>686||bottom<798)collisions.push([label])
        for(const opt of r.options)if(x+20>=opt.x&&x-20<=opt.x+opt.w&&y+20>=opt.y&&y-20<=opt.y+opt.h){
          collisions.push([label,small?'compact':'standard',opt.x,opt.y])
        }
      }
      for(const [id,x,y] of r.eyes){
        const label=k+' '+id+' '+x+' '+y
        assert(x>70&&x<1850&&y>164&&y<668,label)
        for(const opt of r.options)if(x+48>=opt.x&&x-48<=opt.x+opt.w&&y+38>=opt.y&&y-38<=opt.y+opt.h){
          collisions.push([label,small?'compact':'standard',opt.x,opt.y])
        }
        actors++
      }
      choices+=r.options.length
      if(r.first)console.log(k+'_before',r.first)
      if(r.proof)console.log(k,r.proof)
    }
  }
  assert(!errors.length,errors.join('\n'))
  assert.deepEqual(collisions,[],'button overlaps '+JSON.stringify(collisions.slice(0,12)))
  console.log('Chrome',browser.version(),game.manifest.version,targets.length,'Web frames × standard + compact',
    actors,'faces',choices,'buttons')
}finally{
  await browser.close()
}
