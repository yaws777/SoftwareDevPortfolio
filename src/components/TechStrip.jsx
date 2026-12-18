import { useState } from 'react'
import { Pause, Play, Sparkle } from 'lucide-react'
import { techStrip } from '../data/portfolio.js'
import TechIcon from './TechIcon.jsx'

function Items({ hidden }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {techStrip.map((tech) => (
        <li key={tech} className="flex items-center whitespace-nowrap font-display text-lg font-bold">
          <span className="flex items-center gap-2 px-6 py-1">
            <TechIcon name={tech} className="size-5" colored={false} />
            {tech}
          </span>
          <Sparkle className="size-4" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
}

export default function TechStrip() {
  const [paused, setPaused] = useState(false)

  return (
    <div className="flex items-center gap-3 bg-[#ffd23f] py-4 pr-3 text-[#111318]">
      <div className="marquee-box min-w-0 flex-1 overflow-hidden" data-paused={paused}>
        <div className="marquee flex">
          <Items />
          <Items hidden />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play scrolling tech list' : 'Pause scrolling tech list'}
        className="marquee-toggle press inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[#111318] focus-visible:outline-[#111318]"
      >
        {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
      </button>
    </div>
  )
}
