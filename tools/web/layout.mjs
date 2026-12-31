// Measure actual CJK wrapping in Chromium using exactly the same reader code,
// including blocked alternatives and prompt-tag replies.
import {buildSync} from 'esbuild'
import {root,getContent} from './content.mjs'
import {fixtures,explore} from './paths.mjs'
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
const {game}=getContent()
const suite=fixtures(game)
explore(game,suite,700)
const rows=[],menus=[]
for(const ch of game.chapters)for(const node of ch.nodes){
  const frame=suite.frames.get(node.id)
  rows.push([node.id,node.text,!!frame?.cg,frame?.shot.captionWidth,node.speaker])
  for(const tag of node.promptChallenge?.tags||[])rows.push([node.id+'#'+tag.tagId,tag.replyText,!!frame?.cg,frame?.shot.captionWidth,node.speaker])
}
const nodes=new Map(game.chapters.flatMap(ch=>ch.nodes.map(n=>[n.id,n])))
for(const {node:id,options} of suite.menus.values()){
  const node=nodes.get(id),frame=suite.frames.get(id)
  const visible=options.filter(o=>!o.lock)
  menus.push([node.id,visible,frame.desk,frame.desk&&!!frame.actors.length,
    node.promptChallenge?.baseIntent||'',node.text,!!node.metaEffect,
    frame.cg&&game.manifest.cutaways?.[frame.cg],frame.shot.choiceBand,node.speaker])
}
const script=buildSync({stdin:{resolveDir:root,contents:`
  import {textLayout,optionLayout} from './src/ui/reading'
  import {font,wrap} from './src/ui/ink'
  window.runAudit=({rows,menus})=>{
    const c=document.createElement('canvas').getContext('2d')
    const errors=[],tested={},seen=new Set()
    const check=(id,bad,message,more)=>{
      if(!bad)return
      const tag=id+' '+message
      if(!seen.has(tag)){seen.add(tag);errors.push([id,message,more])}
    }
    const sizeOf=lines=>Math.max(0,...lines.map(s=>c.measureText(s).width))
    for(const small of [false,true]){
      for(let n=0;n<3;n++){
        const cases=tested[small+'-'+n]={minSize:100,maxLines:0,width:0,top:1080}
        for(const [id,text,cg,limit=1642,speaker=''] of rows){
          const r=textLayout(c,text,n,small,cg,limit,speaker)
          const bottom=r.top+r.step*(r.rows.length-.5)+7+r.size*.55
          const width=Math.max(0,...r.richRows.map(row=>row.width))
          check(id,r.rows.length>4||r.size<30,'line count or size',[r.rows.length,r.size])
          check(id,width>limit+1||bottom>1015||r.top<630,'outside text box',[Math.round(width),bottom,r.top])
          // Ignore whitespace only at a line break. A space lost inside an
          // English word pair, or any non-space dropped in wrapping, fails.
          const chars=[...text]
          let rest=text.replaceAll('（','').replaceAll('）','')
          if(r.badge?.rawText){
            rest=rest.trimStart()
            check(id,!rest.startsWith(r.badge.rawText),'badge mismatch',r.badge)
            rest=rest.slice(r.badge.rawText.length)
            check(id,chars.slice(r.badge.rawStart,r.badge.rawStart+[...r.badge.rawText].length).join('')!==r.badge.rawText,
              'badge rawStart mismatch',r.badge)
          }
          for(const richRow of r.richRows){
            const row=richRow.runs.map(u=>u.text).join('')
            rest=rest.trimStart()
            check(id,!rest.startsWith(row.trimStart()),'omitted letters',row)
            rest=rest.slice(row.trimStart().length)
            for(const run of richRow.runs){
              const slice=chars.slice(run.rawStart,run.rawStart+[...run.text].length).join('')
              check(id,slice!==run.text,'run rawStart mismatch',[run,slice])
            }
          }
          check(id,!!rest.trim(),'truncated text',rest)
          cases.minSize=Math.min(r.size,cases.minSize);cases.maxLines=Math.max(r.rows.length,cases.maxLines)
          cases.width=Math.max(width,cases.width);cases.top=Math.min(r.top,cases.top)
        }
      }
      for(const [id,options,desk,portrait,intent,text,meta,art,band,speaker=''] of menus){
        const q=optionLayout(c,options,desk,small,portrait,band||(art?'lower':undefined))
        const {x,y,w,items,h,size}=q
        const bar=Math.min(...[0,1,2].map(n=>textLayout(c,text,n,small,false,1642,speaker).top-48))
        check(id,y-(intent?97:0)<(meta?176:100),'header collision',[y,meta,intent])
        check(id,y+h>bar,'answer and dialogue collision',[small,y+h,bar,items.map(i=>i.h)])
        check(id,portrait&&y<347,'portrait collision',y)
        check(id,x+w+q.stride>1870||x<50||size<26,'option offscreen')
        check(id,band==='upper'&&(!q.stride||y+h>250),'high choices cover picture')
        check(id,art?.inscription&&(!q.stride||y<art.inscription.y+art.inscription.size*.7),
          'inscription covered',[x,y,art?.inscription])
        for(const item of items){
          font(c,size,600)
          check(id,sizeOf(item.rows)>w-129,'answer too wide')
          font(c,Math.max(23,size-5),500)
          check(id,sizeOf(item.details)>w-129,'reason too wide')
        }
        if(intent){
          font(c,25,530)
          const lines=wrap(c,intent,w-96)
          check(id,lines.length>2||sizeOf(lines)>w-81,'long intent',lines)
        }
      }
    }
    return {tested,count:errors.length,errors:errors.slice(0,12)}
  }`,loader:'ts'},bundle:true,write:false,format:'iife',target:'es2022'}).outputFiles[0].text
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
  const page=await browser.newPage()
  await page.addScriptTag({content:script})
  const result=await page.evaluate(data=>window.runAudit(data),{rows,menus})
  console.log(game.manifest.version,rows.length,'pages × 6',menus.length,'menus × 2')
  console.log(JSON.stringify(result))
  assert.equal(result.count,0,'text layout')
}finally{await browser.close()}
