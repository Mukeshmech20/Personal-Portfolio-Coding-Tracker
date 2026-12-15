import test from 'node:test'
import assert from 'node:assert'
import {streaks,valid,shift,topicProgress,filterProblems} from '../src/utils/stats.js'
test('streaks',()=>{assert.deepStrictEqual(streaks(['2026-02-27','2026-02-28','2026-03-01'],'2026-03-02'),{current:3,longest:3});assert.equal(streaks(['2026-01-01'],'2026-03-02').current,0)})
test('shift crosses years',()=>assert.equal(shift('2026-01-01',-1),'2025-12-31'))
test('import validation',()=>{assert(valid({problems:[],sessions:[]}));assert(!valid({problems:[{}],sessions:[]}));assert(!valid(null))})
const p=(name,topic,difficulty,platform,status,date)=>({name,topic,difficulty,platform,status,date})
const list=[p('Two Sum','Arrays','Easy','LeetCode','Solved','2026-01-01'),p('Paths','Graphs','Hard','Other','Unsolved','2026-02-01'),p('Rotate','Arrays','Medium','LeetCode','Unsolved','2026-03-01')]
const none={q:'',difficulty:'',topic:'',platform:'',status:'',from:'',to:''}
test('every filter',()=>{for(const [f,n] of [[{q:'two'},1],[{difficulty:'Hard'},1],[{topic:'Arrays'},2],[{platform:'LeetCode'},2],[{status:'Unsolved'},2],[{from:'2026-02-01'},2],[{to:'2026-02-01'},2],[{from:'2026-01-02',to:'2026-02-28'},1]])assert.equal(filterProblems(list,{...none,...f}).length,n,JSON.stringify(f))})
test('topic percentages',()=>assert.deepStrictEqual(topicProgress(list)[0],{topic:'Arrays',solved:1,total:2,percent:50}))
test('Revisit is not counted as solved', async()=>{
  const {done}=await import('../src/utils/stats.js')
  assert.equal(done({status:'Solved'}),true)
  assert.equal(done({status:'Revisit'}),false)
  assert.equal(done({status:'Unsolved'}),false)
})
