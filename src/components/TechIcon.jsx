import {siJavascript,siReact,siTailwindcss,siNodedotjs,siGit,siVite,siTypescript,siPython,siMongodb,siMysql,siPostgresql,siExpress,siHtml5,siCss,siGithub} from 'simple-icons'
import {Code2} from 'lucide-react'
const icons={JavaScript:siJavascript,React:siReact,'Tailwind CSS':siTailwindcss,'Node.js':siNodedotjs,Git:siGit,Vite:siVite,TypeScript:siTypescript,Python:siPython,MongoDB:siMongodb,MySQL:siMysql,PostgreSQL:siPostgresql,Express:siExpress,HTML:siHtml5,CSS:siCss,GitHub:siGithub}
export default function TechIcon({name}){const i=icons[name];return i?<svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-[#b9c9ac]" aria-hidden="true"><path d={i.path}/></svg>:<Code2 className="size-4 shrink-0"/>}
