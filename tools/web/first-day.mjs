// Produce a clean two-format set from the original lossless key art. Pass
// key=/absolute/source.png to import, or run without arguments to re-export.
import { createRequire } from 'node:module'
import { mkdirSync, copyFileSync, existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { root } from './content.mjs'
import assert from 'node:assert/strict'
const sharp = createRequire(new URL('../room1704/package.json', import.meta.url))('sharp')
const scenes = [
  "bg_rental_foyer_day",
  "bg_1704_lamplight_night",
  "bg_rental_lamplight_night",
  "bg_cafe_chairs_dusk",
  "bg_rental_rings_day",
  "bg_eatery_afternoon",
  "bg_rental_fridge_night",
  "bg_1704_pillow_phone",
  "bg_1704_bass_night",
  "bg_rental_counter_night",
  "bg_desk_curtain_day",
  "bg_desk_curtain_slit",
  "bg_stationery_day",
  "bg_claypot_dusk",
  "bg_desk_curtain_night",
  "bg_1704_amber_night",
  "bg_1704_cups_closed_night",
  "bg_copyshop_dusk",
  "bg_building_lobby_dusk",
  "bg_van_day",
  "bg_sandbox_grok_folio",
  "bg_sandbox_gemini_loft",
  "bg_sandbox_grok_livehouse",
  "bg_1704_pillow_day",
  "bg_1704_pillow_night",
  "bg_1704_floor_day",
  "bg_1704_rack_night",
  "bg_1704_seven_cups_night",
  "bg_1704_slippers_night",
  "bg_1704_basin_day",
  "bg_metro_car_rain",
  "bg_corner_store_rain",
  "bg_storefront_night",
  "bg_home_corridor_rain",
  "bg_home_delivery_night",
  "bg_home_landing_night",
  "bg_1704_counter_day",
  "bg_1704_counter_night",
  "bg_cafe_corner_day",
  "bg_cafe_glazing_dusk",
  "bg_1704_lounge_night",
  "bg_1704_table_day",
  "bg_1704_table_night",
  "bg_1704_foyer_day",
  "bg_1704_foyer_night",
  "bg_1704_mirror_day",
  "bg_copyshop_day",
  "bg_comic_market_day",
  "bg_newsstand_night",
  "bg_chestnuts_night",
  "bg_eighty_steps_night",
  "bg_tea_lantern_rain",
  "bg_market_fork_night",
  "bg_wonton_night",
  "bg_bun_stall_night",
  "bg_1704_lounge_day",
  "bg_building_lobby_night",
  "bg_building_lobby_day",
  "bg_crossing_day",
  "bg_crossing_night",
  "bg_overpass_walk_day",
  "bg_overpass_walk_night",
  "bg_tea_shop_night",
  "bg_hardware_night",
  "bg_home_landing_day",
  "bg_bakery_day",
  "bg_bakery_night",
  "bg_fruit_day",
  "bg_rice_night",
  "bg_wonton_order_night",
  "bg_rental_landing_night",
  "bg_rental_lobby_night",
  "bg_rental_table_day",
  "bg_rental_foyer_night",
  "bg_cafe_interior_dusk",
  "bg_cafe_afterhours_night",
  "bg_overpass_dusk",
  "bg_overpass_walk_dusk",
  "bg_crossing_dusk",
  "bg_street_bench_dusk",
  "bg_rental_counter_day",
  "bg_rental_table_night",
  "bg_overpass_night",
  "bg_overpass_clear_night",
  "bg_overpass_storm_dusk",
  "bg_building_hall_night",
  "bg_building_lift_night",
  "bg_overpass_walk_storm",
  "bg_office_lift_dusk",
  "bg_office_cola_dusk",
  "bg_boxes_dusk",
  "bg_fried_noodles_dusk",
  "bg_film_counter_day",
  "bg_film_counter_dusk",
  "bg_film_counter_night",
  "bg_film_phones_day",
  "bg_bookshop_day",
  "bg_eighty_steps_dusk"
]
const raw = resolve(root, '.raw_assets/backgrounds/first-day')
mkdirSync(raw,{recursive:true})
mkdirSync(resolve(root,'assets/backgrounds'),{recursive:true})
const requested = new Set()
const revise = process.argv.includes('--revise')
for(const arg of process.argv.slice(2)){
  if(arg==='--revise')continue
  const [key,src] = arg.split('=')
  assert(scenes.includes(key) && src && existsSync(src), 'Unknown shot or missing master '+key)
  assert((await sharp(src).metadata()).format === 'png')
  const into = resolve(raw,key+'.png')
  if(!existsSync(into)||revise) copyFileSync(src,into)
  else assert(readFileSync(into).equals(readFileSync(src)),'Different master already exists for '+key)
  requested.add(key)
}
async function check(out) {
  const {width,height,channels} = await sharp(out).raw().toBuffer({resolveWithObject:true}).then(v=>v.info)
  assert.deepEqual([width,height,channels],[1920,1080,3],out)
}
for(const key of requested.size ? requested : scenes){
  const file=resolve(raw,key+'.png')
  const {width,height}=await sharp(file).metadata()
  assert(width>=1400 && Math.abs(width/height-16/9)<.025, 'Check crop of '+key)
  const picture=sharp(file).toColourspace('srgb').removeAlpha().resize(1920,1080,{fit:'cover',kernel:'lanczos3'})
  const base=resolve(root,'assets/backgrounds/'+key)
  await picture.clone().jpeg({quality:94,chromaSubsampling:'4:4:4',mozjpeg:true}).toFile(base+'.jpg')
  await picture.clone().webp({quality:93,effort:5,smartSubsample:true}).toFile(base+'.webp')
  for(const ext of ['jpg','webp'])await check(base+'.'+ext)
  console.log('Exported location pair',key,width,height)
}
