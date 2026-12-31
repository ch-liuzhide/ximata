// Vite's static build keeps all chapters available to file:// and the save
// system. Store repeated cast lists and locations once in the downloaded JS.
// The reader, script VM, and Studio continue to use ordinary GameContent.
export function packRows({chapters,sceneByNode,...game}){
  const table=[],index=new Map()
  function ref(value){
    if(value===undefined)return -1
    const key=JSON.stringify(value)
    if(!index.has(key))index.set(key,table.push(value)-1)
    return index.get(key)
  }
  return {...game,table,chapters:chapters.map(({nodes,...chapter})=>({
    ...chapter,
    nodes:nodes.map(({id,speaker,text,location,countdown,stageCast,...events})=>[
      id,ref(speaker),text,ref([sceneByNode[id],{location,countdown}]),ref(stageCast),events
    ])
  }))}
}

export function expandRows({table,chapters,...game}){
  const sceneByNode={}
  const expanded=chapters.map(({nodes,...chapter})=>({
    ...chapter,
    nodes:nodes.map(([id,actor,text,where,cast,events])=>{
      const [scene,fields]=table[where]
      sceneByNode[id]=scene
      const node={id,speaker:table[actor],text,...fields}
      if(cast!==-1)node.stageCast=table[cast].slice()
      return Object.assign(node,events)
    })
  }))
  return {...game,chapters:expanded,sceneByNode}
}
