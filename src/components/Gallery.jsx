import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { iconButton } from './ui.jsx'

export default function Gallery({ shots, label }) {
  const groups = ['All', ...new Set(shots.map((s) => s.group))]
  const [group, setGroup] = useState('All')
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const swipeStart = useRef(null)
  const visible = shots.filter((s) => group === 'All' || s.group === group)
  const current = index === null ? null : visible[index]

  const open = (i) => {
    setIndex(i)
    dialog.current.showModal()
  }
  const step = (by) => setIndex((i) => (i + by + visible.length) % visible.length)

  return (
    <>
      {groups.length > 2 && (
        <>
      <div role="group" aria-label={`Filter ${label} screenshots`} className="flex flex-wrap gap-2">
        {groups.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={group === name}
            onClick={() => setGroup(name)}
            className="press min-h-11 rounded-full border border-control px-4 py-2 text-sm font-semibold aria-pressed:border-btn aria-pressed:bg-btn aria-pressed:text-btn-text"
          >
            {name}
          </button>
        ))}
      </div>
      <p role="status" className="mt-3 text-sm text-muted">
        Showing {visible.length} of {shots.length} screenshots. Select one to enlarge it.
      </p>
        </>
      )}

      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((s, i) => (
          <li key={s.file}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => open(i)}
              className="group press flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface text-left hover:border-saber"
            >
              <span className="holo block w-full">
                {/* The caption below names the button, so the image stays silent. */}
                <img src={s.thumb} alt="" width="480" height="270" loading="lazy" decoding="async" className="aspect-video w-full object-cover object-top" />
              </span>
              <span className="p-3 text-sm font-medium">{s.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`${label} screenshot viewer`}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="m-auto max-h-[95dvh] w-[min(96vw,70rem)] rounded-2xl border border-border bg-surface p-3 text-text sm:p-5"
      >
        {current && (
          <figure>
            <img
              src={current.src}
              alt={current.caption}
              className="pop-in mx-auto max-h-[70dvh] w-auto max-w-full touch-pan-y select-none rounded-lg"
              key={current.file}
              draggable="false"
              onPointerDown={(e) => (swipeStart.current = e.clientX)}
              onPointerUp={(e) => {
                const moved = e.clientX - swipeStart.current
                if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1)
              }}
            />
            <figcaption role="status" className="mt-3 text-center">
              {current.caption}{' '}
              <span className="text-muted">
                ({index + 1} of {visible.length})
              </span>
            </figcaption>
          </figure>
        )}
        <div className="mt-3 flex justify-center gap-3">
          <button type="button" onClick={() => step(-1)} className={iconButton} aria-label="Previous screenshot">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" autoFocus onClick={() => dialog.current.close()} className={iconButton} aria-label="Close viewer">
            <X className="size-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => step(1)} className={iconButton} aria-label="Next screenshot">
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  )
}
