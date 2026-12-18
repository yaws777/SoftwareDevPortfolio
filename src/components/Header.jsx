import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, Moon, Sun, X, Zap, ZapOff } from 'lucide-react'
import { toggleMotion, toggleTheme, useMotion, useTheme } from '../hooks/usePreferences.js'
import CommandMenu from './CommandMenu.jsx'
import { profile } from '../data/portfolio.js'
import { container, iconButton, primaryButton } from './ui.jsx'

const nav = [
  ['/#projects', 'Projects'],
  ['/#services', 'Services'],
  ['/#skills', 'Skills'],
  ['/#certificates', 'Certificates'],
  ['/#about', 'About'],
]

export default function Header() {
  const theme = useTheme()
  const motion = useMotion()
  const [open, setOpen] = useState(false)
  const themeLabel = theme === 'dark' ? 'Switch to the light side (light mode)' : 'Switch to the dark side (dark mode)'

  return (
    <header
      className="sticky top-0 z-40 border-b border-border bg-bg/95"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <div className={`${container} flex h-16 items-center justify-between gap-4`}>
        <Link to="/" className="font-display text-lg font-black tracking-wider text-heading">
          {profile.firstName.toUpperCase()}
        </Link>

        <nav aria-label="Main" className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-16 border-b border-border bg-bg md:static md:block md:border-0 md:bg-transparent`}>
          <ul className="flex flex-col p-4 md:flex-row md:gap-4 md:p-0 lg:gap-8">
            {nav.map(([href, label]) => (
              <li key={href}>
                <Link to={href} onClick={() => setOpen(false)} className="saber-hover inline-block py-2 font-medium">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <CommandMenu />
          <button type="button" onClick={toggleMotion} className={iconButton} aria-pressed={motion} aria-label="Animations" title={motion ? 'Turn animations off' : 'Turn animations on'}>
            {motion ? <Zap className="size-5 text-heading" aria-hidden="true" /> : <ZapOff className="size-5" aria-hidden="true" />}
          </button>
          <button type="button" onClick={toggleTheme} className={iconButton} aria-label={themeLabel} title={themeLabel}>
            {theme === 'dark' ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
          </button>
          <Link to={{ hash: '#contact' }} className={`${primaryButton} max-sm:hidden md:max-lg:hidden`}>
            Get in touch
          </Link>
          <button
            type="button"
            className={`${iconButton} md:hidden`}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}
