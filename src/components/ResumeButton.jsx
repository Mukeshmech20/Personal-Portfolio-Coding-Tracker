import {Download} from 'lucide-react'
import {me} from '../config/profile'
export default function ResumeButton({ready}){return ready?<a className="btn" href={me.resume} download><Download size={16}/>Download resume</a>:<a className="btn alt" href="#resume">Resume not added yet</a>}
