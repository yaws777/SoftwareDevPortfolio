import { useEffect, useRef, useState } from 'react'

export const primaryButton =
  'press inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-btn px-6 py-2.5 font-semibold text-btn-text hover:brightness-110'
export const secondaryButton =
  'press inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-control px-5 py-2.5 font-semibold text-text hover:border-heading'
export const iconButton =
  'press inline-flex size-11 items-center justify-center rounded-full border border-control text-text hover:border-heading'
export const card = 'rounded-2xl border border-border bg-surface'
export const container = 'mx-auto w-full max-w-6xl px-5 sm:px-8'

/** Link that opens in a new tab and says so to screen readers. */
export function ExternalLink({ children, ...props }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function Section({ id, title, kicker, children }) {
  const ref = useRef(null)
  const [lit, setLit] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLit(true)
        observer.disconnect()
      }
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    // Each section fills the screen under the header, so jumping to it shows that section alone.
    <section id={id} aria-labelledby={`${id}-title`} className={`${container} flex min-h-[calc(100svh-4rem-1px)] flex-col py-6 sm:py-6`}>
      <div className="my-auto">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-muted">{kicker}</p>
        <h2 id={`${id}-title`} className="mt-2 font-display text-2xl font-bold text-heading sm:text-4xl">
          {title}
        </h2>
        <div ref={ref} className="saber mt-4" data-lit={lit} aria-hidden="true" />
        <div className="mt-4">{children}</div>
      </div>
    </section>
  )
}
