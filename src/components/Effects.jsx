import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { motionAllowed } from '../hooks/usePreferences.js'

/** Saber-shaped reading progress bar plus a back-to-top button. */
export function ScrollProgress() {
  const bar = useRef(null)
  const [showTop, setShowTop] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`
      setShowTop(scrollY > 700)
    }
    const onScroll = () => (frame ||= requestAnimationFrame(update))
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
    }
  }, [pathname])

  return (
    <>
      <div ref={bar} aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-saber shadow-[0_0_10px_var(--saber)]" style={{ transform: 'scaleX(0)' }} />
      {showTop && (
        <button
          type="button"
          onClick={() => {
            scrollTo({ top: 0 })
            document.getElementById('main')?.focus({ preventScroll: true })
          }}
          aria-label="Back to top"
          className="press fixed bottom-5 right-5 z-30 inline-flex size-11 items-center justify-center rounded-full border border-control bg-surface shadow-lg hover:border-saber"
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </button>
      )}
    </>
  )
}

/** Scrolls to the #anchor or the top after navigation, and moves focus on page changes. */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const previous = useRef(pathname)

  useEffect(() => {
    const changedPage = previous.current !== pathname
    previous.current = pathname
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else if (changedPage) scrollTo({ top: 0, behavior: 'instant' })
    if (changedPage && !target) document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, hash, key])

  return null
}

/** Fades its content in the first time it scrolls into view. */
export function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true)
        observer.disconnect()
      }
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${className}`} data-shown={shown}>
      {children}
    </div>
  )
}

/** Tilts a card toward the mouse. Mouse only, and off when reduced motion is requested. */
export function tiltProps() {
  return {
    onPointerMove: (e) => {
      if (e.pointerType !== 'mouse' || !motionAllowed()) return
      const box = e.currentTarget.getBoundingClientRect()
      const x = (e.clientX - box.left) / box.width - 0.5
      const y = (e.clientY - box.top) / box.height - 0.5
      e.currentTarget.style.transform = `perspective(1000px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg)`
    },
    onPointerLeave: (e) => {
      e.currentTarget.style.transform = ''
    },
  }
}
