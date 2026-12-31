// Compare the text-only Studio preview with the decisions the public Web game
// actually makes. With a directory, check the original reports verbatim.
// Otherwise exercise the current engineering cases, separately from players.
import {readFileSync,readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
import {checkReport,checkFeedback,revision,session,summarizeReports} from '../player-session.mjs'
import {root,getContent} from './content.mjs'
import {simulate,engine,routes,coverage} from './paths.mjs'

const full=process.argv[2]==='--coverage'
const dir=!full&&process.argv[2]?resolve(root,process.argv[2]):null
const {game}=getContent()
const reports=[]
const mismatches=new Map()
const seen={pages:0,buttons:0,locked:0,tagged:0,refs:0,inheritedTime:0,asides:0}
const check=(key,id,actual,expected)=>{
  if(actual===expected)return
  if(!mismatches.has(key))mismatches.set(key,new Map())
  mismatches.get(key).set(id,[actual,expected])
}
const distinct=new Set()
const audit=full?coverage(game):null
async function* cases(){
  if(dir){
    for(const name of readdirSync(dir).filter(n=>n.endsWith('.md')&&n!=='README.md')){
      const markdown=readFileSync(resolve(dir,name),'utf8')
      const report=await checkReport(markdown)
      assert.equal(report.preview,revision,'use the Studio build from this batch')
      checkFeedback(markdown,report.run)
      reports.push(report)
      yield {name,...report}
    }
    assert(reports.length,'no player reports in '+dir)
    return
  }
  if(audit){
    for(const [i,mark] of audit.plan.entries()){
      const run=await session({choose:(_,step)=>Number(mark.choices[step-1])})
      assert.equal(run.picks,mark.choices)
      assert.equal(run.turns.at(-1).lines.at(-1).id,mark.id)
      yield {name:'path-'+(i+1),run,refs:new Set()}
    }
    return
  }
  for(const r of routes()){
    // Replay the button positions, never pass an earlier manuscript's
    // fingerprint through the reader's strict player-save validation.
    const run=await session({choose:(_,step)=>Number(r.picks[step-1])})
    assert.equal(run.picks,r.picks,r.label)
    assert.equal(run.ending.id,r.end,r.label)
    assert.equal(run.seen.size,r.pages,r.label)
    assert.equal(run.picks.length,r.count,r.label)
    assert.equal(run.turns.at(-1).lines.at(-1).id,r.last,r.label)
    yield {name:r.label,run,refs:new Set()}
  }
}
for await(const {name,run,refs} of cases()){
  const {turns}=run
  const script=turns.flatMap(t=>t.lines)
  let i=0,answered=0,storyDay=0
  const s=simulate(game,run.picks,(s,opts)=>{
    const r=script[i++]
    const {key,text,speaker,day,place}=s.current
    assert.equal(key,r.id,name+' page '+i)
    check('text',key,text,r.text)
    check('speaker',key,game.manifest.characters[speaker]?.displayName,r.speaker)
    // Studio falls back to the whole chapter's date on untimed scenes.
    // The game inherits the date reached along the actual route instead.
    const range=/^第 (\d+)–(\d+) 天$/.exec(r.when)
    if(range){
      const n=Number(/^第 (\d+) 天/.exec(day)?.[1])
      assert(n>=Number(range[1])&&n<=Number(range[2]),key+' inherited time '+day)
      assert.equal(day,s.pages.at(-2)?.day,key)
      seen.inheritedTime++
    }else check('day',key,day,r.when)
    const aside=r.place.endsWith(' · 仅玩家可见')
    if(aside){
      assert(engine.currentFrame(s).cutaway,'cutaway '+key)
      assert.equal(opts.length,0,key+' decision before returning to the player')
      seen.asides++
    }else {
      // Read the displayed date after scene inheritance. The first Friday is day 1.
      // Flashbacks and unnumbered epilogues do not advance the protagonist's calendar.
      const date=/^第\s*(\d+)\s*天/.exec(day)
      if(date){
        const current=Number(date[1])
        assert(current===storyDay||current===storyDay+1,key+' day '+storyDay+' -> '+day)
        const weekday=/(?:周|星期)([一二三四五六日])/.exec(day)
        if(weekday)assert.equal(weekday[1],'五六日一二三四'[(current-1)%7],key+' '+day)
        storyDay=current
      }
    }
    assert.doesNotMatch(day+' '+place,/恋人终章|知己终章|周末留白档/u,key+' route name in story')
    check('place',key,place,r.place.replace(/ · 仅玩家可见$/u,''))
    seen.pages++
    distinct.add(key)
    if(refs.has(key))seen.refs++
    if(!opts.length)return
    const t=turns[answered++]
    distinct.add(key+'@'+t.pick)
    assert.equal(t.lines.at(-1).id,key)
    assert.equal(opts.length,t.options.length,key)
    check('intent',key,s.node.promptChallenge?.baseIntent,t.intent)
    check('values',key,[s.state.compute,s.state.sanity,'总好感 '+Object.values(s.state.affection).reduce((a,b)=>a+b,0)].join(' / '),t.meters)
    for(const [j,o] of opts.entries()){
      const other=t.options[j],id=key+'@'+(j+1)
      const tip=(other.hint||'').replace(/^🔒\s*/u,'').replace(/^点击选择$/u,'')
      check('button',id,o.label,other.label)
      check('locked',id,!!o.lock,other.locked)
      check('hint',id,o.lock||o.preview||o.hint||'',tip)
      seen.buttons++
      if(o.lock)seen.locked++
      if(o.hint)seen.tagged++
    }
  })
  assert.equal(answered,run.picks.length)
  assert.equal(i,run.seen.size)
  assert.equal(s.node.endingId,run.ending.id)
  assert.equal(game.manifest.endings[s.node.endingId].tagline,run.ending.tagline)
  console.log(name,i,'pages',answered,'picks',refs.size,'citations',s.node.endingId)
}
if(audit)assert.deepEqual(distinct,audit.expected)
console.log(dir?summarizeReports(reports):{version:game.manifest.version,revision,distinct:distinct.size},seen)
for(const [key,v] of mismatches)console.log(key,v.size,'differences',JSON.stringify([...v].slice(0,3)))
assert.equal(mismatches.size,0)
