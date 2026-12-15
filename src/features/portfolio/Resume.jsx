import Section from '../../components/Section'
import ResumeButton from '../../components/ResumeButton'
import {me} from '../../config/profile'
export default function Resume({cv}){return <Section id="resume" title="Resume">{cv?<><iframe title="Resume preview" src={me.resume} className="mb-3 h-[32rem] w-full rounded-xl"/><ResumeButton ready={cv}/></>:<p className="card">No resume uploaded. Add your PDF as public/resume/resume.pdf and rebuild.</p>}</Section>}
