import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { profile, projects } from '../data/portfolio.js'
import { toggleMotion, toggleTheme } from '../hooks/usePreferences.js'
import { jumpToLightspeed } from './Starfield.jsx'

/** Keyboard-first jump menu, opened with Ctrl+K or Cmd+K. */
export default function CommandMenu() {
  const navigate = useNavigate()
  const dialog = useRef(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [notice, setNotice] = useState('')

  const open = () => {
    if (dialog.current.open) return
    setQuery('')
    setActive(0)
    setNotice('')
    dialog.current.showModal()
  }

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        open()
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  const commands = [
    ...['projects', 'services', 'skills', 'certificates', 'about', 'contact'].map((id) => ({
      label: `Go to ${id}`,
      run: () => navigate(`/#${id}`),
    })),
    ...projects.flatMap((p) => [
      { label: `${p.title}: origin story`, run: () => navigate(`/projects/${p.id}`) },
      { label: `${p.title}: documentation`, run: () => navigate(`/projects/${p.id}/docs`) },
      { label: `${p.title}: gallery`, run: () => navigate(`/projects/${p.id}/gallery`) },
    ]),
    { label: 'Switch light or dark side', run: toggleTheme },
    { label: 'Turn animations on or off', run: toggleMotion },
    { label: 'Jump to lightspeed', run: jumpToLightspeed },
    {
      label: 'Copy email address',
      keepOpen: true,
      run: () =>
        navigator.clipboard.writeText(profile.email).then(
          () => setNotice('Email copied.'),
          () => setNotice(`Copy failed. The address is ${profile.email}`),
        ),
    },
    { label: 'Download resume', run: () => Object.assign(document.createElement('a'), { href: profile.resume.href, download: profile.resume.filename }).click() },
    { label: 'Open GitHub profile', run: () => window.open(profile.github, '_blank', 'noopener') },
  ]
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const matches = commands.filter((c) => words.every((w) => c.label.toLowerCase().includes(w)))

  const run = (command) => {
    if (!command) return
    if (!command.keepOpen) dialog.current.close()
    command.run()
  }

  const onKeyDown = (e) => {
    const move = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (move && matches.length) {
      e.preventDefault()
      const next = (active + move + matches.length) % matches.length
      setActive(next)
      document.getElementById(`command-${next}`)?.scrollIntoView({ block: 'nearest' })
    }
    if (e.key === 'Enter') {
      e.preventDefault()
      run(matches[active])
    }
  }

  return (
    <>
      {/* No header button: this opens from the keyboard only. */}
      <dialog
        ref={dialog}
        aria-label="Command menu"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="mx-auto mt-[10vh] w-[min(92vw,34rem)] rounded-2xl border border-border bg-surface p-0 text-text"
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="size-5 shrink-0 text-muted" aria-hidden="true" />
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={matches[active] ? `command-${active}` : undefined}
            aria-label="Search commands"
            placeholder="Where to, traveler?"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            onKeyDown={onKeyDown}
            className="min-h-14 w-full bg-transparent"
          />
        </div>
        <ul id="command-list" role="listbox" aria-label="Commands" className="max-h-[50vh] overflow-y-auto p-2">
          {matches.map((command, i) => (
            <li
              key={command.label}
              id={`command-${i}`}
              role="option"
              aria-selected={i === active}
              onPointerMove={() => setActive(i)}
              onClick={() => run(command)}
              className="min-h-11 cursor-pointer rounded-lg px-3 py-2.5 aria-selected:bg-btn aria-selected:text-btn-text"
            >
              {command.label}
            </li>
          ))}
        </ul>
        <p role="status" className="px-5 pb-3 text-sm text-muted">
          {notice || (matches.length ? '' : 'No matching command.')}
        </p>
      </dialog>
    </>
  )
}
