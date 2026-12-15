import {day,valid} from '../../utils/stats'
export default function BackupPanel({data,setData}){
  const today=day()
  const backup=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download=`coding-backup-${today}.json`;a.click();URL.revokeObjectURL(a.href)}
  const restore=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;try{const d=JSON.parse(await file.text());if(!valid(d))throw 0;if(confirm(`Replace current records with ${d.problems.length} problems and ${d.sessions.length} sessions?`))setData(d)}catch{alert('Not a valid tracker backup. Nothing was changed.')}}
  return <div className="card flex flex-wrap items-center gap-4"><button className="btn" onClick={backup}>Export JSON</button><label className="text-sm">Import JSON <input type="file" accept=".json" onChange={restore} className="inp"/></label></div>
}
