import {Linkedin,Github} from 'lucide-react'
import {me} from '../config/profile'
export default function Social(){return <>{me.github&&<a className="btn alt" href={me.github} target="_blank" rel="noreferrer"><Github size={16}/>GitHub</a>}{me.linkedin&&<a className="btn alt" href={me.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/>LinkedIn</a>}</>}
