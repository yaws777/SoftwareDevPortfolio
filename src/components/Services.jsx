import { useRef, useState } from 'react'
import { Check, Globe, GraduationCap, Mail, Store } from 'lucide-react'
import { services } from '../data/portfolio.js'
import { Reveal, tiltProps } from './Effects.jsx'
import InquiryDialog from './InquiryDialog.jsx'
import { card, secondaryButton, Section } from './ui.jsx'

const icons = { capstone: GraduationCap, pos: Store, website: Globe }

export default function Services() {
  const dialog = useRef(null)
  const [selected, setSelected] = useState(null)
  const inquire = (service) => {
    setSelected(service)
    dialog.current.showModal()
  }

  return (
    <Section id="services" kicker="Hire the crew" title="Services">
      <Reveal>
        <ul className="grid gap-6 md:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.id] ?? Globe
            return (
              <li key={service.id} {...tiltProps()} className={`${card} flex flex-col p-6 transition-[border-color,transform] hover:border-saber`}>
                <span className="flex size-12 items-center justify-center rounded-xl border border-border text-heading">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{service.summary}</p>
                <ul className="mt-4 space-y-2">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-link" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <button type="button" aria-haspopup="dialog" onClick={() => inquire(service)} className={`${secondaryButton} w-full`}>
                    <Mail className="size-4" aria-hidden="true" /> Inquire
                    <span className="sr-only"> about {service.title}</span>
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      </Reveal>
      <InquiryDialog ref={dialog} service={selected} />
    </Section>
  )
}
