import { useState } from 'react'
import { axisLevels } from '../data/docs.js'
import { galleries } from '../data/gallery.js'
import Gallery from './Gallery.jsx'
import Tabs from './Tabs.jsx'
import { card } from './ui.jsx'

function Compare({ rows, label }) {
  const [after, setAfter] = useState(false)
  return (
    <div className={`${card} p-5`}>
      <button type="button" role="switch" aria-checked={after} onClick={() => setAfter(!after)} className="press flex min-h-11 items-center gap-3 font-semibold">
        <span aria-hidden="true" className={`relative h-6 w-11 rounded-full border border-control ${after ? 'bg-btn' : ''}`}>
          <span className={`absolute top-0.5 size-4.5 rounded-full bg-text transition-all ${after ? 'left-5.5' : 'left-0.5'}`} />
        </span>
        {label}
      </button>
      <dl role="status" className="mt-4 divide-y divide-border">
        {rows.map(([topic, before, then]) => (
          <div key={topic} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
            <dt className="font-semibold text-heading">{topic}</dt>
            <dd className="text-muted">{after ? then : before}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Phases({ phases, label = 'Project phases', noun = 'Phase' }) {
  return (
    <Tabs label={label} items={phases.map(([label, text]) => ({ label, text }))}>
      {(phase, i) => (
        <p className={`${card} p-5 leading-relaxed`}>
          <span className="font-semibold text-heading">
            {noun} {i + 1} of {phases.length}:{' '}
          </span>
          {phase.text}
        </p>
      )}
    </Tabs>
  )
}

export function Levels() {
  const [level, setLevel] = useState(0)
  const [name, seconds] = axisLevels[level]
  return (
    <div className={`${card} p-5`}>
      <ol className="flex flex-wrap gap-2">
        {axisLevels.map(([label], i) => (
          <li key={label}>
            <button
              type="button"
              aria-pressed={i === level}
              onClick={() => setLevel(i)}
              className="press min-h-11 rounded-lg border border-control px-3 py-2 text-sm font-semibold aria-pressed:border-saber aria-pressed:shadow-[0_0_10px_var(--saber)]"
            >
              {i + 1}. {label}
            </button>
          </li>
        ))}
      </ol>
      <div role="status" className="mt-5">
        <p className="font-semibold text-heading">
          Level {level + 1}: {name}
        </p>
        <p className="text-muted">
          {seconds} seconds per question. {level === 0 ? 'Open from the start.' : `Unlocks after ${axisLevels[level - 1][0]}.`}
        </p>
        <div aria-hidden="true" className="mt-3 h-2 rounded-full bg-border">
          <div className="h-full rounded-full bg-saber transition-all" style={{ width: `${(seconds / 20) * 100}%` }} />
        </div>
      </div>
    </div>
  )
}

export default function StoryExtra({ type, story }) {
  if (type === 'compare') return <Compare rows={story.compare} label={story.compareLabel ?? 'Show the clinic with our system'} />
  if (type === 'phases') return <Phases phases={story.phases} />
  if (type === 'sale') return <Phases phases={story.sale} label="Steps of a sale" noun="Step" />
  if (type === 'levels') return <Levels />
  if (type === 'reports') return <Gallery shots={galleries.clinic.shots.filter((s) => s.group === 'Reports')} label="PDF report" />
  return null
}
