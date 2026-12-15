import {useState} from 'react'
import RecordForm from '../../components/RecordForm'
import RecordRow from '../../components/RecordRow'
import {DIFF,STATUS,PLATFORMS,filterProblems} from '../../utils/stats'
const blank={q:'',difficulty:'',topic:'',platform:'',status:'',from:'',to:''}
export default function ProblemsPanel({data:{problems},save,remove}){
  const [edit,setEdit]=useState({}),[f,setF]=useState(blank),list=filterProblems(problems,f)
  return <><RecordForm kind="problems" item={edit} onSave={v=>{save('problems')(v);setEdit({})}} onCancel={()=>setEdit({})}/>
      <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4">{Object.keys(f).map(k=>{const o={difficulty:DIFF,platform:PLATFORMS,status:STATUS,topic:[...new Set(problems.map(p=>p.topic))]}[k];const p={key:k,className:'inp','aria-label':k,value:f[k],onChange:e=>setF({...f,[k]:e.target.value})};if(k==='from'||k==='to')return <label key={k} className="text-sm capitalize">{k} date<input {...p} key={k}/></label>;return o?<select {...p}><option value="">All {k}</option>{o.map(x=><option key={x}>{x}</option>)}</select>:<input {...p} type={k==='q'?'search':'date'} placeholder="Search name"/>})}</div>
<button className="btn alt" onClick={()=>setF(blank)}>Clear filters</button><p className="text-sm">Showing {list.length} of {problems.length}</p>
      <ul className="space-y-3">{list.map(p=><RecordRow key={p.id} x={p} title={p.name} sub={[p.platform,p.topic,p.difficulty,p.status,p.date,p.time&&'Time '+p.time,p.space&&'Space '+p.space].filter(Boolean).join(', ')} onSolve={save('problems')} onEdit={setEdit} onDelete={id=>remove('problems',id)}/>)}</ul>{!list.length&&<p className="card">No problems to show.</p>}</>
}
