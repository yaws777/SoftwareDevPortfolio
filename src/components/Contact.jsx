import { useEffect, useState } from 'react'
import { Check, Copy, Download, Mail } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import SocialLinks from './SocialLinks.jsx'
import { container, primaryButton, secondaryButton } from './ui.jsx'

const messages = {
  idle: '',
  copied: 'Email copied. May the Force be with you.',
  failed: 'Copy failed. Select the address above to copy it.',
}

export default function Contact() {
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 4000)
    return () => clearTimeout(timer)
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <footer id="contact" className="border-t border-border">
      <div className={`${container} py-10 text-center sm:py-14`}>
        <h2 className="font-display text-2xl font-bold text-heading sm:text-4xl">Send a transmission</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
          Hiring a junior developer or need something built? I’d be glad to hear from you.
        </p>
        <a href={`mailto:${profile.email}`} className="saber-hover mt-6 inline-flex max-w-full items-center gap-2 break-all py-1 text-lg font-semibold text-link">
          <Mail className="size-5 shrink-0" aria-hidden="true" />
          {profile.email}
        </a>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={copy} className={secondaryButton}>
            {status === 'copied' ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            {status === 'copied' ? 'Copied!' : 'Copy Email'}
          </button>
          <a href={profile.resume.href} download={profile.resume.filename} className={primaryButton}>
            <Download className="size-4" aria-hidden="true" /> Resume (PDF)
          </a>
          <SocialLinks />
        </div>
        <p role="status" className="mt-3 min-h-6 text-sm text-muted">
          {messages[status]}
        </p>
        <p className="mt-8 text-sm text-muted">
          © {new Date().getFullYear()} {profile.firstName} {profile.restOfName}. Fan-inspired space theme, not affiliated with Lucasfilm.
        </p>
      </div>
    </footer>
  )
}
