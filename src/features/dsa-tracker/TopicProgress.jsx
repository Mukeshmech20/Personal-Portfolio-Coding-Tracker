import {topicProgress} from '../../utils/stats'
export default function TopicProgress({problems}){
  const rows=topicProgress(problems)
  return <div className="card"><h3>Topic completion</h3>{rows.map(t=><div key={t.topic} className="mt-3 text-sm"><div className="flex justify-between gap-2"><span className="min-w-0 break-words">{t.topic}</span><span className="shrink-0">{t.solved}/{t.total} solved, {t.percent}%</span></div><progress className="h-2 w-full accent-[#a7b99a]" max={t.total} value={t.solved} aria-label={t.topic}/></div>)}{!rows.length&&<p className="mt-2 text-sm text-zinc-500">Add a problem to see topic progress.</p>}</div>
}
