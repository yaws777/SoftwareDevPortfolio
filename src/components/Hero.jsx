import { ArrowRight, Download, MapPin } from 'lucide-react'
import { heroBadges, heroPhrases, profile } from '../data/portfolio.js'
import SocialLinks from './SocialLinks.jsx'
import TypedLine from './TypedLine.jsx'
import { tiltProps } from './Effects.jsx'
import TechIcon from './TechIcon.jsx'
import { container, primaryButton, secondaryButton } from './ui.jsx'

const badgePositions = ['-left-3 top-8', '-right-3 top-24', '-left-5 bottom-20', '-right-2 bottom-6']

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className={`${container} grid flex-1 content-center items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:py-6`}>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-link">{profile.role}</p>
        <h1 id="hero-title" className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl lg:text-[clamp(2rem,min(8svh,4.4vw),3.75rem)]">
          Hi, I’m{' '}
          <span className="relative inline-block border-2 border-saber px-3 text-heading">
            {profile.firstName}
            {['-left-1.5 -top-1.5', '-right-1.5 -top-1.5', '-bottom-1.5 -left-1.5', '-bottom-1.5 -right-1.5'].map((pos) => (
              <span key={pos} aria-hidden="true" className={`absolute size-2.5 bg-saber ${pos}`} />
            ))}
          </span>
          <span className="mt-2 block">{profile.restOfName}</span>
        </h1>
        <div className="mt-6 lg:mt-[min(1.5rem,2svh)]">
          <TypedLine prefix="I build" phrases={heroPhrases} />
        </div>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{profile.valueProposition}</p>
        <p className="mt-4 flex items-center gap-2 text-muted">
          <MapPin className="size-4" aria-hidden="true" />
          {profile.location}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-[min(2rem,3svh)]">
          <a href="#projects" className={primaryButton}>
            View Projects <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a href={profile.resume.href} download={profile.resume.filename} className={secondaryButton}>
            <Download className="size-4" aria-hidden="true" /> Download Resume
          </a>
          <SocialLinks />
        </div>
      </div>

      <div {...tiltProps()} className="relative mx-auto w-full max-w-sm px-4 transition-transform">
        <div aria-hidden="true" className="absolute inset-0 rotate-6 rounded-3xl bg-gradient-to-br from-saber/70 to-link/60" />
        <div className="relative overflow-hidden rounded-3xl border border-border bg-white pt-8">
          <img
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={profile.photo.width}
            height={profile.photo.height}
            fetchPriority="high"
            className="h-auto w-full"
          />
        </div>
        <ul aria-label="Main tools">
          {heroBadges.map((badge, i) => (
            <li
              key={badge}
              className={`absolute flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm font-semibold shadow-lg transition-transform hover:-translate-y-1 ${badgePositions[i % badgePositions.length]}`}
            >
              <TechIcon name={badge} />
              {badge}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
