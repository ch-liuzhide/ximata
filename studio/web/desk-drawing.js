// Shared inks, type and pictograms for the two textures.
export const snow='#f8f9ff', quiet='#b2bfd9', mint='#86f0da', peach='#ffba9d', gold='#ffe09a';
export const sans='"PingFang SC","Microsoft YaHei",system-ui,sans-serif', mono='Menlo,Consolas,monospace';
export function text(c,s,x,y,size,col=snow,weight=500,align='left',face=sans,limit=1200){
  c.fillStyle=col;c.font=weight+' '+size+'px '+face;
  c.textBaseline='middle';c.textAlign=align;c.fillText(s,x,y,limit);
}
export function box(c,x,y,w,h,r,fill,stroke,width=1.5) {
  c.beginPath();c.roundRect(x,y,w,h,r);
  if(fill){c.fillStyle=fill;c.fill();}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
const paths=new Map();
export function path(c,d,fill,stroke,width=3) {
  if(!paths.has(d))paths.set(d,new Path2D(d));
  const p=paths.get(d);
  if(fill){c.fillStyle=fill;c.fill(p);}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p);}
}
export function dot(c,x,y,r,col) {
  c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
}
export function gradient(c,y,h,...colors) {
  const g=c.createLinearGradient(0,y,0,y+h);
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
  return g;
}
export function glow(c,x,y,r,col) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
export function wave(c,x,y,w,h,count,col) {
  for(let i=0;i<count;i++){
    const a=i/(count-1),z=h*(.13+Math.sin(a*Math.PI)*(.26+.6*Math.cos(a*17+i*.18)**4));
    box(c,x+a*w,y-z/2,Math.max(2,w/count*.52),z,2,col);
  }
}
export function sparkle(c,x,y,size,col){
  c.save();c.translate(x,y);c.scale(size/10,size/10);
  path(c,'M0 -12 Q1 -1 9 0 Q1 1 0 12 Q-1 1 -9 0 Q-1 -1 0 -12Z',col);c.restore();
}

const icons={
  search:'M8 8L15 15 M11 -1a12 12 0 1 0-24 0a12 12 0 1 0 24 0',
  log:'M-12 -15H5L13 -7V15H-12Z M4 -15V-6H12 M-6 0H6 M-6 7H3',
  check:'M-9 0L-3 6L10 -7',
  keyboard:'M-16 -11H16V11H-16Z M-10 -4H-9 M-4 -4H-3 M3 -4H4 M9 -4H10 M-9 4H9',
  mic:'M-6 0V-10A6 6 0 0 1 6 -10V0A6 6 0 0 1-6 0 M-12 -3V0A12 12 0 0 0 12 0V-3 M0 12V17 M-6 17H6',
  camera:'M-13 -10H3Q7 -10 7 -6V6Q7 10 3 10H-13Q-17 10 -17 6V-6Q-17 -10 -13 -10Z M7 -3L17 -9V9L7 3',
  default:'M0 -16L5 -6L16 -4L8 4L10 15L0 10L-10 15L-8 4L-16 -4L-5 -6Z',
  volume:'M-15 -6H-8L1 -14V14L-8 6H-15Z M7 -6Q14 0 7 6 M12 -11Q24 0 12 11',
  lock:'M-12 -2H12V15H-12Z M-7 -2V-8A7 7 0 0 1 7 -8V-2 M0 5V8',
  folder:'M-16 -11H-4L0 -6H16V12H-16Z M-16 -3H16',
  archive:'M-15 -13H15V-5H-15Z M-12 -4V13H12V-4 M-4 2H4',
  computer:'M-16 -12H16V8H-16Z M0 8V14 M-7 14H7',
  bookmark:'M-10 -15H10V15L0 8L-10 15Z',
  clock:'M14 0A14 14 0 1 1 -14 0A14 14 0 1 1 14 0 M0 -8V1L6 5',
  arrow:'M-5 -9L5 0L-5 9',
  close:'M-10 -10L10 10 M-10 10L10 -10',
  pause:'M-6 -10V10 M6 -10V10',
  chat:'M-15 -12H15V8H-2L-10 15V8H-15Z M-8 -5H8 M-8 1H3',
  cloud:'M-9 11H10A7 7 0 0 0 11 -3A11 11 0 0 0-10 -2A7 7 0 0 0-9 11Z',
  send:'M-15 -5L15 -15L6 15L-2 3Z M-2 3L15 -15',
  menu:'M-12 -9H12 M-12 0H6 M-12 9H10'
};
export function icon(c,kind,x,y,size,color=snow,off=false) {
  c.save();c.translate(x,y);c.scale(size/32,size/32);
  path(c,icons[kind],null,color,kind==='pause'?6:kind==='check'?4:2.8);
  if(off)path(c,'M-15 -16L16 16',null,color,3.6);
  c.restore();
}
export function orbit(c,x,y,size=1) {
  c.save();c.translate(x,y);c.scale(size,size);c.rotate(-.47);
  const g=c.createLinearGradient(-17,-22,15,20);
  g.addColorStop(0,'#98ffea');g.addColorStop(1,'#8ca9ff');
  c.beginPath();c.arc(0,0,19,0,Math.PI*2);c.strokeStyle=g;c.lineWidth=5;c.stroke();
  c.beginPath();c.ellipse(0,0,31,8,0,0,Math.PI*2);c.strokeStyle='#d3edff';c.lineWidth=2;c.stroke();
  dot(c,23,-5,4,gold);sparkle(c,0,0,8,mint);c.restore();
}
