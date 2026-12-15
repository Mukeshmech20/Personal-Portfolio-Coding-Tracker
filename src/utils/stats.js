export const DIFF=['Easy','Medium','Hard'], STATUS=['Unsolved','Solved','Revisit']
export const PLATFORMS=['LeetCode','HackerRank','CodeChef','GeeksforGeeks','Codeforces','Other']
export const TOPICS='Arrays,Strings,Linked Lists,Stacks,Queues,Hashing,Binary Search,Sorting,Recursion,Backtracking,Trees,Binary Search Trees,Graphs,Dynamic Programming,Greedy Algorithms,Heaps,Tries,Bit Manipulation,Mathematics'.split(',')
export const day=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
export const shift=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return day(d)}
export const done=p=>p.status==='Solved'
export function streaks(dates,today=day()){
  const set=new Set(dates);let longest=0,current=0
  for(const d of set){if(set.has(shift(d,-1)))continue;let n=1;while(set.has(shift(d,n)))n++;longest=Math.max(longest,n)}
  let d=set.has(today)?today:shift(today,-1);while(set.has(d)){current++;d=shift(d,-1)}
  return{current,longest}
}
export const activeDates=({problems,sessions})=>[...problems.filter(done),...sessions].map(x=>x.date)
const isDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s))
export const valid=d=>!!d&&Array.isArray(d.problems)&&Array.isArray(d.sessions)&&
  d.problems.every(p=>p&&p.id&&typeof p.name==='string'&&isDate(p.date)&&DIFF.includes(p.difficulty)&&STATUS.includes(p.status)&&typeof p.topic==='string'&&(!p.url||/^https?:\/\//.test(p.url)))&&
  d.sessions.every(s=>s&&s.id&&isDate(s.date)&&Number(s.duration)>0&&Number(s.solved)>=0)
export function topicProgress(problems){
  const m={};for(const p of problems){const t=m[p.topic]??={topic:p.topic,solved:0,total:0};t.total++;if(done(p))t.solved++}
  return Object.values(m).map(t=>({...t,percent:Math.round(t.solved/t.total*100)})).sort((a,b)=>b.total-a.total)
}
export const filterProblems=(list,f)=>list.filter(p=>p.name.toLowerCase().includes(f.q.toLowerCase())&&['difficulty','topic','platform','status'].every(k=>!f[k]||p[k]===f[k])&&(!f.from||p.date>=f.from)&&(!f.to||p.date<=f.to))
