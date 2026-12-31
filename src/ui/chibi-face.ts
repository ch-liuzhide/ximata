/** Vector overlay in the head's local coordinate system. All positions are
 * screen-relative, including iris colours. Never mirror the entire head. */
export const expressions = ['base','happy','shy','angry','sad','surprise','dizzy'] as const;
export type Expression = typeof expressions[number];
type Ctx = CanvasRenderingContext2D;
const ink = '#442335';
const plum = '#673248';

function oval(c: Ctx, x: number, y: number, rx: number, ry: number, color: string | CanvasGradient) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
  c.fillStyle = color;
  c.fill();
}
function line(c: Ctx, w: number, color: string = ink) {
  c.lineWidth = w;
  c.strokeStyle = color;
  c.stroke();
}
function arc(c: Ctx, pts: number[], w: number, color: string = ink) {
  c.beginPath();
  c.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 4)
    c.quadraticCurveTo(pts[i], pts[i+1], pts[i+2], pts[i+3]);
  line(c, w, color);
}
function star(c: Ctx, x: number, y: number, r: number, color: string, border = '') {
  c.beginPath();
  c.moveTo(x,y-r);
  c.quadraticCurveTo(x+r*.16,y-r*.16,x+r*.79,y);
  c.quadraticCurveTo(x+r*.16,y+r*.16,x,y+r);
  c.quadraticCurveTo(x-r*.16,y+r*.16,x-r*.79,y);
  c.quadraticCurveTo(x-r*.16,y-r*.16,x,y-r);
  if (border) line(c, 9, border);
  c.fillStyle = color;
  c.fill();
}
function heart(c: Ctx, x: number, y: number, r: number) {
  c.save(); c.translate(x,y); c.rotate(.2); c.scale(r,r);
  c.beginPath(); c.moveTo(0,1);
  c.bezierCurveTo(-1.85,-.24,-.62,-1.55,0,-.6);
  c.bezierCurveTo(.62,-1.55,1.85,-.24,0,1);
  line(c,.3,'#fff8f2');
  c.fillStyle = '#fc6592'; c.fill();
  oval(c,-.48,-.37,.14,.19,'#fff3ea');
  c.restore();
}
function blush(c: Ctx, x: number, y: number, strong: boolean) {
  c.save(); c.translate(x,y); c.scale(1,.56);
  const g = c.createRadialGradient(0,0,1,0,0,55);
  g.addColorStop(0, strong?'#fe6376b0':'#fc79875a'); g.addColorStop(1,'#fa576400');
  oval(c,0,0,55,55,g);
  for(let d=-1;d<=1;d++) arc(c,[d*11+3,-11,d*11,1,d*11-4,13],4,strong?'#dc4956bc':'#d4556094');
  c.restore();
}

// The outside corner is on local +x for both eyes. Mirror just this path,
// compensating the gaze and catchlights so they still share a light source.
function eye(c: Ctx, side: number, kind: string, face: Expression, iris: string, light: string,
  tilt: number, look: number, blink: number) {
  const sad = face==='sad', angry = face==='angry', wide = face==='surprise', shy = face==='shy';
  const dizzy = face==='dizzy', happy = face==='happy';
  const wink = shy && (kind==='gemini'||kind==='doubao') && side===1;
  const downcast = shy && (kind==='qwen'||kind==='deepseek');
  const slim = kind==='qwen' || kind==='grok';
  const halfGap=kind==='doubao'?85:kind==='claude'?82:84;
  c.save(); c.translate(side*halfGap,0); c.scale(side,1);
  const brow = angry ? [ -30,-47,-7,-53,32,-80 ] : sad || shy ?
    [ -29,-73,-12,-52,30,-53 ] : [ -27,-62,-7,-77,29,-64 ];
  if(!dizzy){
    c.save();
    if(wide)c.translate(0,-10);
    if(kind==='grok'&&side===1&&face==='base')c.translate(0,-9);
    if(!wide&&!angry&&!sad)c.translate(0,3);
    arc(c,brow,5.5,kind==='claude'?'#ae582fd9':'#713843ce'); c.restore();
  }
  if(dizzy){
    c.beginPath();
    for(let i=0;i<=76;i++){
      const a = i*.195, r=4+i*.52;
      c.lineTo(Math.cos(a)*r,Math.sin(a)*r);
    }
    line(c,10); c.restore(); return;
  }
  c.rotate(angry ? -.24 : sad ? .18 : tilt);
  if(happy || wink || downcast || blink>.84){
    if(happy || wink){
      arc(c,[-40,10,-2,-34,39,4],14);
      arc(c,[26,-4,39,0,50,-10],7);
    } else if(downcast){
      arc(c,[-38,6,-6,31,36,4,44,4,50,-4],11);
      arc(c,[24,10,36,17,43,11],5);
    } else arc(c,[-37,9,1,33,39,6,45,6,51,1],10);
    c.restore(); return;
  }
  const aspect = kind==='qwen'?.80:slim?.86:kind==='chatgpt'?.96:kind==='doubao'?.90:kind==='deepseek'?1.07:1;
  const open = (1-.89*blink) * (wide ? 1.10 : angry ? .87 : shy ? aspect*.92 : aspect);
  c.scale(kind==='qwen'||kind==='grok'?1.065:1.035,open*1.06);
  c.beginPath(); c.moveTo(-42,9);
  c.bezierCurveTo(-42,-47,16,-58,41,-26);
  c.bezierCurveTo(56,20,27,47,-5,44);
  c.quadraticCurveTo(-37,45,-42,9);
  c.closePath(); c.fillStyle='#fffcf5'; c.fill();
  c.save(); c.clip();
  const sideways = kind==='grok' ? 14 : kind==='claude' ? -13 : -8;
  const x = -3 + side * (shy ? sideways : 8*look), y = (sad?-4:shy?7:0);
  const size = wide?.68:1;
  c.translate(x,y); c.scale(size,size);
  const g = c.createLinearGradient(0,-40,0,44);
  g.addColorStop(0,'#311d39'); g.addColorStop(.29,'#442445');
  g.addColorStop(.63,iris); g.addColorStop(1,light);
  oval(c,0,-1,37,46,g); line(c,5.3,ink);
  c.save(); c.clip();
  const shade=c.createLinearGradient(0,-16,0,26);
  shade.addColorStop(0,'#22112deb');shade.addColorStop(1,'#37204795');
  oval(c,0,-8,kind==='grok'?15:19,32,shade);
  oval(c,0,-7,kind==='gemini'?9:12,24,'#22172fbd');
  arc(c,[-24,25,-4,45,23,25],7,light);
  for(const k of [-1,1]){
    arc(c,[k*26,8,k*28,16,k*23,20],3,light+'90');
  }
  oval(c,-side*17,-18,11,sad?16:11,'white');
  oval(c,side*15,-11,5,4,'#fffefedd');
  if(kind==='gemini'||sad)star(c,side*13,15,sad?15:12,'#fff');
  else oval(c,side*15,17,5.5,5.5,'#ffffffef');
  oval(c,-side*9,24,4,3.5,'#fffcebdb');
  c.restore();
  c.restore();
  // Thick tapered upper lash line and two short lash tips.
  c.beginPath();
  c.moveTo(-43,12); c.bezierCurveTo(-48,-33,-2,-61,35,-40);
  c.quadraticCurveTo(47,-34,55,-45); c.quadraticCurveTo(56,-32,45,-26);
  c.lineTo(54,-29); c.quadraticCurveTo(52,-18,43,-18); c.lineTo(43,-1);
  c.bezierCurveTo(34,-43,-28,-46,-43,12);
  c.fillStyle=ink; c.fill();
  arc(c,[11,43,27,40,35,28],4,plum);
  if(sad){
    oval(c,23,36,25,11,'#afe6ff');
    arc(c,[1,35,20,42,42,31],5,'#fff');
    oval(c,36,52,9,15,'#77c8f7');
    oval(c,34,47,4,5,'white');
  }
  c.restore();
}
function mouth(c: Ctx, face: Expression, kind: string) {
  const fangs = kind==='grok'||kind==='gemini';
  c.save();
  c.translate(0,face==='happy'?69:kind==='doubao'?78:75);
  switch (face){
    case 'happy':
      c.beginPath(); c.moveTo(-36,-11); c.quadraticCurveTo(0,-5,36,-11);
      c.bezierCurveTo(35,44,-35,44,-36,-11);
      c.fillStyle='#8e3547'; c.fill(); line(c,7,plum);
      c.save(); c.clip();
      oval(c,2,29,32,21,'#ff94a4');
      if(fangs){
        c.beginPath(); c.moveTo(7,-12); c.lineTo(19,5); c.lineTo(25,-12);
        c.fillStyle='#fff9ee'; c.fill();
      }
      c.restore(); break;
    case 'shy':
      if(kind==='grok')arc(c,[-20,1,-11,-6,-2,0,6,6,18,-4],7,plum);
      else if(kind==='gemini')arc(c,[-24,-4,-19,12,0,0,15,13,26,-5],7,plum);
      else if(kind==='deepseek')arc(c,[-14,-1,0,13,14,-1],7,plum);
      else arc(c,[-20,-3,-7,12,19,-2],7,plum);
      break;
    case 'angry':
      if(fangs){
        c.beginPath(); c.moveTo(-28,9); c.quadraticCurveTo(-4,-27,27,6);
        c.quadraticCurveTo(34,28,2,21); c.quadraticCurveTo(-35,29,-28,9);
        c.fillStyle='#9f3b50'; c.fill(); line(c,7,plum);
        c.save(); c.clip();
        oval(c,-3,25,23,13,'#ff93a2');
        c.beginPath(); c.moveTo(2,-7); c.lineTo(12,7); c.lineTo(18,-2);
        c.fillStyle='#fff9ee'; c.fill(); c.restore();
      }else if(kind==='deepseek'||kind==='doubao'){
        arc(c,[-21,5,-10,-9,0,-3,10,-10,21,6],8,plum);
        if(kind==='doubao'){
          for(const side of [-1,1]) arc(c,[side*135,-18,side*149,-2,side*130,12],5,'#cc7078b3');
        }
      }else arc(c,[-21,6,-11,-4,2,-4,15,-4,23,5],8,plum);
      break;
    case 'sad': arc(c,[-22,8,-4,-13,22,8],7,plum); break;
    case 'surprise':
      oval(c,0,4,17,20,'#90334c'); line(c,6,plum);
      oval(c,0,13,11,7,'#ff99ab'); break;
    case 'dizzy': arc(c,[-32,1,-25,-12,-14,0,-4,12,5,0,15,-12,29,1],7,plum); break;
    default:
      if(kind==='gemini')arc(c,[-30,-4,-24,15,0,-2,19,17,30,-6],6.5,plum);
      else if(kind==='grok'){
        c.beginPath(); c.moveTo(-32,-6);c.quadraticCurveTo(0,2,34,-12);
        c.bezierCurveTo(29,16,-14,26,-32,-6);c.fillStyle='#d96572';c.fill();line(c,6,plum);
        c.beginPath();c.moveTo(10,-5);c.lineTo(19,7);c.lineTo(24,-8);c.fillStyle='white';c.fill();
      }else if(kind==='doubao'||kind==='deepseek'){
        c.beginPath(); c.moveTo(-29,-6); c.quadraticCurveTo(0,1,29,-6);
        c.quadraticCurveTo(0,37,-29,-6); c.fillStyle='#fa7c83'; c.fill(); line(c,6,plum);
      }else if(kind==='qwen')arc(c,[-23,-3,-5,11,24,-7],6,plum);
      else arc(c,[-22,-6,-3,13,22,-6],6.5,plum);
  }
  c.restore();
}

export function drawFace(c: Ctx, kind: string, f: Expression, eyes: string[], tilt: number, look: number, blink: number, forehead: ()=>void) {
  c.save(); c.lineCap='round'; c.lineJoin='round';
  c.save(); forehead();
  for(const side of [-1,1]) {
    blush(c,side*114,52,f==='angry'||f==='shy');
    eye(c,side,kind,f,eyes[side<0?0:1],eyes[2],tilt,look,blink);
  }
  c.restore();
  if(f!=='dizzy'&&f!=='happy')arc(c,[-2,43,0,45,3,43],3.5,'#c6615760');
  mouth(c,f,kind);
  if(kind==='claude'){
    arc(c,[-22,4,0,-6,22,4],5,'#72402c');
    for(const side of [-1,1]){
      oval(c,side*82,4,63,60,'#dbefff12');
      line(c,6,'#663531'); line(c,2,'#cc8f4a');
      arc(c,[side*146,-10,side*166,-17,side*176,-21],7,'#5f332e');
      arc(c,[side*83-50,-10,side*83-44,-30,side*83-31,-38],6,'#fff9ecb5');
    }
  }
  if(f==='happy'){
    star(c,-209,-71,36,'#ffcf42','#fffdf4');
    star(c,-254,-21,17,'#ffcf42','#fffdf4');
    star(c,204,-57,24,'#ffe55e','#fffdf4');
  }else if(f==='shy')heart(c,196,-74,36);
  else if(f==='angry'){
    c.save(); c.translate(-193,-109); c.rotate(.3);
    for(const color of ['#fffcf5','#ef4444']){
      for(let i=0;i<4;i++){
        arc(c,[6,31,5,7,31,6],color==='#ef4444'?10:19,color);
        c.rotate(Math.PI/2);
      }
    }
    c.restore();
  }else if(f==='dizzy'){
    star(c,-179,-115,30,'#ffca44','#fff9f5');
    star(c,125,-151,26,'#ffca44','#fff9f5');
    star(c,206,-78,43,'#ffca44','#fff9f5');
  }else if(f==='surprise'){
    c.save(); c.translate(204,-90); c.rotate(.3);
    for(const color of ['#fff7ec','#fb9f22']){
      arc(c,[0,-53,0,-32,0,-8],color==='#fb9f22'?17:28,color);
      oval(c,0,20,color==='#fb9f22'?10:15,color==='#fb9f22'?10:15,color);
    }
    c.restore();
  }
  c.restore();
}
