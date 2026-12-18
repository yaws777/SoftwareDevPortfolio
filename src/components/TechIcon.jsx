import { Code, Database, Gauge, Hash, Route, Sparkles, Table2, Webhook } from 'lucide-react'
import {
  siAndroid, siCss, siExpress, siGit, siGithub, siGooglechrome, siHtml5, siIos, siJavascript, siMysql,
  siNetlify, siNodedotjs, siPostman, siReact, siRender, siSupabase, siTailwindcss, siUnity, siVercel, siWebgl,
} from 'simple-icons'

const brands = {
  JavaScript: siJavascript, HTML: siHtml5, CSS: siCss, React: siReact, 'Tailwind CSS': siTailwindcss,
  'Node.js': siNodedotjs, Express: siExpress, 'Express.js': siExpress, MySQL: siMysql, Supabase: siSupabase,
  Git: siGit, GitHub: siGithub, Postman: siPostman, 'Chrome DevTools': siGooglechrome, Render: siRender,
  Netlify: siNetlify, Vercel: siVercel, Unity: siUnity, 'Unity (C#)': siUnity, WebGL: siWebgl,
  Android: siAndroid, iOS: siIos,
}

// Fallbacks for concepts and tools without a brand logo in the set.
const generic = {
  'RESTful API design': Webhook, 'REST APIs': Webhook, 'Routing & middleware': Route, 'Schema design': Table2,
  'Query optimization': Gauge, 'VS Code': Code, Aiven: Database, 'C#': Hash, 'AI tools': Sparkles,
}

// Very dark brand colors vanish on the dark theme and very light ones (Unity is white)
// vanish on the light theme, so both keep the text color.
const lacksContrast = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const luma = 0.299 * r + 0.587 * g + 0.114 * b
  return luma < 90 || luma > 240
}

/** Decorative: always render the technology's name next to it. */
export default function TechIcon({ name, className = 'size-4', colored = true }) {
  const brand = brands[name]
  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
        style={colored && !lacksContrast(brand.hex) ? { color: `#${brand.hex}` } : undefined}
      >
        <path d={brand.path} />
      </svg>
    )
  }
  const Icon = generic[name] ?? Code
  return <Icon className={`shrink-0 ${className}`} aria-hidden="true" />
}
