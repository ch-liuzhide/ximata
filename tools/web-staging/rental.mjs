// Bake only the two B16 power-on plates. The original off plates and the
// co-registered 3-D differences remain immutable. Without --publish, read only.
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'

const sharp=createRequire(new URL('../room1704/package.json',import.meta.url))('sharp')
const file=relative=>fileURLToPath(new URL('../../'+relative,import.meta.url))
const input=relative=>readFileSync(file('studio/scenes/rental/'+relative))
const width=1920,height=1080,raw={width,height,channels:3}
const output=(name,ext)=>file('assets/backgrounds/'+name+'.'+ext)
const load=async (data,format,alpha=false)=>{
  const image=sharp(data)
  const meta=await image.metadata()
  assert.deepEqual([meta.format,meta.width,meta.height,meta.hasAlpha],[format,width,height,alpha])
  return image
}
function mean(image,x,y,w,h){
  let sum=0
  for(let r=y;r<y+h;r++)for(let c=x;c<x+w;c++){
    const offset=(r*width+c)*3
    sum+=image[offset]+image[offset+1]+image[offset+2]
  }
  return sum/(w*h*3)
}
function diff(a,b){
  assert.equal(a.length,b.length)
  let sum=0
  for(let i=0;i<a.length;i++)sum+=Math.abs(a[i]-b[i])
  return sum/a.length
}
for(const time of ['day','night']){
  const source='bg_rental_desk_'+time, target='bg_rental_desk_powered_'+time
  const off=await load(output(source,'jpg'),'jpeg')
  const track=input('power-'+time+'.png')
  const mask=await (await load(track,'png',true)).raw().toBuffer()
  const base=await off.clone().raw().toBuffer()
  const ready=await off.clone().composite([{input:track,left:0,top:0}]).removeAlpha().raw().toBuffer()
  assert.equal(ready.length,base.length)
  // An empty socket and a black screen are distinct from an unplugged tower.
  // No text or preview UI from the scene viewer is part of the transfer.
  let changed=0
  for(let p=0;p<width*height;p++){
    const m=p*4,v=p*3
    if(mask[m+3]===255){
      changed++
      if(ready[v]!==mask[m]||ready[v+1]!==mask[m+1]||ready[v+2]!==mask[m+2])assert.fail('Mismatched power layer')
    }else if(mask[m+3]!==0||ready[v]!==base[v]||ready[v+1]!==base[v+1]||ready[v+2]!==base[v+2]){
      assert.fail('Changed backdrop outside the binary switch')
    }
  }
  assert(changed>5000&&changed<width*height*.13)
  const original=sharp(ready,{raw})
  const preview=input('previews/'+(time==='day'?'awake':'restart')+'.jpg')
  const proof=await sharp(preview).raw().toBuffer()
  console.log(time,'power pixels',changed)
  for(const ext of ['jpg','webp']){
    const path=output(target,ext)
    if(process.argv.includes('--publish')){
      // Match tools/room1704/scene-kit/build.mjs publication settings.
      const image=original.clone()
      if(ext==='jpg')await image.jpeg({quality:93,mozjpeg:true,chromaSubsampling:'4:4:4'}).toFile(path)
      else await image.webp({quality:90,effort:5}).toFile(path)
    }
    const image=await load(path,ext==='jpg'?'jpeg':'webp')
    const actual=await image.clone().raw().toBuffer()
    const small=await image.clone().resize(960,540).raw().toBuffer()
    const error=diff(actual,ready), camera=diff(small,proof)
    assert(error<2.8&&camera<3.5,target+' '+ext+' plate vs 3-D')
    const plug=[1538,671,16,20], floor=[1448,1008,16,13], fan=[1178,624,96,97]
    const delta=box=>mean(actual,...box)-mean(base,...box)
    assert(delta(plug)<-35&&delta(floor)>12&&delta(fan)>20,target+' '+ext+' electrical states')
    assert(mean(actual,668,196,360,180)<55,'Empty screen')
    assert(Math.abs(delta([368,113,155,120]))<2,'Desk lamp')
    const details=[error,camera,delta(plug),delta(floor),delta(fan)].map(n=>n.toFixed(3))
    console.log(ext,'channel MAE vs source / 3-D, socket / floor / fan delta',details.join(' '))
  }
}
