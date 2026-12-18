import { useSyncExternalStore } from 'react'

// Theme and motion live as data attributes on <html>, so CSS and every component agree.
const root = document.documentElement

const subscribe = (onChange) => {
  const observer = new MutationObserver(onChange)
  observer.observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-motion'] })
  return () => observer.disconnect()
}

// Save only an explicit choice, so first-time visitors keep following their system setting.
const choose = (key, value) => {
  root.dataset[key] = value
  try {
    localStorage.setItem(key, value)
  } catch {
    /* storage blocked: the choice lasts for this visit only */
  }
}

export const motionAllowed = () => root.dataset.motion !== 'reduced'
export const toggleMotion = () => choose('motion', motionAllowed() ? 'reduced' : 'full')
export const toggleTheme = () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light'
  choose('theme', next)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#f4f6fb' : '#07090f')
}

export const useTheme = () => useSyncExternalStore(subscribe, () => root.dataset.theme || 'dark')
export const useMotion = () => useSyncExternalStore(subscribe, motionAllowed)
