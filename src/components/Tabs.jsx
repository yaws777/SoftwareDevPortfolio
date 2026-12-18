import { useId, useRef, useState } from 'react'

/** Accessible tabs: arrow keys, Home and End move between tabs. */
export default function Tabs({ label, items, children }) {
  const [active, setActive] = useState(0)
  const id = useId()
  const refs = useRef([])

  const onKeyDown = (e) => {
    const last = items.length - 1
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setActive(next)
    refs.current[next].focus()
  }

  return (
    <div>
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <button
            key={item.label}
            ref={(el) => (refs.current[i] = el)}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKeyDown}
            className="press min-h-11 rounded-full border border-control px-4 py-2 text-sm font-semibold aria-selected:border-btn aria-selected:bg-btn aria-selected:text-btn-text"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} tabIndex={0} className="mt-5">
        {children(items[active], active)}
      </div>
    </div>
  )
}
