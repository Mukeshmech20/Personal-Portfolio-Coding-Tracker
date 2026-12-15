import {writeSummary} from './summary'
import {useState} from 'react'
export default function GitHub(){
  const [name,setName]=useState(()=>{try{return localStorage.getItem('gh-user')||''}catch{return''}}),[st,set]=useState({})
  const get=async path=>{const r=await fetch('https://api.github.com/users/'+path);if(!r.ok)throw Error(r.status===404?'User not found.':r.status===403||r.status===429?'GitHub rate limit reached. Try again later.':'GitHub error '+r.status);return r.json()}
  const search=async e=>{e.preventDefault();const u=encodeURIComponent(name.trim());if(!u)return;set({loading:true});try{const [user,repos,events]=await Promise.all([get(u),get(u+'/repos?sort=updated&per_page=9'),get(u+'/events/public?per_page=100')]);try{localStorage.setItem('gh-user',name.trim())}catch{}writeSummary(user);set({user,repos,events})}catch(x){set({error:x instanceof TypeError?'Network error. Check your connection.':x.message})}}
  const byDay={};st.events?.forEach(e=>{const d=e.created_at.slice(0,10);byDay[d]=(byDay[d]||0)+1})
  const u=st.user
  return <div className="space-y-4"><form onSubmit={search} className="flex gap-2"><input className="inp" value={name} onChange={e=>setName(e.target.value)} placeholder="GitHub username" aria-label="GitHub username" required/><button className="btn" disabled={st.loading}>{st.loading?'Loading':'Search'}</button></form>
    {st.error&&<p role="alert" className="card text-red-300">{st.error}</p>}
    {u&&<><div className="card flex flex-wrap items-center gap-4"><img src={u.avatar_url} alt="" className="size-16 rounded-full"/><div><a className="text-[#c5d4b9] underline" href={u.html_url}>{u.login}</a><p className="text-sm">{u.public_repos} public repositories, {u.followers} followers, {u.following} following</p></div></div>
      <div className="grid gap-3 md:grid-cols-3">{st.repos.map(r=><a key={r.id} href={r.html_url} className="card break-words"><b>{r.name}</b><p className="text-sm text-zinc-400">{r.language||'No language'}, {r.stargazers_count} stars</p></a>)}</div>
      <div className="card"><h3>Recent public events per day (UTC)</h3><p className="text-sm text-zinc-500">From GitHub’s public events feed, which is limited and recent only. It is not your contribution graph; that needs an authenticated API.</p>{Object.entries(byDay).map(([d,n])=><div key={d} className="mt-2 flex items-center gap-2 text-sm"><span className="w-24">{d}</span><span className="h-2 rounded bg-[#a7b99a]" style={{width:Math.min(n,100)*2}}/>{n}</div>)}{!st.events.length&&<p>No recent public events.</p>}</div></>}
  </div>
}
