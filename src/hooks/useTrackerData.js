import {useEffect,useState} from 'react'
import {valid} from '../utils/stats'
const KEY='coding-tracker-v1', empty={problems:[],sessions:[]}
const load=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));return valid(d)?d:empty}catch{return empty}}
export default function useTrackerData(){
  const [data,setData]=useState(load)
  useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(data))}catch{alert('Could not save: browser storage is full or blocked.')}},[data])
  const save=kind=>v=>{setData(d=>({...d,[kind]:d[kind].some(x=>x.id===v.id)?d[kind].map(x=>x.id===v.id?v:x):[v,...d[kind]]}))}
  const remove=(kind,id)=>confirm('Delete this record?')&&setData(d=>({...d,[kind]:d[kind].filter(x=>x.id!==id)}))
  return{data,setData,save,remove}
}
