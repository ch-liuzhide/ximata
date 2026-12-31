import type {Pen} from './ink'

type Point = [number, number]
export type Quad = [Point, Point, Point, Point]

/**
 * Pixel coordinates of the two LCDs and the foreground leaves in the wide
 * 1704 plates. Source measurements: studio/web/desk-stage.js, shot "wide".
 * Either source plate is sampled at the same camera crop as its LCDs.
 */
export const main: Quad = [[683.27, 264.85], [1239.89, 265.10], [1230.28, 570.18], [693.01, 577.80]];
export const side: Quad = [[457.47, 270.44], [651.61, 270.61], [662.75, 591.54], [476.38, 604.76]];
export const sideMask: Point[] = [
  [0, 0], [100, 0], [100, 100], [10.67, 100], [13.06, 96.58], [13.91, 92.88],
  [12.14, 89.39], [8.79, 86.48], [3.86, 84.15], [0, 82.78], [0, 68.73],
  [.64, 69.37], [0, 64.81], [0, 53.66], [4.31, 57.36], [1.7, 52.79],
  [0, 51.25], [0, 44.99], [1.49, 44.41], [0, 43.8]
];

export function lcdPosition(quad:Quad,u:number,v:number):Point {
  const [a,b,c,d]=quad
  const at=(i:number)=>(1-v)*((1-u)*a[i]+u*b[i])+v*((1-u)*d[i]+u*c[i])
  return [at(0),at(1)]
}

// The leafy silhouette is in front of the side screen. Apply the same
// physical outline for close-ups, live desk widgets and touch controls.
export function lcdClip(c:Pen,quad:Quad,mask?:Point[]){
  c.beginPath()
  if(mask){
    for(const [u,v] of mask)c.lineTo(...lcdPosition(quad,u/100,v/100))
  }else for(const [x,y] of quad)c.lineTo(x,y)
  c.closePath();c.clip()
}
