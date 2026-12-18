import { useRef, useState } from 'react'
import { Pause, Play, X } from 'lucide-react'
import { iconButton, primaryButton } from './ui.jsx'

/** Optional space-opera intro. Static, scrollable text when reduced motion is requested. */
export default function OpeningCrawl({ episode, title, paragraphs }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const [paused, setPaused] = useState(false)

  const play = () => {
    setPaused(false)
    setOpen(true)
    ref.current.showModal()
  }

  return (
    <>
      <button type="button" onClick={play} className={primaryButton}>
        <Play className="size-4" aria-hidden="true" /> Play opening crawl
      </button>
      <dialog
        ref={ref}
        aria-label={`Opening crawl: ${title}`}
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black p-0 text-[#ffd23f]"
      >
        <div className="absolute right-4 top-4 z-10 flex gap-2 text-white">
          <button type="button" onClick={() => setPaused(!paused)} className={`${iconButton} crawl-pause border-white/60 bg-black text-white`} aria-label={paused ? 'Resume crawl' : 'Pause crawl'}>
            {paused ? <Play className="size-5" aria-hidden="true" /> : <Pause className="size-5" aria-hidden="true" />}
          </button>
          <button type="button" autoFocus onClick={() => ref.current.close()} className={`${iconButton} border-white/60 bg-black text-white`} aria-label="Close crawl">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        {/* Mounted only while open, so the crawl restarts every time. */}
        {open && (
          <div className="crawl-stage">
            <div className="crawl-text" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
              <p className="text-center font-display text-xl font-bold">{episode}</p>
              <h2 className="mb-10 mt-3 text-center font-display text-3xl font-black uppercase sm:text-5xl">{title}</h2>
              {paragraphs.map((text) => (
                <p key={text} className="mb-8 text-justify text-xl font-bold leading-relaxed sm:text-3xl">
                  {text}
                </p>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
