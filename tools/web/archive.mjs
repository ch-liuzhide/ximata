// Build the delivery list from the same asset selection as Vite. A directory
// left over from a previous build is never itself an instruction to ship it.
import {readFileSync,readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {getContent,root} from './content.mjs'
import {planMedia} from './media.mjs'
import {engine} from './paths.mjs'

const args=process.argv.slice(2)
assert(args.length===0||args.length===1&&args[0]==='--check','Use --check to verify the existing archive')
const game=resolve(root,'dist/game')
const content=getContent()
planMedia(content,root,engine.resolveFrame)
const files=new Set(['index.html',...content.media])
const html=readFileSync(resolve(game,'index.html'),'utf8')
const scripts=[]
for(const [,src] of html.matchAll(/(?:src|href)="\.\/(assets\/[^"]+)"/g)){
  if(src.endsWith('.js'))scripts.push(src)
  files.add(src)
}
assert.equal(scripts.length,1,'Expected one standalone game script')
const js=readFileSync(resolve(game,scripts[0]),'utf8')
const version=content.game.manifest.version
assert(js.includes(version),'The script version differs from the current manuscript')
for(const [,file] of js.matchAll(/"([\w-]+_chibi_parts_v\d+-[\w-]+\.webp)"/g))files.add('assets/'+file)
function walk(dir=''){
  return readdirSync(resolve(game,dir),{withFileTypes:true}).flatMap(d=>{
    const path=dir+d.name
    if(d.isDirectory())return walk(path+'/')
    assert(d.isFile(),'Unsupported game asset '+path)
    return [path]
  })
}
const actual=walk()
const extras=actual.filter(path=>!files.has(path))
const present=new Set(actual)
const missing=[...files].filter(path=>!present.has(path))
assert.deepEqual({missing,extras},{missing:[],extras:[]},'Run npm run build:web before packing '+JSON.stringify({missing,extras}))
execFileSync('python3',['-B','tools/web/archive.py',...args],{
  cwd:root,input:JSON.stringify({version,files:[...files].sort()}),stdio:['pipe','inherit','inherit']
})
