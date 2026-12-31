// The browser supplies decoded atlases. UI code knows only the image, not
// URLs, DOM objects, platform APIs, or which desk is currently on screen.
import {chibiIds, drawChibi, pose} from '../../src/ui/chibi.ts';
import chatgpt from '../../assets/ui/omni/chatgpt_chibi_parts_v1.webp';
import gemini from '../../assets/ui/omni/gemini_chibi_parts_v1.webp';
import claude from '../../assets/ui/omni/claude_chibi_parts_v1.webp';
import deepseek from '../../assets/ui/omni/deepseek_chibi_parts_v1.webp';
import grok from '../../assets/ui/omni/grok_chibi_parts_v1.webp';
import qwen from '../../assets/ui/omni/qwen_chibi_parts_v1.webp';
import doubao from '../../assets/ui/omni/doubao_chibi_parts_v1.webp';
export {chibiIds, expressions, pose, durations} from '../../src/ui/chibi.ts';
const data={chatgpt,gemini,claude,deepseek,grok,qwen,doubao};
let loading, images;
export function ready() {
  return Boolean(images);
}
export function preload() {
  if(!loading)loading=Promise.all(chibiIds.map(async id=>{
    const img=new Image();
    img.src=data[id];
    await img.decode();
    return [id,img];
  })).then(list=>{images=Object.fromEntries(list);}).catch(e=>{loading=null;throw e;});
  return loading;
}
export function draw(c,id,x,y,h,face,p,options) {
  if(!images?.[id])return;
  drawChibi(c,images[id],id,x,y,h,face,p,options);
}

// A preset moves the whole static illustration inside its own window.
// Articulated actions, including any interaction, belong to awakened mode.
export function preset(action,progress) {
  const {dx,dy,sx,sy,tilt}=pose(action,progress);
  return {...pose('idle',0),dx,dy,sx,sy,tilt};
}
