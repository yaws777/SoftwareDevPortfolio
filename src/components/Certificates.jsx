import { Award, Briefcase, Building2, ExternalLink as ExternalIcon } from 'lucide-react'
import { certificates } from '../data/portfolio.js'
import { card, ExternalLink, secondaryButton, Section } from './ui.jsx'

const icons = { enterprise: Building2, course: Award, training: Briefcase }

export default function Certificates() {
  return (
    <Section id="certificates" kicker="Jedi training" title="Certificates & Training">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert) => {
          const Icon = icons[cert.kind] ?? Award
          return (
            <li key={cert.title} className={`${card} flex flex-col p-6`}>
              <span className="flex size-12 items-center justify-center rounded-xl border border-border text-heading">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-semibold leading-snug">{cert.title}</h3>
              <p className="mt-2 text-muted">{cert.issuer}</p>
              <p className="text-sm text-muted">Issued {cert.date}</p>
              <div className="mt-auto pt-5">
                <ExternalLink href={cert.href} className={secondaryButton}>
                  <ExternalIcon className="size-4" aria-hidden="true" /> View Credential
                  <span className="sr-only">: {cert.title}</span>
                </ExternalLink>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
