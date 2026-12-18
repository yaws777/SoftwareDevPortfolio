import { useEffect } from 'react'
import { profile } from '../data/portfolio.js'

export default function useTitle(page) {
  useEffect(() => {
    const name = `${profile.firstName} ${profile.restOfName}`
    document.title = page ? `${page} | ${name}` : `${name} | ${profile.role}`
  }, [page])
}
