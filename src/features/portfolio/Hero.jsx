import {ArrowDown,MapPin} from 'lucide-react'
import {me} from '../../config/profile'
import Social from '../../components/Social'
import ResumeButton from '../../components/ResumeButton'
export default function Hero({cv}){return <section id="home" className="grid items-center gap-10 py-14 md:grid-cols-[1.25fr_.75fr] md:py-24">
  <div className="order-2 md:order-1"><p className="eyebrow mb-4">Portfolio · Developer profile</p><h1 className="max-w-3xl text-4xl leading-[1.08] sm:text-5xl md:text-6xl">Hello, I’m <span className="text-[#b9c9ac]">{me.name}</span></h1><p className="mt-5 text-lg font-medium text-[#d5d9ce]">{me.headline}</p><p className="mt-4 max-w-2xl text-base text-[#aeb5a9]">{me.intro}</p>
    <p className="mt-4 flex items-center gap-2 text-sm text-[#9da697]"><MapPin size={15}/>{me.location}</p>
    <div className="mt-7 flex flex-wrap gap-3"><a className="btn" href="#projects">Explore projects <ArrowDown size={16}/></a><ResumeButton ready={cv}/><Social/></div>
  </div>
  <div className="order-1 mx-auto w-full max-w-[360px] md:order-2"><div className="relative rounded-[2rem] border border-[#c4d1bb]/20 bg-gradient-to-br from-[#a7b99a]/15 via-[#1a201a] to-[#8d6845]/15 p-3 shadow-2xl shadow-black/30"><img src={me.photo} alt={`Portrait of ${me.name}`} className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-[center_22%]"/><div className="absolute -bottom-4 -left-4 rounded-2xl border border-[#c4d1bb]/20 bg-[#1a201a] px-4 py-3 shadow-xl"><p className="text-xs uppercase tracking-wider text-[#a7b99a]">Currently</p><p className="text-sm font-medium">Building & learning</p></div></div></div>
</section>}
