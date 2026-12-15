import {useEffect,useState} from 'react'
import {me} from '../config/profile'
export default function useResume(){
  const [cv,setCv]=useState(false)
  useEffect(()=>{fetch(me.resume,{method:'HEAD'}).then(r=>setCv(r.ok&&r.headers.get('content-type')?.includes('pdf'))).catch(()=>setCv(false))},[])
  return cv
}
