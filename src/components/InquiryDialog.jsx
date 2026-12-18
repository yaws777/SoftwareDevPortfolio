import { useState } from 'react'
import { Copy, Mail, Send, X } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import { ExternalLink, iconButton, primaryButton, secondaryButton } from './ui.jsx'

const field = 'mt-1 w-full rounded-lg border border-control bg-surface px-3 py-2 font-normal'

/**
 * Builds an email to the portfolio owner. The visitor sends it from Gmail or their own mail app,
 * so it works without a server and on computers with no mail app set up.
 */
export default function InquiryDialog({ ref, service }) {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [notice, setNotice] = useState('')

  const subject = `Inquiry: ${service?.title ?? 'Services'}`
  const body = `Hi ${profile.firstName},\n\n${message.trim() || `I am interested in your ${service?.title ?? ''} service.`}\n\n${name.trim()}`
  const query = (params) => Object.entries(params).map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join('&')
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&${query({ to: profile.email, su: subject, body })}`
  const mailto = `mailto:${profile.email}?${query({ subject, body })}`

  const copy = () =>
    navigator.clipboard.writeText(profile.email).then(
      () => setNotice('Email address copied.'),
      () => setNotice('Copy failed. Select the address above.'),
    )

  return (
    <dialog
      ref={ref}
      aria-labelledby="inquiry-title"
      onClose={() => setNotice('')}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto max-h-[92dvh] w-[min(92vw,32rem)] rounded-2xl border border-border bg-surface p-6 text-text"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 id="inquiry-title" className="font-display text-lg font-bold text-heading">
          {subject}
        </h3>
        <button type="button" onClick={(e) => e.currentTarget.closest('dialog').close()} className={`${iconButton} shrink-0`} aria-label="Close">
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-2 break-all text-sm text-muted">To: {profile.email}</p>

      <label className="mt-4 block text-sm font-semibold">
        Your name
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={`${field} min-h-11`} />
      </label>
      <label className="mt-4 block text-sm font-semibold">
        What do you need?
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className={field} />
      </label>

      <div className="mt-5 flex flex-wrap gap-3">
        <ExternalLink href={gmail} className={`${primaryButton} flex-1 whitespace-nowrap`}>
          <Send className="size-4" aria-hidden="true" /> Send with Gmail
        </ExternalLink>
        <a href={mailto} className={`${secondaryButton} flex-1 whitespace-nowrap`}>
          <Mail className="size-4" aria-hidden="true" /> Mail app
        </a>
        <button type="button" onClick={copy} className={`${secondaryButton} flex-1 whitespace-nowrap`}>
          <Copy className="size-4" aria-hidden="true" /> Copy email
        </button>
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm text-muted">
        {notice}
      </p>
    </dialog>
  )
}
