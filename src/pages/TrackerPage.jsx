import {useState} from 'react'
import useTrackerData from '../hooks/useTrackerData'
import Overview from '../features/coding-activity/Overview'
import SessionsPanel from '../features/coding-activity/SessionsPanel'
import ProblemsPanel from '../features/dsa-tracker/ProblemsPanel'
import GitHub from '../features/github/GitHub'
import BackupPanel from '../features/backup/BackupPanel'
const tabs={Overview,Problems:ProblemsPanel,Sessions:SessionsPanel,GitHub,Backup:BackupPanel}
export default function TrackerPage(){
  const store=useTrackerData(),[tab,setTab]=useState('Overview'),Panel=tabs[tab]
  return <div className="space-y-5 py-8"><h1 className="text-3xl">Welcome to your coding tracker</h1><p className="text-sm text-zinc-500">Records are stored only in this browser. Export a backup to keep a copy.</p>
    <div className="flex flex-wrap gap-2">{Object.keys(tabs).map(t=><button key={t} className={'btn '+(t===tab?'':'alt')} onClick={()=>setTab(t)}>{t}</button>)}</div>
    <Panel {...store} go={setTab}/></div>
}
