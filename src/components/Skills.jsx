import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Database, Monitor, Wrench } from 'lucide-react'
import { projects, skills } from '../data/portfolio.js'
import TechIcon from './TechIcon.jsx'
import { card, Section } from './ui.jsx'

const icons = [Monitor, Database, Wrench]
// Skill names that are written differently in a project's stack.
const aliases = { 'Express.js': 'Express', 'Unity (C#)': 'Unity' }
const usedIn = (skill) => projects.filter((p) => p.stack.includes(aliases[skill] ?? skill))

export default function Skills() {
  const [selected, setSelected] = useState('React')
  const matches = usedIn(selected)

  return (
    <Section id="skills" kicker="Choose your weapons" title="Tech Stack">
      <p className="-mt-4 mb-6 text-muted">Pick a skill to see where I used it.</p>
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map(({ category, items }, i) => {
          const Icon = icons[i % icons.length]
          return (
            <div key={category} className={`${card} p-6`}>
              <h3 className="flex items-center gap-3 font-display font-bold">
                <Icon className="size-5 text-link" aria-hidden="true" />
                {category}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      aria-pressed={selected === item}
                      onClick={() => setSelected(item)}
                      className="press flex min-h-10 items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm hover:-translate-y-0.5 hover:border-saber aria-pressed:border-saber aria-pressed:shadow-[0_0_10px_var(--saber)]"
                    >
                      <TechIcon name={item} />
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
      <div role="status" className={`${card} mt-6 flex flex-wrap items-center gap-3 p-5`}>
        <TechIcon name={selected} className="size-7" />
        <p className="font-semibold">{selected}</p>
        {matches.length ? (
          <p className="text-muted">
            used in{' '}
            {matches.map((p, i) => (
              <span key={p.id}>
                {i > 0 && ' and '}
                <Link to={`/projects/${p.id}`} className="font-semibold text-link underline underline-offset-4">
                  {p.title}
                </Link>
              </span>
            ))}
          </p>
        ) : (
          <p className="text-muted">is part of my toolkit.</p>
        )}
      </div>
    </Section>
  )
}
