import {day,shift} from '../../utils/stats'
export default function Heatmap({counts}){
  const today=day()
  return <div className="card"><h3 className="mb-3">Activity, last 26 weeks (your logged records, not GitHub)</h3><div className="overflow-x-auto" ref={el=>{if(el)el.scrollLeft=el.scrollWidth}}><div className="grid w-max grid-flow-col grid-rows-7 gap-1">{[...Array(175+new Date().getDay()+1)].map((_,i,a)=>{const d=shift(today,i-a.length+1),n=counts[d]||0;return <span key={d} title={`${d}: ${n}`} className={'size-3 rounded-sm '+['bg-white/10','bg-[#52634b]','bg-[#829875]','bg-[#c5d4b9]'][Math.min(n,3)]}/>})}</div></div></div>
}
