import {
  SiHtml5, SiCss, SiNodedotjs, SiReact, SiDotnet, SiJavascript, SiDocker,
  SiVuedotjs, SiGit, SiGithub, SiSymfony, SiTailwindcss, SiFirebase,
  SiSupabase, SiPython, SiUnity, SiGoogle, SiFramer, SiTypescript,
} from 'react-icons/si'
import { TbBrandCSharp } from 'react-icons/tb'
import { LuDatabase } from 'react-icons/lu'

function PowerPlatform() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#6ce6be" d="M2 2h12l8 5-12 7z"/>
      <path fill="#26ad92" d="M2 2l8 5v15l-8-5z"/>
      <path fill="#48d1ae" d="M10 7h12v8L10 22z"/>
      <path fill="#107868" d="M10 7h12l-12 7z"/>
    </svg>
  )
}

function PowerBI() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true">
      <rect fill="#ffe67b" x="13" y="1" width="9" height="22" rx="2"/>
      <rect fill="#f7c63f" x="7" y="6" width="9" height="17" rx="2"/>
      <rect fill="#e4aa13" x="2" y="11" width="8" height="12" rx="2"/>
    </svg>
  )
}

function VisualBasic() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true">
      <rect fill="#c098ff" width="24" height="24" rx="4"/>
      <path fill="none" stroke="#322b52" strokeWidth="2" d="M3 7l4 11 4-11m2 0h4c4 0 4 5 0 5h-4m4 0c5 0 5 5 0 5h-4V6"/>
    </svg>
  )
}

const iconos = {
  HTML: [SiHtml5, '#ff784f'],
  CSS: [SiCss, '#bb9bff'],
  'Microsoft Power Platform': [PowerPlatform],
  'Visual Basic': [VisualBasic],
  'C#': [TbBrandCSharp, '#d39cff'],
  'Node.js': [SiNodedotjs, '#8dd26f'],
  React: [SiReact, '#61dafb'],
  'React Native': [SiReact, '#61dafb'],
  '.NET Web API': [SiDotnet, '#bb9fff'],
  JavaScript: [SiJavascript, '#f7df1e'],
  SQL: [LuDatabase, '#7bc7ff'],
  Docker: [SiDocker, '#56baff'],
  'Vue.js': [SiVuedotjs, '#4bd3a0'],
  'Git/GitHub': [SiGit, '#ff795f'],
  Symfony: [SiSymfony],
  'Power BI': [PowerBI],
  'Tailwind CSS': [SiTailwindcss, '#38c9ea'],
  Firebase: [SiFirebase, '#ffad39'],
  Supabase: [SiSupabase, '#45dc9e'],
  Python: [SiPython, '#ffd760'],
  Unity: [SiUnity],
  'Google OAuth': [SiGoogle, '#81b4ff'],
  Framer: [SiFramer],
  TypeScript: [SiTypescript, '#74b8ff'],
  GitHub: [SiGithub],
}

export default function Tecnologias({ lista }) {
  return (
    <div className="tecnologias">
      {lista.map(nombre => {
        const [Icono, color] = iconos[nombre]
        return (
          <button key={nombre} type="button" aria-disabled="true" tabIndex={-1}>
            <Icono color={color} aria-hidden="true" />{nombre}
          </button>
        )
      })}
    </div>
  )
}
