import Section from '../../components/Section'
import {Code2} from 'lucide-react'
import TechIcon from '../../components/TechIcon'
import {skills} from '../../config/skills'
export default function Skills(){return <Section id="skills" title="Technical skills"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Object.entries(skills).map(([k,v])=><div key={k} className="card"><h3 className="flex items-center gap-2"><Code2 size={16} className="text-[#b9c9ac]"/>{k}</h3><div className="mt-3 flex flex-wrap gap-2">{v.map(s=><span key={s} className="inline-flex items-center gap-2 rounded bg-[#a7b99a]/10 px-2 py-1 text-sm"><TechIcon name={s}/>{s}</span>)}</div></div>)}</div></Section>}
