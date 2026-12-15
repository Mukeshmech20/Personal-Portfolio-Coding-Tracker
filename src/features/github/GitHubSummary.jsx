import {readSummary} from './summary'
export default function GitHubSummary({onOpen}){
  const u=readSummary()
  return <div className="card flex flex-wrap items-center justify-between gap-3"><div><h3>GitHub summary</h3>{u?<p className="text-sm text-[#aeb5a9]"><a className="text-[#c5d4b9] underline" href={u.html_url} target="_blank" rel="noreferrer">{u.login}</a> · {u.public_repos} public repositories · {u.followers} followers · {u.following} following <span className="text-zinc-500">(fetched {u.at})</span></p>:<p className="text-sm text-zinc-500">No profile looked up yet.</p>}</div><button className="btn alt" onClick={onOpen}>{u?'Refresh profile':'Look up profile'}</button></div>
}
