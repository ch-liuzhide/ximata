// Verify the offline location notebook on desktop and touch-size viewports.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {mkdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
const {chromium}=createRequire(new URL('../room1704/package.json',import.meta.url))('playwright-core')
const target=new URL('../../studio/scenes/continuity/index.html',import.meta.url)
const folder=fileURLToPath(new URL('../../dist/web-proof/',import.meta.url))
const proof=process.argv.includes('--proof')
if(proof)mkdirSync(folder,{recursive:true})
const browser=await chromium.launch({channel:'chrome'})
try{
  for(const [width,height] of [[1440,960],[844,390],[393,852]]){
    const page=await browser.newPage({viewport:{width,height},hasTouch:width<1000})
    const failures=[]
    page.on('pageerror',e=>failures.push(e.message))
    page.on('requestfailed',r=>failures.push(r.url()))
    await page.goto(target.href)
    const totals=await page.evaluate(async()=>{
      const q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
      let views=0,pins=0,pairs=0
      for(let i=0;i<all('nav button').length;i++){
        all('nav button')[i].click()
        const count=all('#shots button').length
        if(count!==all('[data-shot]').length)throw Error('missing pin')
        for(let j=0;j<count;j++){
          const el=q('[data-shot="'+j+'"]')
          el.dispatchEvent(new MouseEvent('click',{bubbles:true}))
          if(q('[data-shot="'+j+'"]').getAttribute('aria-pressed')!=='true')throw Error('wrong selection')
          pins++
          const link=location.hash
          if(!q('#anchor').textContent||!q('#match').textContent)throw Error('missing cue '+link)
          for(let k=0;k<all('#times button:not([data-compare])').length;k++){
            all('#times button')[k].click()
            const frame=q('#frame')
            await frame.decode()
            if(!frame.naturalWidth||!frame.alt)throw Error('frame '+link)
            views++
          }
          const swipe=q('[data-compare]')
          if(swipe){
            swipe.click()
            await q('#over').decode()
            if(q('#frame').src===q('#over').src)throw Error('same pair '+link)
            const compare=q('#times select')
            if(compare){
              const expected=all('#times button:not([data-compare])').length-1
              if(compare.options.length!==expected)throw Error('missing comparison '+link)
              const urls=new Set([q('#frame').src])
              for(let i=0;i<expected;i++){
                const option=q('#times select')
                option.selectedIndex=i
                option.dispatchEvent(new Event('change'))
                await q('#over').decode()
                urls.add(q('#over').src)
              }
              if(urls.size!==expected+1)throw Error('duplicate pair '+link)
            }
            const input=q('#slide')
            for(const edge of [5,96]){
              input.value=String(edge)
              input.dispatchEvent(new Event('input'))
              if(input.hidden||q('#divider').style.left!==edge+'%')throw Error('slider '+link)
            }
            q('[data-compare]').click()
            if(!input.hidden)throw Error('stale slider')
            pairs++
          }
          if(document.documentElement.scrollWidth>innerWidth+1)throw Error('horizontal overflow '+innerWidth+' '+link)
        }
      }
      return {pins,views,pairs}
    })
    assert.deepEqual(totals,{pins:43,views:79,pairs:21})
    for(const [map,key]of [['1704','desk'],['rental','power'],['cafe','facade'],['street','store']]){
      const hash='#'+map+'/'+key
      await page.goto(target.href+hash)
      await page.reload()
      await page.locator('#frame').evaluate(img=>img.decode())
      assert.equal(new URL(page.url()).hash,hash)
      if(width===1440&&proof)await page.screenshot({path:join(folder,'space-'+map+'.jpg'),quality:94,fullPage:true})
      await page.keyboard.press('ArrowRight')
      assert.notEqual(new URL(page.url()).hash,hash)
      await page.keyboard.press('ArrowLeft')
      assert.equal(new URL(page.url()).hash,hash)
    }
    assert.deepEqual(failures,[])
    console.log(width,height,totals)
    await page.close()
  }
}finally{await browser.close()}
