import {DIFF,STATUS,PLATFORMS,TOPICS,day} from '../utils/stats'
// [key, label, type or options, required]
const FIELDS={
 problems:[['name','Problem name','text',1],['platform','Platform',PLATFORMS,1],['topic','Topic (pick or type)','topic',1],['difficulty','Difficulty',DIFF,1],['status','Status',STATUS,1],['date','Date attempted','date',1],['url','Problem URL','url'],['time','Time complexity','text'],['space','Space complexity','text'],['notes','Notes','text']],
 sessions:[['date','Date','date',1],['platform','Platform',PLATFORMS,1],['duration','Minutes','number',1],['solved','Problems solved','number',1],['topic','Topic','topic',1],['notes','Notes','text']]}
export default function RecordForm({kind,item,onSave,onCancel}){
  const submit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));if(v.url&&!/^https?:\/\//.test(v.url))return alert('URL must start with http:// or https://');onSave({...v,id:item.id||crypto.randomUUID()});e.target.reset()}
  return <form key={item.id||'new'} onSubmit={submit} className="card grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{FIELDS[kind].map(([k,l,t,req])=>{const p={name:k,required:!!req,className:'inp',defaultValue:item[k]??(k==='date'?day():undefined)};return <label key={k} className="text-sm text-zinc-400">{l}{Array.isArray(t)?<select {...p}>{t.map(o=><option key={o}>{o}</option>)}</select>:<input {...p} type={t==='topic'?'text':t} list={t==='topic'?'topics':undefined} min={t==='number'?(k==='duration'?1:0):undefined} max={t==='date'?day():undefined}/>}</label>})}
    <datalist id="topics">{TOPICS.map(t=><option key={t} value={t}/>)}</datalist><div className="flex items-end gap-2"><button className="btn">{item.id?'Save changes':kind==='problems'?'Add problem':'Log session'}</button>{item.id&&<button type="button" className="btn alt" onClick={onCancel}>Cancel</button>}</div></form>
}
