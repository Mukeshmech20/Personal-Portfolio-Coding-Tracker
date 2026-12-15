import {useState} from 'react'
import {ExternalLink} from 'lucide-react'
import Section from '../../components/Section'
import {projects} from '../../config/projects'
export default function Projects(){
  const [q,setQ]=useState(''),[cat,setCat]=useState('All'),[open,setOpen]=useState(null)
  const shown=projects.filter(p=>(cat==='All'||p.category===cat)&&(p.title+' '+p.text+' '+p.stack.join(' ')).toLowerCase().includes(q.toLowerCase()))
  const categories=['All',...new Set(projects.map(p=>p.category))]
  return <Section id="projects" title="Selected projects"><p className="mb-5 max-w-2xl text-[#aeb5a9]">A selection of learning, full-stack and personal projects. Ongoing work is clearly labelled.</p>
    <div className="mb-5 flex flex-wrap gap-2"><input className="inp !w-64" placeholder="Search projects" aria-label="Search projects" value={q} onChange={e=>setQ(e.target.value)}/>{categories.map(c=><button key={c} className={'btn '+(c===cat?'':'alt')} onClick={()=>setCat(c)}>{c}</button>)}</div>
    {!shown.length&&<p className="card">No projects match. Clear the search or choose All.</p>}
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{shown.map(p=><article key={p.title} className="card flex flex-col"><div className="mb-4 flex items-center justify-between gap-2"><span className="eyebrow">{p.category}</span><span className="rounded-full border border-[#a7b99a]/25 bg-[#a7b99a]/10 px-2.5 py-1 text-xs text-[#c5d4b9]">{p.status}</span></div><h3>{p.title}</h3><p className="mt-2 flex-1 text-sm text-[#aeb5a9]">{p.text}</p><p className="my-4 text-xs leading-6 text-[#c0c9b9]">{p.stack.join(' · ')}</p><div className="flex flex-wrap gap-2"><button className="btn" onClick={()=>setOpen(p)}>Project details</button>{p.repo?<a className="btn alt" href={p.repo} target="_blank" rel="noopener noreferrer">Code <ExternalLink size={14}/></a>:<span className="btn alt cursor-not-allowed opacity-50" aria-disabled="true" title="Source repository link not available">Code unavailable</span>}{p.live?<a className="btn alt" href={p.live} target="_blank" rel="noopener noreferrer">Live <ExternalLink size={14}/></a>:<span className="btn alt cursor-not-allowed opacity-50" aria-disabled="true" title="A public live deployment link has not been provided">Live not deployed</span>}</div></article>)}</div>
    {open&&<dialog open className="fixed inset-0 z-50 m-auto max-h-[80vh] w-[min(92vw,34rem)] overflow-y-auto rounded-2xl border border-[#d5dfcf]/15 bg-[#1a201a] p-6 text-[#e9ece5] shadow-2xl"><div className="flex items-start justify-between gap-4"><div><p className="eyebrow">{open.category} · {open.status}</p><h3 className="mt-2 text-xl">{open.title}</h3></div><button className="btn alt" onClick={()=>setOpen(null)}>Close</button></div><p className="my-5 text-[#c0c9b9]">{open.details}</p><p className="text-sm text-[#a7b99a]">{open.stack.join(' · ')}</p></dialog>}
  </Section>
}
