import {useState} from 'react'
import RecordForm from '../../components/RecordForm'
import RecordRow from '../../components/RecordRow'
export default function SessionsPanel({data:{sessions},save,remove}){
  const [edit,setEdit]=useState({})
  return <><RecordForm kind="sessions" item={edit} onSave={v=>{save('sessions')(v);setEdit({})}} onCancel={()=>setEdit({})}/><ul className="space-y-3">{[...sessions].sort((a,b)=>b.date.localeCompare(a.date)).map(x=><RecordRow key={x.id} x={x} title={`${x.date}: ${x.topic}`} sub={`${x.platform}, ${x.duration} min, ${x.solved} solved`} onSolve={save('sessions')} onEdit={setEdit} onDelete={id=>remove('sessions',id)}/>)}</ul>{!sessions.length&&<p className="card">No sessions logged.</p>}</>
}
