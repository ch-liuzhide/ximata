import {defineConfig} from 'vite'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
import {root,getContent} from './tools/web/content.mjs'
import {planMedia,packageMedia} from './tools/web/media.mjs'
import {packRows,expandRows} from './tools/web/rows.mjs'
import {resolveFrame} from './src/core/frame'

// A single classic script for both static hosting and a local file double
// click. Assets stay separate so a reader pays only for the route they take.
export default defineConfig(({command})=>{
  const dev=command==='serve'
  const outDir=resolve(root,'dist/game')
  let content: ReturnType<typeof getContent>
  let offsets:Map<string,number>
  return {
    base:'./',
    publicDir:false,
    server:{host:'127.0.0.1',watch:{ignored:['**/.raw_assets/**','**/assets/audio/**','**/dist/**']}},
    build:{
      outDir,emptyOutDir:true, target:'es2022',
      modulePreload:false,chunkSizeWarningLimit:4000,
      rollupOptions:{output:{inlineDynamicImports:true,format:'iife',name:'Ximata'}}
    },
    plugins:[{
      name:'ximata-manuscript',
      resolveId(id){if(id==='virtual:ximata')return '\0virtual:ximata'},
      handleHotUpdate({file,server}){
        const key=file.slice(root.length)
        if(!/^(?:scripts\/(?:performance\/)?[^/]+\.json|studio\/cast\/catalog\.json|docs\/prompts\/(?:cast-editions|scenes)\.json)$/.test(key))return
        const game=server.moduleGraph.getModuleById('\0virtual:ximata')
        if(game)server.moduleGraph.invalidateModule(game)
        server.ws.send({type:'full-reload'})
        return []
      },
      load(id){
        if(id!=='\0virtual:ximata')return
        content=getContent({dev})
        if(dev)return 'export default JSON.parse('+JSON.stringify(JSON.stringify(content.game))+')'
        offsets=planMedia(content,root,resolveFrame)
        // The previous web payload is JSON. Unset optional sprite properties
        // in the producer have no key on the reading side of that boundary.
        const original=JSON.parse(JSON.stringify(content.game))
        const bytes=JSON.stringify(packRows(original))
        assert.deepStrictEqual(expandRows(JSON.parse(bytes)),original,'web story differs after packing')
        return 'import {expandRows} from '+JSON.stringify(resolve(root,'tools/web/rows.mjs'))+
          ';export default expandRows(JSON.parse('+JSON.stringify(bytes)+'))'
      },
      transformIndexHtml:{order:'post',handler(html){
        if (dev) return html
        const cover=content.game.backgrounds[content.game.shots.cover]
        return html.replace('</head>','<link rel="preload" as="image" fetchpriority="high" href="./'+cover+'">\n</head>')
          .replace(/<script type="module"[^>]*?src="([^"]+)"/g,'<script defer src="$1"')
          .replace(/ crossorigin/g,'')
      }},
      writeBundle({dir}){
        packageMedia(content.media,offsets,root,dir??outDir)
        console.log('Game media · '+content.media.size+' files · '+content.game.manifest.version)
      }
    }]
  }
})
