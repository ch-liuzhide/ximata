import parts from '../../assets/ui/omni/parts.json';
import rigs from '../../assets/ui/omni/rig.json';
import { drawFace, type Expression } from './chibi-face';
import { pose, type Pose } from './chibi-motion';
export { durations, pose, type Action, type Pose } from './chibi-motion';
export { expressions, type Expression } from './chibi-face';

export type ChibiId = keyof typeof rigs;
type Tile = { src: number[]; box: number[]; outline: number[] };
type Atlas = Record<string, Tile>;
type Rig = {
  chin: number[]; face: number[]; fringe: number[]; eyes: string[]; tilt: number;
  body: number[]; arm: number[]; leg: number[]; tail?: number[]; wing?: number[];
};
type Ctx = CanvasRenderingContext2D;
const neck = -435;
const resting = pose('idle',0);
export const chibiIds = Object.keys(rigs) as ChibiId[];

/** Supply the decoded atlas via the platform's image loader. The origin is
 * between the soles at rest. The head rotates about the jaw, with the lower
 * hair behind the shoulders. All non-face joints use the same 1000-unit rig. */
export function drawChibi(c: Ctx, atlas: CanvasImageSource, id: ChibiId, x: number, y: number,
  height: number, expression: Expression='base', p: Pose=resting, options: {
    shadow?: boolean; hideTail?: boolean; seated?: number; tailScale?: number; pad?: boolean;
  }={}) {
  const uv: Atlas = parts[id], rig: Rig = rigs[id];
  // Turn the shoulder into the fall. Keeping the head's world angle while
  // folding at the neck and hip lets the lower boot brace under the body.
  const bend=Math.sign(p.tilt)*Math.max(0,Math.abs(p.tilt)-.78)*.43;
  if(bend) p={...p,tilt:p.tilt-bend,head:p.head+bend,
    rightLeg:p.rightLeg-1.85*Math.max(0,bend),leftLeg:p.leftLeg-1.85*Math.min(0,bend)};
  const seated = options.seated ?? 0;
  let measuring=false, floor=-Infinity;
  function contact(part: Tile,x: number,y: number,ox: number,oy: number,w: number,h: number,angle: number) {
    const sin=Math.sin(p.tilt)*p.sx, cos=Math.cos(p.tilt)*p.sy;
    const root=x*sin+y*cos;
    const a=sin*Math.cos(angle)+cos*Math.sin(angle), b=cos*Math.cos(angle)-sin*Math.sin(angle);
    const points=part.outline;
    for(let i=0;i<points.length;i+=2){
      const px=ox+points[i]*w/part.box[2], py=oy+points[i+1]*h/part.box[3];
      floor=Math.max(floor,root+px*a+py*b);
    }
  }
  function sprite(part: Tile, ox: number, oy: number, w: number, h: number) {
    const [u,v,a,b]=part.src;
    c.drawImage(atlas,u,v,a,b,ox,oy,w,h);
  }
  function joint(part: Tile, px: number, py: number, anchorX: number, anchorY: number,
    size: number, angle: number) {
    const w = size * part.box[2]/part.box[3];
    if(measuring)return contact(part,px,py,-anchorX*w,-anchorY*size,w,size,angle);
    c.save();
    c.translate(px,py); c.rotate(angle);
    sprite(part,-anchorX*w,-anchorY*size,w,size);
    c.restore();
  }
  function head(foreground: boolean) {
    const [ax,ay]=rig.chin, [fx,fy,s]=rig.face, [left,top,w,h]=uv.head.box;
    const scale=(1000+neck)/(ay-top);
    if(measuring)return contact(uv.head,0,neck,(left-ax)*scale,(top-ay)*scale,w*scale,h*scale,p.head);
    c.save(); c.translate(0,neck); c.rotate(p.head);
    c.scale(scale,scale); c.translate(-ax,-ay);
    if(foreground) {
      // Repaint the jaw over the neck, keeping the back hair below the clothes.
      c.beginPath(); c.moveTo(ax-270,ay-160); c.lineTo(ax+270,ay-160);
      c.lineTo(ax+154,ay-38); c.quadraticCurveTo(ax,ay+53,ax-154,ay-38);
      c.closePath(); c.clip();
      sprite(uv.head,left,top,w,h);
    } else sprite(uv.head,left,top,w,h);
    c.restore();
    if(foreground){
      c.save(); c.translate(0,neck); c.rotate(p.head);
      c.translate((fx-ax)*scale,(fy-ay)*scale);
      c.scale(s*scale,s*scale);
      drawFace(c,id,expression,rig.eyes,rig.tilt,p.look,p.blink,()=>{
        // Forehead traced in the source plate's 440px face crop. Expression
        // lines tuck behind individual locks rather than printing on hair.
        const [x0,y0,...points]=rig.fringe;
        c.save(); c.scale(1/s,1/s); c.translate(292-fx,320-fy);
        c.beginPath(); c.moveTo(x0,y0);
        for(let j=0;j<points.length;j+=4)c.quadraticCurveTo(points[j],points[j+1],points[j+2],points[j+3]);
        c.lineTo(456,330); c.lineTo(0,330); c.closePath();
        c.restore(); c.clip();
      });
      c.restore();
    }
  }

  // Close the last few pixels between this person's actual silhouette
  // and the floor. The same joints feed collision and drawing.
  let dy=1000*p.dy;
  const fall=Math.min(1,Math.max(0,(Math.abs(p.tilt)-.18)/.24));
  if(fall>0){
    measuring=true; layers(); measuring=false;
    dy+=fall*(-floor-dy);
  }
  c.save(); c.translate(x+height*p.dx,y);
  c.scale(height/1000,height/1000);
  if(options.shadow){
    const spread=Math.abs(Math.sin(p.tilt)), lift=Math.max(0,-p.dy-.29*spread);
    c.beginPath(); c.ellipse(530*Math.sin(p.tilt),-2,178-310*lift+365*spread,24+6*spread,0,0,Math.PI*2);
    c.fillStyle='rgba(44,34,81,'+(.17-.48*lift)+')'; c.fill();
    if(p.impact>.02) {
      c.save(); c.globalAlpha*=p.impact;
      c.strokeStyle='#ffbc56'; c.lineWidth=12; c.lineCap='round';
      for(const side of [-1,1]){
        const d=530*Math.sin(p.tilt)+side*(215+280*spread);
        c.beginPath(); c.moveTo(d,-23); c.lineTo(d+side*53,-58); c.stroke();
        c.beginPath(); c.moveTo(d+side*32,-2); c.lineTo(d+side*84,-9); c.stroke();
      }
      c.restore();
    }
  }
  c.translate(0,dy); c.rotate(p.tilt); c.scale(p.sx,p.sy);
  c.translate(0,87*seated);
  layers();
  c.restore();

  function layers(){
    head(false);
    if(rig.tail&&!options.hideTail){
      const [x0,y0,u,v,size,angle]=rig.tail;
      joint(uv.tail,x0,y0,u,v,size*(options.tailScale??1),angle+p.tail);
    }
    for(const side of [-1,1]){
      const left = side<0;
      if(rig.wing){
        const [wx,wy,u,v,h]=rig.wing;
        joint(left?uv.wingL:uv.wingR,side*wx,wy,left?u:1-u,v,h,side*p.tail);
      }
      const [lx,lh,lu]=rig.leg, leg=left?uv.legL:uv.legR;
      const lift=left?p.liftL:p.liftR;
      joint(leg,side*lx,-170-1000*lift,left?lu:1-lu,1-170/lh,lh,
        (left?p.leftLeg:p.rightLeg)-side*seated*.98);
      if(!options.pad)arm(side,(left?p.leftArm:p.rightArm)-side*(.09+seated*.24));
    }
    const [w,h,overlap]=rig.body;
    if(measuring)return contact(uv.body,0,0,-w/2,neck-overlap,w,h,0);
    sprite(uv.body,-w/2,neck-overlap,w,h);
    if(options.pad){
      c.save(); c.translate(0,-245);c.rotate(-.08);
      c.fillStyle='#e9bc8f'; c.strokeStyle='#552c32';c.lineWidth=6;c.lineJoin='round';
      c.fillRect(-99,-85,198,173);c.strokeRect(-99,-85,198,173);
      c.fillStyle='#fff5de';c.fillRect(-94,-80,188,157);
      c.beginPath();
      for(let i=-4;i<=4;i++){c.moveTo(i*20,-94);c.lineTo(i*20,-70);}
      c.stroke();
      c.beginPath();c.moveTo(0,40);c.bezierCurveTo(-85,-10,-27,-53,0,-22);
      c.bezierCurveTo(29,-53,84,-10,0,40);c.fillStyle='#ef6f6b';c.fill();
      c.restore();arm(-1,-.57);arm(1,.57);
    }
    head(true);
  }
  function arm(side: number,angle: number) {
    const [ax,ah,au,av]=rig.arm;
    joint(side<0?uv.armL:uv.armR,side*ax,neck+51,side<0?au:1-au,av,ah,angle);
  }
}
