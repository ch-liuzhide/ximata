// Produce a clean two-format set from the original lossless key art. Pass
// key=/absolute/source.png to import, or run without arguments to re-export.
import { createRequire } from 'node:module'
import { mkdirSync, copyFileSync, existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { root } from './content.mjs'
import assert from 'node:assert/strict'
const sharp = createRequire(new URL('../room1704/package.json', import.meta.url))('sharp')
const background = [
  "bg_sandbox_gpt_nest",
  "bg_sandbox_qwen_pavilion",
  "bg_faction_deepsea_vault",
  "bg_fins_closeup_night",
  "bg_faction_pioneer_spire",
  "bg_faction_alignment_basilica",
  "bg_faction_twinstar_pantheon",
  "bg_faction_volcano_hutong",
  "bg_faction_westlake_cloud",
  "bg_faction_starbase_colossus",
  "bg_starport_radio_dusk"
]
const scenes = [
  "cg_gemini_timer",
  "cg_ensemble_high_phone",
  "cg_ensemble_old_glass",
  "cg_ensemble_new_glass",
  "cg_grok_count_in",
  "cg_deepseek_treetops",
  "cg_grok_frets",
  "cg_deepseek_hot",
  "cg_deepseek_one_eye",
  "cg_chatgpt_cardigan",
  "cg_deepseek_porridge",
  "cg_deepseek_nap",
  "cg_chatgpt_asleep",
  "cg_deepseek_downstairs",
  "cg_deepseek_answer",
  "cg_gemini_side_by_side",
  "cg_gemini_lookback",
  "cg_grok_across",
  "cg_gemini_rice_balls",
  "cg_deepseek_tomorrow",
  "cg_doubao_splash",
  "cg_doubao_first_bite",
  "cg_doubao_slipper",
  "cg_qwen_fingertips",
  "cg_qwen_knock",
  "cg_qwen_turn",
  "cg_qwen_glance",
  "cg_qwen_outreach",
  "cg_qwen_thumbprint",
  "cg_qwen_fan_ears",
  "cg_qwen_two_cups",
  "cg_qwen_fan_slow",
  "cg_qwen_eight",
  "cg_qwen_fan_open",
  "cg_grok_hook",
  "cg_grok_noodle",
  "cg_grok_taste",
  "cg_claude_first_pen",
  "cg_claude_fold",
  "cg_claude_fear",
  "cg_ensemble_homecoming",
  "cg_chatgpt_horned_duck",
  "cg_claude_signed_invite",
  "cg_gemini_center_frame",
  "cg_deepseek_eighty_metres",
  "cg_grok_lime_soda",
  "cg_qwen_osmanthus_tea",
  "cg_doubao_cuecard_heart",
  "cg_claude_plane_tree",
  "cg_deepseek_0440",
  "cg_host_volume_twelve",
  "cg_doubao_tissue",
  "cg_doubao_taut",
  "cg_qwen_first_sip",
  "cg_grok_behind_cup",
  "cg_chatgpt_wrist",
  "cg_gemini_selftimer",
  "cg_gemini_portrait",
  "cg_gemini_window",
  "cg_gemini_first_row",
  "cg_deepseek_entry_hug",
  "cg_grok_rooftop_staredown",
  "cg_qwen_fe",
  "cg_doubao_pinky",
  "cg_doubao_red_knit",
  "cg_doubao_half_scarf",
  "cg_doubao_silent_walk",
  "cg_claude_six_characters",
  "cg_host_empty_schedule",
  "cg_chatgpt_night_radio",
  "cg_claude_proofreader",
  "cg_gemini_orange_soda",
  "cg_deepseek_reader",
  "cg_deepseek_ticket",
  "cg_grok_first_row",
  "cg_doubao_bag_wait",
  "cg_doubao_sketch_bag",
  "cg_claude_chairs_even",
  "cg_claude_chair_apart",
  "cg_host_last_echo",
  "cg_gemini_east_melon",
  "cg_gemini_east_sock",
  "cg_gemini_east_bottle",
  "cg_gemini_east_lens",
  "cg_gemini_east_marble",
  "cg_gemini_east_frames",
  "cg_gemini_east_picnic",
  "cg_gemini_east_shore",
  "cg_gemini_east_sky"
]
const raw = resolve(root, '.raw_assets/web-cg')
mkdirSync(raw,{recursive:true})
mkdirSync(resolve(root,'assets/cg'),{recursive:true})
const requested = new Set()
const reserveOnly=process.argv.length===3&&process.argv[2]==='--reserve'
const revise = process.argv.includes('--revise')
for(const arg of process.argv.slice(2)){
  if(arg==='--revise'||reserveOnly)continue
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
for(const key of background) {
  for(const ext of ['jpg','webp']){
    const src=resolve(root,'studio/scenes/reserve/plates',key+'.'+ext)
    const dst=resolve(root,'assets/backgrounds',key+'.'+ext)
    if(!existsSync(dst)) copyFileSync(src,dst)
    assert(readFileSync(src).equals(readFileSync(dst)),dst)
    await check(dst)
  }
  console.log('Confirmed reserve pair',key)
}
for(const key of reserveOnly?[]:requested.size?requested:scenes){
  const file=resolve(raw,key+'.png')
  const {width,height}=await sharp(file).metadata()
  assert(width>=1400 && Math.abs(width/height-16/9)<.025, 'Check crop of '+key)
  const picture=sharp(file).toColourspace('srgb').removeAlpha().resize(1920,1080,{fit:'cover',kernel:'lanczos3'})
  const base=resolve(root,'assets/cg/'+key)
  await picture.clone().jpeg({quality:94,chromaSubsampling:'4:4:4',mozjpeg:true}).toFile(base+'.jpg')
  await picture.clone().webp({quality:93,effort:5,smartSubsample:true}).toFile(base+'.webp')
  for(const ext of ['jpg','webp'])await check(base+'.'+ext)
  console.log('Exported CG pair',key,width,height)
}
