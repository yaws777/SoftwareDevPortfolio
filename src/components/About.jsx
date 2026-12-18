import { Briefcase, GraduationCap } from 'lucide-react'
import { about } from '../data/portfolio.js'
import { card, Section } from './ui.jsx'

export default function About() {
  const timeline = [
    ...about.education.map((e) => ({ Icon: GraduationCap, type: 'Education', title: e.degree, sub: `${e.school}, ${e.place}`, period: e.period })),
    ...about.experience.map((x) => ({ Icon: Briefcase, type: 'Experience', title: x.title, sub: x.org, period: x.period, summary: x.summary })),
  ]

  return (
    <Section id="about" kicker="The origin" title="About Me & Education">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-4 text-lg leading-relaxed text-muted">
          {about.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="space-y-4">
          {timeline.map(({ Icon, type, title, sub, period, summary }) => (
            <li key={title} className={`${card} flex gap-4 p-5`}>
              <Icon className="mt-1 size-6 shrink-0 text-link" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-muted">
                  {type} · {period}
                </p>
                <h3 className="mt-1 font-semibold">{title}</h3>
                <p className="text-muted">{sub}</p>
                {summary && <p className="mt-2 text-muted">{summary}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
