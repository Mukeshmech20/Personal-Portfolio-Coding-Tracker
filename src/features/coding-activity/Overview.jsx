import Chart from '../../charts/CountChart'
import Heatmap from './Heatmap'
import TopicProgress from '../dsa-tracker/TopicProgress'
import GitHubSummary from '../github/GitHubSummary'
import {DIFF,day,shift,done,streaks,activeDates} from '../../utils/stats'
export default function Overview({data,go}){
  const {problems,sessions}=data, solved=problems.filter(done), s=streaks(activeDates(data)), today=day()
  const counts={};activeDates(data).forEach(d=>counts[d]=(counts[d]||0)+1)
  const week=[...Array(7)].map((_,i)=>{const d=shift(today,i-6);return{n:d.slice(5),v:counts[d]||0}})
  const months=[...Array(6)].map((_,i)=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+i-5);const m=day(d).slice(0,7);return{n:m,v:solved.filter(p=>p.date.startsWith(m)).length}})
  const stats={'Total problems':problems.length,Solved:solved.length,Unsolved:problems.length-solved.length,...Object.fromEntries(DIFF.map(x=>[x,problems.filter(p=>p.difficulty===x).length])),Completion:(problems.length?Math.round(solved.length/problems.length*100):0)+'%','Current streak':s.current+' days','Longest streak':s.longest+' days','Session hours':(sessions.reduce((a,x)=>a+Number(x.duration),0)/60).toFixed(1)}
  stats['Solved in sessions']=sessions.reduce((a,x)=>a+Number(x.solved),0)
  stats['Active days']=Object.keys(counts).length
  const weeks=[...Array(8)].map((_,i)=>{const end=shift(today,(i-7)*7),start=shift(end,-6);return{n:end.slice(5),v:Object.entries(counts).reduce((a,[d,n])=>a+(d>=start&&d<=end?n:0),0)}})
  return <><div className="flex flex-wrap gap-2" aria-label="Quick actions">{[['Add a problem','Problems'],['Log a session','Sessions'],['Back up records','Backup']].map(([l,t])=><button key={t} className="btn" onClick={()=>go(t)}>{l}</button>)}</div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">{Object.entries(stats).map(([k,v])=><div key={k} className="card"><p className="text-sm text-zinc-400">{k}</p><p className="text-2xl text-white">{v}</p></div>)}</div>
      <Heatmap counts={counts}/>
      <GitHubSummary onOpen={()=>go('GitHub')}/>
      <div className="grid gap-4 md:grid-cols-2"><Chart title="Daily activity this week" data={week}/><Chart title="Problems solved by month" data={months}/><Chart title="Difficulty distribution" data={DIFF.map(n=>({n,v:stats[n]}))}/><Chart title="Activity in the last 8 weeks" data={weeks}/><TopicProgress problems={problems}/></div>
      <div className="card"><h3>Recent activity</h3>{[...problems,...sessions].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5).map(x=><p key={x.id} className="mt-2 text-sm">{x.date}: {x.name?`${x.name} (${x.status})`:`${x.duration} min session, ${x.topic}`}</p>)}{!problems.length&&!sessions.length&&<p className="mt-2 text-sm text-zinc-500">Add a problem or log a session to get started.</p>}</div></>
}
