import {createRoot} from 'react-dom/client'
import {useEffect,useState,lazy,Suspense} from 'react'
import {ArrowUpRight,Code2} from 'lucide-react'
import Portfolio from './pages/PortfolioPage'
const Tracker=lazy(()=>import('./pages/TrackerPage'))
import {me} from './config/profile'
import './index.css'
const links=['home','about','skills','experience','projects','education','resume','tracker','contact']
function App(){
  const [route,set]=useState(location.hash.slice(1)||'home')
  useEffect(()=>{const f=()=>set(location.hash.slice(1)||'home');addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
  useEffect(()=>{const el=document.getElementById(route);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});else scrollTo({top:0,behavior:'smooth'})},[route])
  return <><div className="blobs" aria-hidden="true"><i/><i/></div>
    <header className="sticky top-0 z-30 border-b border-white/[.08] bg-[#101310]/90 backdrop-blur-xl"><nav aria-label="Main navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
      <a href="#home" className="flex items-center gap-2 font-semibold tracking-tight text-[#f4f3eb]"><span className="grid size-8 place-items-center rounded-lg bg-[#a7b99a] text-[#172017]"><Code2 size={17}/></span><span>MK<span className="text-[#b9c9ac]">.</span></span></a>
      <div className="flex max-w-full flex-wrap items-center justify-end gap-1">{links.map(l=><a key={l} href={'#'+l} className={'nav-link '+(route===l?'active':'')}>{l==='tracker'?'Coding tracker':l}</a>)}</div>
    </nav></header>
    <main className="mx-auto max-w-6xl px-4"><Suspense fallback={<p className="py-12 text-zinc-400">Loading portfolio…</p>}>{route==='tracker'?<Tracker/>:<Portfolio/>}</Suspense></main>
    <footer className="mt-16 border-t border-white/[.08] px-4 py-8"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-sm text-zinc-500"><span>© {new Date().getFullYear()} {me.name}</span><span>Built with React · Vite · Tailwind CSS</span><a href="#home" className="inline-flex items-center gap-1 hover:text-[#c5d4b9]">Back to top <ArrowUpRight size={14}/></a></div></footer>
  </>
}
createRoot(document.getElementById('root')).render(<App/>)
