import { useEffect, useState } from 'react'
import { GitCommitHorizontal } from 'lucide-react'

const format = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
const ago = (date) => {
  const days = Math.round((new Date(date) - Date.now()) / 86_400_000)
  return Math.abs(days) < 45 ? format.format(days, 'day') : format.format(Math.round(days / 30), 'month')
}

/** Live "last push" date from the public GitHub API. Renders nothing if the request fails. */
export default function RepoActivity({ url }) {
  const [pushed, setPushed] = useState(null)

  useEffect(() => {
    const repo = url?.match(/github\.com\/([^/]+\/[^/]+?)\/?$/)?.[1]
    if (!repo) return
    let cancelled = false
    const key = `pushed:${repo}`
    const load = async () => {
      try {
        let date = sessionStorage.getItem(key)
        if (!date) {
          const response = await fetch(`https://api.github.com/repos/${repo}`)
          if (!response.ok) return
          date = (await response.json()).pushed_at
          // Cached for the visit: unauthenticated requests are rate limited.
          sessionStorage.setItem(key, date)
        }
        if (!cancelled) setPushed(date)
      } catch {
        /* offline or blocked: the line is optional */
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [url])

  if (!pushed) return null
  return (
    <p className="pop-in flex items-center gap-2 text-sm text-muted">
      <GitCommitHorizontal className="size-4 text-link" aria-hidden="true" />
      Code last pushed {ago(pushed)} <span className="rounded-full border border-border px-2 text-xs">live from GitHub</span>
    </p>
  )
}
