export const readSummary=()=>{try{return JSON.parse(localStorage.getItem('gh-summary'))}catch{return null}}
export const writeSummary=({login,html_url,public_repos,followers,following})=>{try{localStorage.setItem('gh-summary',JSON.stringify({login,html_url,public_repos,followers,following,at:new Date().toLocaleDateString()}))}catch{/* storage blocked */}}
