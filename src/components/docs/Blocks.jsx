import { useState } from 'react'
import { ArrowDown, ArrowRight, Check } from 'lucide-react'
import Tabs from '../Tabs.jsx'
import { card } from '../ui.jsx'

export function RoleExplorer({ roles }) {
  return (
    <Tabs label="User roles" items={roles}>
      {(role) => (
        <div className={`${card} p-5`}>
          <p className="font-semibold">{role.summary}</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {role.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-muted">
                <Check className="mt-1 size-4 shrink-0 text-link" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Tabs>
  )
}

export function ArchitectureMap({ nodes, flow = false }) {
  const [active, setActive] = useState(nodes[0].id)
  const node = nodes.find((n) => n.id === active)
  return (
    <div>
      <ul className="flex flex-col items-stretch gap-2 md:flex-row md:items-center md:justify-center">
        {nodes.map((n, i) => (
          <li key={n.id} className="flex flex-col items-center gap-2 md:flex-row">
            <button
              type="button"
              aria-pressed={n.id === active}
              onClick={() => setActive(n.id)}
              className="press min-h-14 w-full rounded-xl border-2 border-control bg-surface px-4 py-3 font-semibold hover:border-saber aria-pressed:border-saber aria-pressed:shadow-[0_0_12px_var(--saber)]"
            >
              {n.label}
            </button>
            {flow && i < nodes.length - 1 && (
              <>
                <ArrowRight className="hidden size-5 text-muted md:block" aria-hidden="true" />
                <ArrowDown className="size-5 text-muted md:hidden" aria-hidden="true" />
              </>
            )}
          </li>
        ))}
      </ul>
      <p role="status" className={`${card} mt-4 p-5 leading-relaxed`}>
        <span className="font-semibold text-heading">{node.label}: </span>
        {node.text}
      </p>
    </div>
  )
}

export function Evaluation({ scores }) {
  const [active, setActive] = useState(null)
  const overall = scores.reduce((sum, [, value]) => sum + value, 0) / scores.length
  return (
    <div className={`${card} p-5`}>
      <ul className="space-y-2">
        {scores.map(([label, value]) => (
          <li key={label}>
            <button
              type="button"
              aria-pressed={active === label}
              onClick={() => setActive(active === label ? null : label)}
              className="press grid w-full gap-2 rounded-lg border border-transparent p-2 text-left hover:border-control aria-pressed:border-saber sm:grid-cols-[15rem_1fr_3rem] sm:items-center"
            >
              <span className="font-medium">{label}</span>
              <span aria-hidden="true" className="h-2 rounded-full bg-border">
                <span className="block h-full rounded-full bg-saber" style={{ width: `${(value / 5) * 100}%` }} />
              </span>
              <span className="font-semibold">{value.toFixed(2)}</span>
            </button>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-4 text-muted">
        {active
          ? `${active}: ${scores.find(([l]) => l === active)[1].toFixed(2)} out of 5, rated “Above Excellent” on the study’s scale.`
          : `Overall weighted mean ${overall.toFixed(2)} out of 5, from 100 student respondents. Pick a criterion for detail.`}
      </p>
    </div>
  )
}

export function CheckList({ rows }) {
  return (
    <ul className={`${card} divide-y divide-border px-5`}>
      {rows.map(([area, text]) => (
        <li key={area} className="grid gap-1 py-3 sm:grid-cols-[13rem_1fr_auto] sm:items-center sm:gap-4">
          <span className="font-semibold text-heading">{area}</span>
          <span className="text-muted">{text}</span>
          <span className="flex items-center gap-1 font-semibold text-link">
            <Check className="size-4" aria-hidden="true" /> Passed
          </span>
        </li>
      ))}
    </ul>
  )
}

export function ScoreCalculator() {
  const [left, setLeft] = useState(50)
  const [streak, setStreak] = useState(1)
  const multi = Math.min(2, 1 + 0.25 * (streak - 1))
  const points = Math.round((100 + left) * multi)
  return (
    <div className={`${card} grid gap-5 p-5 sm:grid-cols-2`}>
      <label className="font-semibold">
        Time left: {left}%
        <input type="range" min="0" max="100" step="5" value={left} onChange={(e) => setLeft(Number(e.target.value))} className="mt-2 h-11 w-full" />
      </label>
      <label className="font-semibold">
        Streak: {streak} correct
        <input type="range" min="1" max="6" value={streak} onChange={(e) => setStreak(Number(e.target.value))} className="mt-2 h-11 w-full" />
      </label>
      <p role="status" className="sm:col-span-2">
        <span className="text-muted">
          (100 + {left}) × {multi} ={' '}
        </span>
        <span className="font-display text-2xl font-bold text-heading">{points} points</span>
      </p>
    </div>
  )
}
