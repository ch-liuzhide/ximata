// Resolve the real Web frames. Neither player inputs nor saves are fabricated here.
// node --experimental-strip-types tools/web-staging/check-frames.mjs
import assert from 'node:assert/strict'
import {readFileSync, statSync} from 'node:fs'
import {join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {getContent, root} from '../web/content.mjs'
import {resolveFrame, imagesFor} from '../../src/core/frame.ts'

execFileSync('python3',['-B','tools/web-staging/build.py'],{cwd:root,stdio:'inherit'})
// Audits only visual dependencies, even when a sound take is unfinished.
const {game} = getContent({dev:true})
const {direction,shots,manifest,scenes,sprites} = game
const nodes = new Map(game.chapters.flatMap(ch=>ch.nodes.map(n=>[n.id,n])))
const all = [...nodes.keys()]
const scene = key=>game.sceneByNode[key]
const list = (...specs)=>specs.join(' ').split(/\s+/)
const fetch = id=> {
  const n=nodes.get(id)
  assert(n,id)
  return n
}
function descendants(...roots) {
  const seen=new Set()
  while(roots.length) {
    const id=roots.pop()
    if(seen.has(id))continue
    const n=fetch(id)
    seen.add(id)
    if(n.next)roots.push(n.next)
    for(const edge of [...(n.nextIf||[]),...(n.choices||[]),...(n.promptChallenge?.tags||[])])roots.push(edge.next)
  }
  return seen
}
assert.equal(descendants(manifest.chapters[0].entryNode).size,nodes.size,'Unconnected scene or missing story lead-in')
assert.equal(shots.rentalFlag,'flag_house_signed')
const handed=descendants('c04_n462','c11_b16_socket')
const blank = new Map(), sold = new Map()
const used = new Map(), sets = new Set(), seenFiles = new Set(), roomSets = new Set()
const signatures = new Set(), count = {desk:0,remote:0,stage:0,empty:0,cg:0,sky:0,cutaway:0,switched:0}
function asset(name) {
  assert(name)
  if(seenFiles.has(name))return
  assert(statSync(join(root,name)).size>0,name)
  seenFiles.add(name)
}
const validFields = new Set(list('bg saleBg saleCg mode cast moods portrait close desk cutaway inset crop'))
for(const group of ['scenes','nodes']) {
  for(const [id,row] of Object.entries(direction[group])) {
    assert(group==='nodes'?nodes.has(id):Object.hasOwn(scenes,id),id)
    for(const field of Object.keys(row))assert(validFields.has(field),id+' '+field)
    if(row.mode)assert(['stage','remote','empty'].includes(row.mode),id)
    if(row.cast)assert.equal(row.cast.length,new Set(row.cast).size,id)
    if(row.crop){
      const [zoom,x,y]=row.crop
      assert(zoom>=1 && x>=960/zoom && x<=1920-960/zoom && y>=540/zoom && y<=1080-540/zoom,id)
    }
    for(const key of ['bg','saleBg','inset'])if(row[key])assert(game.backgrounds[row[key]],id+' '+row[key])
    if(row.inset)assert(row.inset.startsWith('bg_sandbox_'),id)
  }
}
const catalog=JSON.parse(readFileSync(join(root,'studio/cast/catalog.json'),'utf8'))
const dark=new Set(catalog.entries.filter(e=>e.series==='dark').map(e=>e.key))
const main=new Set(catalog.cast.map(e=>e.id))
const byArt = new Map(Object.entries(sprites).map(([id,s])=>[s,id]))
const first = new Set(all.slice(all.indexOf('c01_n002a'),all.indexOf('c01_n016')+1))
assert(first.has('c01_n013_mute')&&first.has('c01_n014_turn'))
const desksOff=new Set(list('c01_n017a c01_n024a c01_n154b c01_n154b_1'))
const benches = new Set(), stars = new Set()
const required = list('bg_office_canteen_day bg_noodle_shop_night bg_metro_car_dusk bg_sandbox_claude_study',
  'bg_sandbox_gpt_nest bg_sandbox_gemini_loft bg_sandbox_qwen_pavilion bg_sandbox_grok_livehouse bg_faction_deepsea_vault',
  'bg_1704_pillow_day bg_1704_basin_day bg_metro_car_rain bg_corner_store_rain bg_storefront_night',
  'bg_home_corridor_rain bg_home_delivery_night bg_1704_counter_night',
  'bg_sandbox_deepseek_pantry bg_sandbox_doubao_hearth bg_1704_counter_day bg_home_landing_night',
  'bg_1704_mirror_day bg_rental_desk_day bg_rental_desk_night bg_private_moment_day',
  'bg_1704_foyer_day bg_1704_foyer_night bg_1704_lounge_night bg_1704_table_day bg_1704_table_night',
  'bg_rental_desk_powered_day bg_rental_desk_powered_night',
  'bg_private_moment_rain bg_1704_lamplight_night bg_east_bay_afternoon bg_east_bay_beach',
  'bg_rooftop_dusk bg_rooftop_cloudy bg_cafe_glazing_dusk bg_cafe_corner_day bg_cafe_night',
  'bg_audit_room_night bg_edge_room_night bg_hangzhou_desk_night bg_garage_study_dusk bg_starport_radio_dusk')
for(const id of all) {
  const n=fetch(id)
  const f=resolveFrame(game,n,[])
  const other=resolveFrame(game,n,[shots.rentalFlag])
  blank.set(id,f)
  sold.set(id,other)
  const {plate,actors,blocking:b,cg,desk,shot,cutaway}=f
  const cast=actors.map(a=>a.id)
  assert.equal(f.scene,scene(id),id)
  signatures.add(scene(id))
  // Independent checks of what is allowed in each foreground.
  const hidden = !!cg || !!shot.plate || b.mode==='empty'
  const expected=hidden?[]:(b.cast||n.stageCast||[]).filter(a=>!desk||n.omni?.away?.includes(a))
  assert.deepEqual(cast,expected,id)
  assert.equal(cast.length,new Set(cast).size,id)
  assert.deepEqual(other.actors,actors,id+' costume leak on room switch')
  if(first.has(id))assert(!cast.length&&desk&&!cutaway&&plate==='bg_desk_midnight'&&f.scene==='sc_c01_p11',id)
  if(cg)assert(!cast.length&&!desk,id)
  if(b.close)assert(cast.length<=2,id)
  if(b.portrait&&!hidden)assert.equal(cast.length,1,id)
  if(cutaway) {
    count.cutaway++
    assert(!desk,id)
  }
  if((n.desk||n.omni)&&!hidden)assert.equal(!desk,desksOff.has(id),id)
  if(desk) {
    assert(!b.inset&&b.mode!=='remote',id)
    assert(cast.length<=1,id)
    if(!n.omni)assert(!cast.length,id)
    for(const a of cast)assert(n.omni.away.includes(a),id)
  }
  if(b.mode==='remote'&&!hidden)assert(cast.length>0&&cast.length<=3,id)
  if(b.inset)assert(b.mode==='remote'&&!desk&&!cg&&!shot.plate,id)
  const type=cg?'cg':shot.plate?'sky':desk?'desk':b.mode==='remote'?'remote':cast.length?'stage':'empty'
  count[type]++
  if(id.startsWith('c10_'))assert(cast.every(role=>role==='claude')&&!desk,id+' replay is read-only')
  if(plate==='bg_office_day'&&cast.length)assert(b.mode==='remote',id+' character in the office')
  if(['bg_street_bench_day','bg_street_bench_dusk'].includes(plate)&&cutaway) {
    assert.deepEqual(cast,['doubao','deepseek'],id)
    benches.add(scene(id))
  }
  if(cast.includes('musk')) {
    assert(cutaway&&plate==='bg_starport_radio_dusk'&&cast.length===1,id)
    stars.add(scene(id))
  }
  if(cast.includes('liang')&&b.mode!=='remote')assert(cutaway&&plate==='bg_hangzhou_desk_night',id)
  if(cast.includes('huang')&&b.mode!=='remote')assert(cutaway&&plate==='bg_edge_room_night',id)
  if(cast.includes('dario'))assert(cutaway&&plate==='bg_audit_room_night'&&cast.length===1,id)
  if(cast.includes('alec'))assert(cutaway&&plate==='bg_garage_study_dusk'&&cast.length===1,id)
  if(cast.includes('cafe-staff')){
    const mood=b.moods?.['cafe-staff']
    assert(/^(lin|zhou)(_|$)/.test(mood),id)
    assert(shots.names['cafe-staff'][mood.split('_')[0]],id+' missing name')
    assert.equal(byArt.get(actors.find(a=>a.id==='cafe-staff').art),'cafe_'+(mood.includes('_')?mood:mood+'_base'),id)
  }
  if(plate.startsWith('bg_rental_'))assert(handed.has(id),id)
  if(b.saleCg){
    assert(b.saleBg&&cg&&game.manifest.cutaways[b.saleCg],id+' alternate window')
    assert.notEqual(cg,b.saleCg,id)
    assert.equal(other.cg,b.saleCg,id)
    assert.equal(other.plate,game.manifest.cutaways[b.saleCg].plate,id)
  } else if(cg)assert.equal(other.cg,cg,id)
  if(b.saleBg) {
    assert(handed.has(id),id+' signed but keys not handed over')
    assert(/^bg_rental_(desk_powered_(day|night)|lamplight_night|counter_(day|night)|table_(day|night)|rings_day|foyer_(day|night)|lobby_night|landing_night)$/.test(b.saleBg),id)
    if(!cg&&!shot.plate)assert.equal(other.plate,b.saleBg,id)
  } else assert.equal(plate,other.plate,id)
  if(other.plate!==plate)count.switched++
  if(handed.has(id)&&id!=='c09_n984')assert(!/^bg_(1704_|desk_|home_|building_lobby)/.test(other.plate),id+' old apartment after moving')
  for(const frame of [f,other]) {
    if(/^bg_rental_desk_(day|night)$/.test(frame.plate))assert(['c04_n462','c11_b16_socket'].includes(id),id+' unplugged')
    const images=imagesFor(game,frame)
    if(shot.foreground) {
      const insert=manifest.cutaways[shot.foreground.key]
      assert(insert&&game.backgrounds[insert.plate],id+' missing foreground')
      assert.equal(images[1+actors.length],game.backgrounds[insert.plate],id+' foreground layer')
    }
    if(shot.reveal){
      const completeAt=mark=>frame.text.indexOf(mark)+mark.length
      const wait=shot.enter&&actors.every(a=>shot.enter.actors.includes(a.id))&&
        completeAt(shot.enter.after)>completeAt(shot.reveal.after)
      assert((cg||(!desk&&(!actors.length||wait)&&!shot.reveal.rise))&&game.backgrounds[shot.reveal.from],id+' missing lead-in art')
      assert(images.includes(game.backgrounds[shot.reveal.from]),id+' lead-in not prefetched')
      assert(f.text.includes(shot.reveal.after),id+' missing reveal mark')
    }
    if(shot.record){
      const {key,view,labels,contacts,speakers,cursor,voice}=shot.record
      assert(frame.plate==='bg_desk_midnight'&&!frame.desk&&!frame.cg&&!actors.length,id+' recording outside main LCD')
      const take=manifest.cutaways[key]?.recording
      assert(take&&take.peaks.length===110&&take.peaks.every(v=>Number.isInteger(v)&&v>=0&&v<=100),id+' missing waveform')
      if(view==='contacts'){
        assert.equal(contacts.length,7)
        assert.equal(new Set(contacts).size,7)
        assert(contacts.every(k=>manifest.characters[k].displayName)&&labels.length===1)
        assert.equal(contacts.at(-1),'claude')
      }
      if(view==='list')assert.equal(labels.length,3)
      if(voice)assert(game.voice[id]&&cursor,id+' playback clock')
      if(cursor){
        assert.equal(cursor[0][0],0)
        assert(cursor.every(([s,p],i)=>s>=0&&p>=0&&p<=1&&(!i||s>cursor[i-1][0])),id+' invalid seek')
      }
      if(Array.isArray(speakers))assert(speakers[0]>=0&&speakers[1]>speakers[0],id+' cabinet turn')
      else assert(['tilted','level'].includes(speakers))
    }
    if(shot.signal){
      const row=shots.indicators[frame.plate]
      assert(row&&!frame.desk&&!frame.cg,id+' misplaced light')
      const [x,y,w]=row
      assert(x-w*3>0&&x+w*3<1920&&y>0&&y<700,id)
    }
    const attachment=shot.device?.photo?.plate
    if(attachment){
      assert.equal(id,'c01_n145')
      assert.equal(frame.plate,'bg_overpass_dusk')
      assert(images.includes(game.backgrounds[attachment]),id+' attachment not prefetched')
    }
    const detail=shot.lcd
    if(detail){
      assert.equal(frame.plate,'bg_desk_day')
      assert(!desk&&!cg&&!b.inset&&actors.length<2)
      assert(images.includes(sprites[detail.sprite].file))
      asset(sprites[detail.sprite].file)
      if(!used.has(detail.sprite))used.set(detail.sprite,[])
      if(frame===f)used.get(detail.sprite).push(id)
    }
    if(shot.reflection)assert(images.includes(game.backgrounds[shot.reflection.plate]),id)
    const page=shot.page&&shots.pages[shot.page.id].plate
    if(page)assert(images.includes(game.backgrounds[page]),id)
    const photos=shot.photos?shots.photoSets[shot.photos].pictures:[]
    if(photos.length){
      assert.equal(photos.length,9)
      assert(actors.length<2&&!desk&&!cg&&!b.inset&&!b.cutaway,id)
      if(n.choices)assert.equal(actors.length,0)
      for(const [still] of photos){
        assert(images.includes(game.backgrounds[still]),id+' photo not preloaded')
        asset('assets/cg/'+still+'.webp')
      }
    }
    assert.equal(images.length,1+actors.length+photos.length+(shot.foreground?1:0)+(b.inset?1:0)+(shot.reveal?1:0)+(attachment?1:0)+(detail?1:0)+(shot.reflection?1:0)+(page?1:0),id)
    for(const img of images)asset(img)
    for(const bg of [frame.plate,b.inset,attachment,page].filter(Boolean)){
      sets.add(bg)
      if(game.backgrounds[bg].startsWith('assets/backgrounds/')){
        roomSets.add(bg)
        asset('assets/backgrounds/'+bg+'.webp')
      }
    }
  }
  for(const actor of actors){
    const key=byArt.get(actor.art)
    assert(key&&!dark.has(key),id)
    const role=actor.id
    if(role==='grok'&&type!=='remote')assert(!['grok_base','grok_taunt_grin'].includes(key),id+' axe in real world')
    if(key.endsWith('_swim'))assert(/^c0[26]_bay/.test(id)&&plate.startsWith('bg_east_bay_'),id+' swimsuit')
    if(main.has(role)) {
      const hint=b.moods?.[role] || (actor.active?n.anchors?.emotion:undefined)
      if(hint)assert.equal(key,role+'_'+(direction.emotions[role][hint]||hint),id+' unexpected sprite fallback')
    }
    asset(actor.art.file)
    const row=used.get(key)||[]
    row.push(id)
    used.set(key,row)
  }
}
assert.equal(signatures.size,Object.keys(scenes).length)
// A change of camera can change the reading order. On a fixed camera the
// people who stay in frame must not exchange seats on a dialogue branch.
for(const map of [blank,sold])for(const [id,a] of map){
  const n=fetch(id)
  const to=[n.next,...[...(n.nextIf||[]),...(n.choices||[]),...(n.promptChallenge?.tags||[])].map(x=>x.next)]
  for(const step of to.filter(Boolean)){
    const b=map.get(step)
    if(a.plate!==b.plate||a.desk!==b.desk||(a.blocking.mode||'stage')!==(b.blocking.mode||'stage')||
       !!a.blocking.portrait!==!!b.blocking.portrait)continue
    const before=a.actors.map(r=>r.id),after=b.actors.map(r=>r.id)
    assert.deepEqual(before.filter(r=>after.includes(r)),after.filter(r=>before.includes(r)),id+' → '+step+' swapped places')
  }
}
for(const id of list('c06_n852 c06_n853 c06_n854 c06_n855')){
  assert.equal(blank.get(id).cg,'cg_deepseek_downstairs')
  assert.equal(sold.get(id).cg,'cg_deepseek_treetops')
}
for(const id of list('c01_n020c_home c06_n221'))assert.equal(blank.get(id).plate,'bg_1704_screen_night')
assert.equal(benches.size,13,'Every route sees its own bench scene')
assert.equal(stars.size,6,'Only the six radio inserts may show the father')
for(const name of required)assert(sets.has(name),name)
for(const key of Object.keys(sprites))assert(used.has(key),'Unseen '+key)
for(const key of dark)assert(!sprites[key],key)

const castAt=id=>blank.get(id).actors.map(a=>byArt.get(a.art))
const noCast=(...ids)=>{for(const id of ids)assert.deepEqual(castAt(id),[],id)}
const only=(id,...actors)=>assert.deepEqual(castAt(id),actors,id)
const shot=(id,plate)=>assert.equal(blank.get(id).plate,'bg_'+plate,id)
const dress=(id,token)=>assert(castAt(id).includes(token),id+' '+token)
for(const id of first)noCast(id)
// No chat or interaction before the protagonist introduces himself.
for(const id of ['c01_n001','c01_p_work','c01_p02']){
  shot(id,'1704_pillow_day')
  const frame=blank.get(id)
  assert(!frame.shot.device&&!frame.shot.action,id)
}
assert.equal(blank.get('c01_p03').shot.device.view,'group')
assert.equal(blank.get('c01_p04').cg,'cg_host_volume_twelve')
assert.equal(blank.get('c01_p04').shot.action.icon,'upload')
shot('c01_p04_hand','1704_basin_day')
for(const {next} of fetch('c01_p04_hand').choices){
  shot(next,'desk_day')
  assert.equal(blank.get(next).shot.device.view,'local')
}
// The person on the phone is not in the room. A desk sprite may only
// appear after leaving its own window and must disappear on return.
function call(id,...roles){
  const f=blank.get(id)
  assert.equal(f.blocking.mode,'remote',id)
  assert(!f.desk,id)
  assert.deepEqual(f.actors.map(a=>a.id),roles,id)
}
noCast('c01_n038','c01_n038a','c01_n041a','c09_n596','c10_s31_private')
noCast('c01_n145')
noCast('c09_n149')
assert(!blank.get('c09_n642_save').blocking.inset)
assert.equal(blank.get('c09_n643').blocking.inset,'bg_sandbox_doubao_hearth')
const bedtime=blank.get('c01_n037_group')
assert.equal(bedtime.shot.device.view,'group')
for(const {label,next} of bedtime.node.choices){
  const reply=blank.get(next)
  assert.equal(reply.plate,bedtime.plate)
  assert.equal(reply.shot.device.entries[0][2],label)
  assert.equal(reply.node.next,'c01_n037_dark')
}
assert.equal(bedtime.plate,'bg_1704_pillow_night')
assert(!blank.get('c01_n037_dark').shot.device)
for(const suffix of list('n156 n157 n158 n159 n159_1 n159_2')){
  const f=blank.get('c01_'+suffix)
  assert.deepEqual(f.blocking.crop,blank.get('c01_n156').blocking.crop)
  assert.equal(f.shot.lcd.sprite,suffix.includes('_')?'deepseek_steam_busy':'gemini_base')
  assert.equal(!!f.shot.lcd.crown,suffix==='n159_2')
}
assert(!blank.get('c01_n159_spoon').shot.lcd)
assert.equal(blank.get('c01_n145').shot.device.photo.plate,'bg_faction_deepsea_vault')
for(const [id,key] of Object.entries({
  c03_n486:'gpt_nest',c05_n099:'gemini_loft',c05_f080:'gemini_loft',
  c07_d15d_x_01:'grok_livehouse',c07_d15d_seat:'grok_livehouse',c08_n138:'qwen_pavilion',c08_n248:'qwen_pavilion'
})){
  assert.equal(blank.get(id).blocking.inset,'bg_sandbox_'+key,id)
  assert.equal(blank.get(id).blocking.mode,'remote',id)
}
for(const [mood,names] of Object.entries({
  tailpoint:'n039',focused:'n039a n040 n040_press',bashful:'n039b',
  listen:'n040_letter n040_note',playback:'n040_share n040a n040c n040e',
  mouth:'n040_replay n040_lips',bright:'n040_smile n041_yes'
})){
  for(const suffix of names.split(' ')){
    const id='c01_'+suffix
    assert(blank.get(id).desk,id)
    only(id,'deepseek_'+mood)
  }
}
assert.equal(blank.get('c01_n040_replay').voice,'vo_lin_follow')
assert.notEqual(blank.get('c01_n040a').voice,blank.get('c01_n040_replay').voice)
noCast('c01_n018b3','c01_n018b_bead','c01_n018b_swap','c01_n028_empty')
only('c01_n045_size','doubao_measure')
noCast('c01_n045_turn')
only('c01_n045_spoon','gemini_spoon')
shot('c01_n017a','1704_last_meatball_night')
assert.equal(blank.get('c01_n017a').shot.video,'vid_host_1704_last_meatball')
assert(blank.get('c01_n017a_spoon').desk)
only('c01_n045_note','gemini_spoon')
for(const id of list('c01_n045_round c01_n045_two'))assert.equal(blank.get(id).cg,'cg_gemini_rice_balls',id)
assert(!blank.get('c01_n045_fan').cg)
assert.equal(blank.get('c01_n214').shot.reveal.from,'bg_1704_seven_cups_night')
shot('c03_n691','1704_slippers_night')
for(const id of list('c03_n689 c03_n690 c03_n692'))assert.notEqual(blank.get(id).plate,'bg_1704_slippers_night',id)
for(const id of list('c06_n824 c06_n825'))assert.equal(blank.get(id).cg,'cg_deepseek_tomorrow',id)
assert.equal(blank.get('c06_n833').shot.pen.writeAfter,false)
assert(blank.get('c06_n834').shot.pen.writeAfter)
assert.equal(blank.get('c06_n835').shot.pen,undefined)
for(const [keys,plate] of [
  ['c01_n135 c01_n136','bg_1704_floor_day'],
  ['c01_n214 c01_n215','bg_1704_rack_night'],
  ['c01_n037_dark c10_s01z_03','bg_1704_pillow_night']
]){
  for(const id of list(keys)){
    assert.equal(blank.get(id).plate,plate,id)
    assert.equal(blank.get(id).actors.length,0,id)
  }
}
for(const id of list('c01_n137 c01_n138c'))only(id,'chatgpt_level')
for(const id of list('c01_n082b c01_n082b1 c01_n082b2'))only(id,'doubao_pair')
only('c01_n064_soup','qwen_soup')
assert(!castAt('c01_n064_bowl').includes('qwen_soup'))
only('c01_n064_bet_steam','qwen_twopalms')
only('c01_n078teaa1','qwen_shield')
only('c01_n082d','deepseek_pair','grok_pair')
for(const [keys,plate] of [
  ['n078teaa2','fan_ears'],['n078tea_pour n078tea_ask','two_cups'],
  ['n078tea_tell n078tea_slow n078tea_hide','fan_slow'],['n078teab1 n078teab2 n078teab3','eight']
])for(const suffix of keys.split(' '))assert.equal(blank.get('c01_'+suffix).plate,'cg_qwen_'+plate)
assert(!manifest.cutaways.cg_qwen_fan_open)
for(const [where,examples] of Object.entries({
  film_counter_day:'c02_n054 c02_n055 c02_n059 c02_n060_stop c10_s30_01 c10_s30_no_test c10_s30_02',
  film_phones_day:'c02_n057 c02_n058',film_counter_dusk:'c02_n151_stall c06_n732 c06_n743',
  film_counter_night:'c05_n172 c05_n186',bookshop_day:'c10_s30_03',
  '1704_counter_night':'c03_n449_dishes c03_n449_wash c03_n449_story c03_n500_bite c03_n500_stay',
  '1704_window_night':'c03_n449_park c03_n449_bet',desk_midnight:'c10_s11x_06 c10_s11z_01 c10_s11z_02',
  overpass_walk_storm:'c09_n394 c09_n398',eighty_steps_dusk:'c09_n231 c09_n233',
  office_cola_dusk:'c10_s24_04 c10_s24_05'
}))for(const id of examples.split(' '))shot(id,where)
assert.equal(blank.get('c02_n056').plate,'cg_gemini_first_row')
for(const k of ['c02_n054','c02_n055','c02_n056'])assert(blank.get(k).cutaway)
assert(!blank.get('c02_n057').cutaway)
noCast('c02_n056','c02_n057')
only('c02_n058','film_li_pause')
for(const id of list('c02_n157_rice c06_n168_count c06_n168_me c06_n169'))call(id,'liang')
for(const [topic,role] of Object.entries({ds:'deepseek',radio:'grok',tea:'qwen'}))call('c02_invite_'+topic+'_1',role)
for(const [i,role] of ['chatgpt','claude','gemini','deepseek','grok','qwen','doubao'].entries()){
  for(const n of [1,2])call('c0'+(i+3)+'_d19_return'+n,role)
}
for(const when of ['night','later','tap','back'])call('c03_n227_'+when,'chatgpt')
for(const suffix of ['01','02','03','x_01','x_02','x_03','05','04'])call('c07_d20b_'+suffix,'grok')
call('c07_d20b_06','grok','deepseek','claude')
for(const [part,time] of [['c04_','day'],['c11_b16_','night']]){
  for(const suffix of list('ask noodle takeout powder again askme home votes')){
    const id=part+'reboot_'+suffix
    call(id,'deepseek')
    shot(id,'rental_desk_powered_'+time)
    assert.equal(sold.get(id).plate,blank.get(id).plate)
  }
}
for(const id of list('c10_s28w_stop c10_s28w_return c10_end1_12 c10_end1_decline')){
  assert.deepEqual(blank.get(id).actors.map(a=>a.id),['claude'],id)
}
shot('c01_n010','desk_midnight')
shot('c01_n014_turn','desk_midnight')
// His hands lower the receipt before choosing how to answer. Keep both desk targets available.
for (const id of ['c01_n028_fear','c01_n028_also']) assert.equal(blank.get(id).plate,'cg_claude_fear',id)
for (const frames of [blank,sold]) {
  const wait=frames.get('c01_n028_wait')
  assert(wait.desk,'receipt hides mic and camera')
  assert.equal(wait.shot.foreground?.key,'cg_claude_fear','keep the lowered note over the desk')
}
// Cross the street before taking a seat. The other choice stays indoors.
for (const id of list('c01_n051 c01_n051a c01_n052')) shot(id,'crossing_day')
shot('c01_n052a','cafe_morning')
// The window is an exterior shot. At table four the bar and bell door stay behind the speakers.
for(const id of list('c03_n018 c03_n363 c03_n365 c03_n563 c03_n565 c03_n450 c03_n650 c03_n659',
  'c04_n379 c07_fe_m01 c08_n019 c08_n257 c08_n260 c08_n261 c08_l_061 c08_f_061 c09_n020 c09_n185'))
  shot(id,'cafe_interior_dusk')
for(const id of list('c08_n262 c08_n263 c08_n264 c08_n265 c08_n266 c08_n267 c08_n268 c09_n336 c09_n688'))
  shot(id,'cafe_night')
shot('c08_n269','overpass_night')
// Day 21's two sofa scenes flank the entire romance route in source order.
for(const path of ['l','f']){
  shot('c07_'+path+'21_10','1704_lounge_night')
  shot('c07_'+path+'23b_01','rooftop_cloudy')
  shot('c07_'+path+'29a_01','1704_fridge_day')
  assert.ok(blank.get('c07_'+path+'29a_01').shot.cards)
}
for(const id of ['c09_n951_door','c09_n951_first']){
  assert.equal(blank.get(id).plate,'bg_1704_foyer_night',id)
  assert.equal(sold.get(id).plate,'bg_rental_foyer_night',id)
}
for(const id of ['c05_l170','c05_l170_tea']){
  shot(id,'1704_table_day')
  assert.equal(sold.get(id).plate,'bg_rental_table_day',id)
}
shot('c09_n913','1704_foyer_day')
shot('c09_n918','home_landing_day')
assert(!blank.get('c09_n918').blocking.crop)
for(const id of ['c03_n759','c08_fd30_06','c09_n939_door']){
  shot(id,'home_landing_night')
  assert.equal(sold.get(id).plate,'bg_rental_landing_night',id)
}
for(const id of ['c06_friend_photo','c06_n784','c06_n860'])assert.equal(sold.get(id).plate,'bg_rental_lobby_night',id)
assert.equal(sold.get('c09_n984').plate,'bg_building_lobby_night')
shot('c09_n919','overpass_dusk')
for (const id of list('c03_n527 c03_n532_glance c03_n730 c03_n736')) {
  shot(id,'1704_table_night')
  assert.equal(sold.get(id).plate,'bg_rental_table_night',id)
}
for (const id of ['c06_n764','c06_n765']) assert.equal(sold.get(id).plate,'bg_rental_counter_day',id)
for(const id of list('c01_n083_rest c06_bay_home c08_n111 c09_n335_toast')) shot(id,'desk_dusk')
for(const id of list('c09_n951_corner c09_n954 c09_n957')) shot(id,'newsstand_night')
for(const id of list('c05_fe_end001 c05_fe_end012')) shot(id,'cafe_afterhours_night')
for(const id of list('c09_n425 c09_n428 c09_n773 c09_n776')) shot(id,'street_bench_day')
for(const id of list('c09_n429 c09_n777 c03_n437 c06_n648 c07_l25b_cut_01')) shot(id,'street_bench_dusk')
shot('c09_n920','cafe_glazing_dusk')
for(const id of ['c09_n925','c09_n983'])shot(id,'eighty_steps_night')
shot('c09_n984','building_lobby_night')
shot('c09_n985','noodle_shop_night')
assert.equal(blank.get('c09_n986').plate,'cg_doubao_sketch_bag')
for(const [frames,room] of [[blank,'desk_day'],[sold,'rental_desk_powered_day']]){
  assert.equal(frames.get('c04_n547').plate,'bg_'+room)
  assert.equal(frames.get('c04_n547').actors.length,0)
}
for(const id of list('c03_n233 c03_n660 c03_n663 c05_f034 c09_n224 c09_n920'))
  assert.match(blank.get(id).plate,/^bg_cafe_(?:window|glazing)_dusk$/,id)
shot('c02_n179','building_lobby_night')
for(const call of ['c07_te_ind_d1','c07_te_sty_d1']){
  const callers=[...nodes.values()].filter(n=>n.next===call)
  assert.equal(callers.length,call==='c07_te_ind_d1'?1:2)
  for(const frames of [blank,sold]){
    const phone=frames.get(call)
    assert.equal(phone.blocking.mode,'remote',call)
    for(const n of callers){
      assert.equal(phone.plate,frames.get(n.id).plate,call+' from '+n.id)
      assert.deepEqual(phone.blocking.crop,frames.get(n.id).blocking.crop,call+' crop')
    }
    const street=frames.get(fetch(call).next)
    assert.equal(street.blocking.mode??'stage','stage',call)
    assert.deepEqual(street.actors.map(a=>a.id),['grok'],call)
    assert.notEqual(phone.plate,street.plate,call)
  }
}
assert.match(fetch('c02_n179').location,/归途/)
for (const id of list('c04_n093 c04_n095 c04_n096 c04_n097')) {
  shot(id,'desk_dusk')
  assert.match(fetch(id).location,/书桌/)
}
shot('c04_n094','rooftop_dusk')
assert.match(fetch('c04_n094').location,/天台/)
assert.deepEqual(blank.get('c04_n094').actors.map(a=>a.id),['grok'])
for (const id of list('c09_n477 c09_n477_ask c09_n477_oops')) {
  shot(id,'desk_midnight')
  assert(blank.get(id).cutaway,id)
  assert.deepEqual(blank.get(id).actors.map(a=>a.id),['doubao'])
}
for (const id of list('c09_n476 c09_n478')) {
  shot(id,'eighty_steps_night')
  assert(!blank.get(id).cutaway,id)
}
for(const [plate,nodes] of Object.entries({
  copyshop_dusk:'c03_n066 c05_n079_print c06_n072_head c06_n751 c06_n754 c07_d16c_01 c08_n064_print',
  overpass_dusk:'c03_n067 c03_n072 c06_n753 c07_d21b_01',
  film_counter_dusk:'c03_n072_call c03_n075',
  van_day:'c04_n461',
  comic_market_day:'c09_n048 c09_n055_cart c09_n070',
  newsstand_night:'c09_n958 c09_n962 c09_n975',
  chestnuts_night:'c09_n351 c09_n600 c09_n683_shop c09_n702',
  eighty_steps_night:'c09_n284 c09_n356 c09_n601 c09_n983',
  tea_lantern_rain:'c08_n277 c08_n282 c08_d19_confess c08_l_001 c08_f_001',
  market_fork_night:'c06_n207 c06_n210',
  wonton_night:'c06_near_street c06_near_taste c05_l162',
  wonton_order_night:'c05_n147_boil c09_n137',
  bakery_day:'c05_n079 c05_n079_topic',
  bakery_night:'c03_n664 c03_n665',
  rice_night:'c06_n097 c06_rice_bag',
  fruit_day:'c10_s07_01 c10_s07_05',
  bun_stall_night:'c06_n441 c06_n672',
  hardware_night:'c06_n452 c06_n455_range',
  building_lobby_day:'c09_n071 c10_b30_03',
  building_lobby_dusk:'c07_d21b_02 c10_s30_04',
  building_lobby_night:'c05_n298 c05_l012 c05_f001 c06_n213 c09_n710',
  crossing_dusk:'c08_n106 c05_n142 c03_n130 c04_n121 c06_n143 c07_d19b_02 c09_n131',
  crossing_night:'c08_n112',
  overpass_walk_day:'c10_s07_06',
  overpass_walk_dusk:'c04_n295 c03_n163 c05_n079_bridge c05_n084 c06_n072',
  overpass_walk_night:'c09_n686 c10_s27_02',
  tea_shop_night:'c08_te_13 c08_tes_13',
  office_lift_dusk:'c10_s24_01 c10_s24_03',
  boxes_dusk:'c02_n150',
  overpass_clear_night:'c05_n170 c08_te_06',
  fried_noodles_dusk:'c10_s04_01 c10_s04_08',
  overpass_storm_dusk:'c06_n386 c06_n622 c07_l24c_01 c07_f24c_01 c09_n738 c09_n742',
  building_hall_night:'c01_n122_2 c01_n122_3',
  building_lift_night:'c03_n143 c05_n295 c05_n296 c05_n297 c06_n389',
  '1704_lounge_day':'c01_n078game c09_n366',
  '1704_table_day':'c06_n773 c09_n374',
  '1704_counter_day':'c06_n764',
  home_landing_night:'c05_f010 c05_l013'
}))for(const id of list(nodes))shot(id,plate)
for(const [key,nodes] of Object.entries({
  claude_casual_stop:'c10_end1_04 c10_end1_ask',
  claude_casual_clock:'c10_end1_11 c10_end1_decline',
  claude_casual_verse:'c10_end1_answer c10_end1_answer2',
  claude_casual_goodbye:'c10_end2_09',
  deepseek_casual_smile:'c06_near_taste',
  deepseek_casual_shy:'c06_d19_answer',
  deepseek_casual_map:'c06_n213 c06_d19_menu',
  deepseek_tailpoint:'c06_proof_tail',
  doubao_chin:'c09_n177',
  grok_howl:'c01_n078game4 c07_d15c_05',
  grok_casual_laugh:'c04_n018 c03_n705',
  grok_casual_interested:'c04_n265',
  chatgpt_bookpencil:'c03_n170_home c03_n170_check',
  chatgpt_bookhug:'c03_n804 c03_n805',
  gemini_flyaway:'c05_n138 c05_ls022',
  gemini_viewfinder:'c05_n177 c05_n180',
  gemini_review:'c05_n126 c05_n181 c05_n183',
  film_li_wave:'c01_n084_2 c07_d18e_x_01',
  film_li_pause:'c05_n181 c07_fe_m06',
  film_li_align:'c05_n177 c05_n180',
  rider_qiang_order:'c09_n185',
  rider_qiang_ask:'c09_n185_order c09_n186 c07_fe_m06',
  rider_qiang_book:'c09_n850',
  cafe_zhou_slip:'c05_l096 c05_f127 c07_l26a_03',
  cafe_zhou_water:'c04_n379',
  cafe_zhou_listen:'c04_n380 c05_f126 c07_l26a_01',
  cafe_lin_proof:'c05_f091 c05_f092 c05_l060',
  cafe_lin_free:'c05_f090 c05_f093 c09_n472',
  doubao_casual_hush:'c09_n607',
  doubao_loops:'c09_n366 c09_n369',
  qwen_tap:'c08_n130 c08_n131',
  qwen_barrier:'c08_n265',
  qwen_shaky:'c08_fd30_12 c08_fd30_16',
  doubao_scarf_book:'c09_n962',
  doubao_scarf_offer:'c09_n975',
  doubao_casual_share:'c09_n603 c09_n608'
}))for(const id of list(nodes))dress(id,key)
for(let i=963;i<=974;i++){
  const key='c09_n'+i
  const moment=i<967?'half_scarf':i<970?'silent_walk':'cuecard_heart'
  assert.equal(blank.get(key).plate,'cg_doubao_'+moment,key)
  noCast(key)
}
for (const id of list('c07_f30a_app5 c07_f30a_sty5 c08_l_007 c08_l_007_laps')) shot(id,'storefront_night')
noCast('c07_f30a_app5','c07_f30a_sty5')
for (const id of list('c08_l_008 c08_l_008_free')) shot(id,'desk_midnight')
for (const id of list('c08_f_007 c08_f_008')) shot(id,'home_corridor_rain')
shot('c09_n827','desk_midnight')
assert.equal(blank.get('c09_n827').blocking.mode,'stage')
noCast('c01_n017a3','c01_n018a')
only('c01_n018a1','doubao_flinch')
only('c01_n018b_look','qwen_palm')
for(const id of all.slice(all.indexOf('c01_n018b'),all.indexOf('c01_n019b_yes')+1)){
  const f=blank.get(id)
  if(!f.cg)assert(f.desk&&f.plate==='bg_1704_mouse_floor_night',id+' mouse came back')
}
assert.equal(blank.get('c01_n019b_wait').plate,'bg_desk_midnight')
assert.equal(blank.get('c06_sat_after').plate,'bg_1704_rings_day')
assert.equal(sold.get('c06_sat_after').plate,'bg_rental_rings_day')
for(const id of list('c06_n782 c06_sat_early2 c06_sat_stamp2')){
  for(const map of [blank,sold])assert.equal(map.get(id).plate,'bg_eatery_afternoon')
}
noCast('c01_n019b_wait_hall','c01_n019b_pickup')
shot('c01_n019b_wait_hall','home_corridor_rain')
shot('c01_n019b_pickup','home_delivery_night')
noCast('c01_n019b_map')
assert.equal(blank.get('c01_n019b_map').plate,'cg_qwen_glance')
only('c01_n019b_bell','qwen_manager_ready')
only('c01_n019b4','qwen_manager_ready')
only('c01_n018c2','grok_unarmed')
only('c01_n154a','deepseek_bow')
only('c01_n153b','deepseek_bow')
assert.equal(blank.get('c01_n154b').blocking.inset,'bg_sandbox_deepseek_pantry')
for(const id of ['c02_n176_bill','c02_n176_run','c02_n176_next']){
  only(id,'film_li_base')
  assert.equal(blank.get(id).blocking.mode,'remote')
}
for(const id of ['c02_n176_stop','c03_n031','c03_n289','c05_f188','c08_n150_look','c08_n150_pass']){
  assert.equal(blank.get(id).blocking.mode,'remote',id)
}
for(const id of ['c03_n073','c03_n125','c03_n150'])assert(!castAt(id).some(k=>k.endsWith('_casual')),id)
noCast('c02_bay7','c03_n029','c03_n278','c04_n115','c08_n150_home','c09_n618')
for(const id of ['c02_bay','c02_bay_gold5'])assert(castAt(id).every(a=>a.endsWith('_casual')),id)
for(const id of ['c02_bay8','c06_bay1'])only(id,'grok_swim')
for(const id of ['c03_n390','c03_n590','c06_n507','c06_n729'])shot(id,'1704_counter_day')
for(const id of ['c03_n440','c03_n640','c04_n360','c05_l073','c05_f103','c06_n422','c06_n651',
  'c07_l25b_ret_01','c07_f25b_ret_01','c08_l_046','c08_f_046','c09_n430','c09_n778']){
  shot(id,'1704_foyer_night')
  assert(!blank.get(id).cutaway,id)
}
noCast('c03_n432','c03_n632','c04_n448','c06_n639','c06_n640','c06_n641','c09_n430','c09_n778')
only('c03_n795','chatgpt_listening')
only('c03_n818','chatgpt_base')
for(const k of list('c03_n321 c03_n324 c03_d19_confess c03_n332 c03_n339 c03_n340 c03_n341'))
  shot(k,'1704_lamplight_night')
for(const k of list('c03_n321 c03_n322 c03_n339'))
  assert.equal(blank.get(k).shot.detail?.actor,'chatgpt')
assert(!blank.get('c03_n324').shot.detail)
only('c04_n005','claude_foggy_shy')
assert(!castAt('c04_n006').includes('claude_foggy_shy'))
// The final line follows two different inserts. Preserve the branch just seen
// even when a read-back page is rendering an earlier node of the story.
for(const previous of ['c04_n560_palm','c04_n561']){
  assert.equal(fetch(previous).next,'c04_n562')
  for(const flags of [[],[shots.rentalFlag]]){
    const follow=resolveFrame(game,fetch('c04_n562'),flags,undefined,fetch(previous))
    assert(fetch(previous).anchors?.cg)
    assert.equal(follow.cg,fetch(previous).anchors.cg)
    assert.equal(follow.plate,blank.get(previous).plate)
    assert(!follow.desk&&!follow.actors.length)
  }
}
assert.notEqual(blank.get('c04_n560_palm').plate,blank.get('c04_n561').plate)
for(const flags of [[],[shots.rentalFlag]]){
  const after=id=>resolveFrame(game,fetch('c09_n243'),flags,undefined,fetch(id))
  const table=after('c09_n236_draw'),offer=after('c09_n242')
  assert.deepEqual(table.shot.enter.actors,['qwen'])
  assert.deepEqual(offer.shot.enter.actors,['doubao','qwen'])
  assert.equal(table.shot.signal.lights.length,5)
  assert(!table.shot.signal.lights.includes('doubao'))
  assert.equal(offer.shot.signal.lights.length,6)
  assert.equal(resolveFrame(game,fetch('c06_proof_money'),flags).plate,
    flags.length?'bg_rental_foyer_day':'bg_1704_foyer_day')
}
noCast('c09_n242','c06_proof_owner','c06_proof_quiet','c06_friend_help','c07_l21_10','c05_f011')
assert.equal(blank.get('c09_n244').actors.length,7)
for(const id of list('c02_n021_parts c02_n034 c04_n511'))assert.equal(blank.get(id).blocking.mode,'remote',id)
for(const id of list('c04_n508 c04_n509 c04_n510 c04_n515'))assert.deepEqual(blank.get(id).actors.map(a=>a.id),['claude'])
for(const id of list('c09_n893 c09_n899 c09_n901 c09_n903'))assert.deepEqual(blank.get(id).actors.map(a=>a.id),['doubao'])
for(const k of list('c03_n027 c05_lc005 c05_ls005 c05_f065 c06_n383 c06_n613 c09_n390 c09_n732'))
  dress(k,'grok_casual_uneasy')
only('c06_n033','deepseek_emptyhand')
only('c06_n364','deepseek_bashful')
only('c06_n366','deepseek_bashful')
for(const id of ['c05_te_a009','c05_te_b007','c05_te_c006'])assert(!castAt(id).includes('gemini_casual'))
only('c07_d17c_a1','grok_tender')
only('c07_te_clink01','grok_unarmed')
for(const id of ['c07_l23b_06','c07_f23b_06'])assert(blank.get(id).cg)
only('c08_n143','liang_base')
assert.equal(blank.get('c08_n143').blocking.mode,'remote')
only('c08_n150','deepseek_focused')
noCast('c08_n150_off','c08_n150_watch')
only('c08_n150_blue','deepseek_focused')
for(const id of ['c08_fe_13','c08_fes_13'])only(id,'qwen_composed')
for(const id of ['c08_l_050_x5','c08_f_050_x5'])noCast(id)
for(const id of ['c08_l_051','c08_f_051'])assert.equal(blank.get(id).actors[0].id,'qwen')
for(const id of ['c09_n433','c09_n434','c09_n435','c09_n436','c09_n437','c09_n438','c09_n439','c09_n439_draw','c09_n439_one','c09_n439_two']){
  assert(!blank.get(id).actors.some(a=>a.id==='deepseek'),id)
}
for(const id of ['c09_n439_draw','c09_n439_one','c09_n439_two']) {
  assert.deepEqual(blank.get(id).actors.map(a=>a.id),['doubao'],id)
  assert(!blank.get(id).cg,id)
}
noCast('c09_n524','c09_n524_two')
dress('c09_n440','deepseek_emptyhand')
for(const [id,key] of Object.entries({c05_l034_pair:'gemini_side_by_side',c05_l034_again:'gemini_lookback',c08_n064_seven:'grok_across'})){
  assert.equal(blank.get(id).plate,'cg_'+key,id)
  noCast(id)
}
assert.equal(blank.get('c05_l035').shot.reveal.from,blank.get('c05_l034_again').plate)
assert.equal(blank.get('c08_n064_seven').shot.reveal.from,blank.get('c08_n064_print').plate)
for(const suffix of ['delete','take','keep'])only('c03_n511_'+suffix,'chatgpt_casual')
const sleeping=blank.get('c03_n511_read')
assert.equal(sleeping.plate,'cg_chatgpt_asleep')
assert.equal(sleeping.shot.reveal.from,blank.get('c03_n511_keep').plate)
assert.equal(sleeping.shot.reveal.after,'你才念了三页，')
const awake=blank.get('c06_n408')
assert.equal(awake.plate,'cg_deepseek_one_eye')
assert.equal(awake.shot.reveal.from,blank.get('c06_n407').plate)
assert.equal(awake.shot.choiceBand,'upper')
for(const id of ['c08_d30_05_dinner','c08_d30_05_meal']){
  assert.equal(blank.get(id).plate,'bg_1704_counter_night')
  assert.equal(sold.get(id).plate,'bg_rental_counter_night')
  for(const path of [blank,sold])assert.equal(path.get(id).location,'家中 · 小厨房')
}
assert.equal(blank.get('c04_n461').location,'搬家路上 · 车内')
for(const id of ['c10_s31_05','c10_end2_14'])assert.equal(blank.get(id).location,'1704 室 · 水吧台')
assert.equal(blank.get('c10_end2_14').shot.reveal.from,blank.get('c10_s31_05').plate)
noCast('c04_n460','c04_n461','c04_n462','c04_n463','c11_b16_off','c11_b16_socket','c11_b16_seven')
for(const [time,from,last,end] of [['day','c04_n459','claude','c04_n460'],['dusk','c11_b16_last','deepseek','c11_b16_off']]){
  shot(from,'1704_packed_'+time)
  shot(end,'1704_vacated_'+time)
  const transition=blank.get(end).shot.reveal
  assert.equal(transition.from,blank.get(from).plate)
  assert.equal(transition.sleep.ends.at(-1)[0],last)
  assert.deepEqual(transition.sleep.rect,[688,392,248,130])
}
for(const [time,before,after] of [['day','c04_n462','c04_n463'],['night','c11_b16_socket','c11_b16_seven']]){
  shot(before,'rental_desk_'+time)
  const [zoom,x,y]=blank.get(before).blocking.crop
  // The outlet must be above the text panel. Keep the loose plug in frame
  // for a player who hides the interface.
  for(const [u,v,limit] of [[1546,674,799],[1227,781,799],[1454,1013,1080]]){
    const px=960+(u-x)*zoom,py=540+(v-y)*zoom
    assert(px>80&&px<1840&&py>95&&py<limit-40,before+' wall socket')
  }
  shot(after,'rental_desk_powered_'+time)
  assert(!blank.get(after).blocking.crop)
}
shot('c04_n465','rental_desk_powered_night')
for(const id of ['c04_n481','c11_b16_off','c11_b15_sign'])assert(!sold.get(id).plate.startsWith('bg_rental'),id)
for(const id of ['c04_n464','c11_b16_back'])assert.equal(blank.get(id).blocking.mode,'remote')
only('c04_n464_poem','claude_bashful')
only('c11_b16_chair','claude_distant')
for(const id of list('c10_s10_06 c10_s10_07 c10_s10_08 c10_s10_09')){
  shot(id,'home_landing_day')
  noCast(id)
}
for(const id of list('c10_s14_01 c10_s15_02',
  'c10_s15p_open c10_s15p_close c10_s15x_01 c10_s15y_01 c10_s15z_02 c10_s27_05 c10_s27_06')) {
  shot(id,'home_landing_night')
  noCast(id)
}
for(const id of ['c10_s15x_02','c10_s15y_02'])shot(id,'desk_midnight')
for(const id of ['c10_end1_03','c10_end1_return','c10_end1_10'])only(id,'claude_casual')
noCast('c10_end1_15','c10_end2_15','c10_end3_15')
assert.equal(shots.nodes.c10_b31_01.action.label,'查看推荐')
assert.equal(shots.nodes.c10_end3_05.action.icon,'play')
assert.equal(shots.nodes.c10_end3_06.record.speakers,'tilted')
assert(Array.isArray(shots.nodes.c10_end3_08.record.speakers))
assert.equal(shots.nodes.c10_end3_09.record.speakers,'level')
assert.equal(shots.nodes.c10_end3_14.record.cursor.at(-1)[1],0)
for(const number of [10,11,12]){
  const a=shots.nodes['c10_end3_'+number].record.cursor
  const b=shots.nodes['c10_end3_'+(number+1)].record.cursor
  assert.equal(a.at(-1)[1],b[0][1])
}
for(const id of descendants('c10_b31_01'))noCast(id)
console.log('Full Web frames',manifest.version,all.length,'× 2 housing states',count)
console.log('Rooms',roomSets.size,'total plates',sets.size,'actors/looks',used.size,'local images',seenFiles.size)
for(const [key,ids] of [...used].sort(([a],[b])=>a.localeCompare(b))) {
  if(/_(swim|casual|emptyhand|unarmed)$/.test(key))console.log(key,ids.length,ids[0],ids.at(-1))
}
