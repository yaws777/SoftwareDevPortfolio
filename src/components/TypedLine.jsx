import { useEffect, useState } from 'react'
import { useMotion } from '../hooks/usePreferences.js'

/** Types and erases each phrase in turn. Screen readers get the full list once. */
export default function TypedLine({ prefix, phrases }) {
  const motion = useMotion()
  const [step, setStep] = useState({ phrase: 0, length: 0, erasing: false })
  const full = phrases[step.phrase]

  useEffect(() => {
    if (!motion) return
    const atEnd = !step.erasing && step.length === full.length
    const timer = setTimeout(
      () => {
        if (atEnd) setStep({ ...step, erasing: true })
        else if (step.erasing && step.length === 0) setStep({ phrase: (step.phrase + 1) % phrases.length, length: 0, erasing: false })
        else setStep({ ...step, length: step.length + (step.erasing ? -1 : 1) })
      },
      atEnd ? 1800 : step.erasing ? 30 : 60,
    )
    return () => clearTimeout(timer)
  }, [motion, step, full, phrases.length])

  return (
    <p className="min-h-16 font-display text-lg font-bold sm:min-h-8 sm:text-xl">
      <span className="sr-only">
        {prefix} {phrases.map((p) => p.replace(/\.$/, '')).join(', ')}.
      </span>
      <span aria-hidden="true">
        {prefix} <span className="text-heading">{motion ? full.slice(0, step.length) : phrases[0]}</span>
        {motion && <span className="caret ml-0.5 inline-block h-5 w-0.5 bg-saber align-middle" />}
      </span>
    </p>
  )
}
