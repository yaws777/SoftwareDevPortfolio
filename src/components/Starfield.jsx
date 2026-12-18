import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useMotion, useTheme } from '../hooks/usePreferences.js'

export const jumpToLightspeed = () => dispatchEvent(new Event('hyperspace'))

/** Drifting stars that follow the pointer, and streak past on page changes. */
export default function Starfield() {
  const canvas = useRef(null)
  const motion = useMotion()
  const theme = useTheme()
  const { pathname } = useLocation()
  const lastPath = useRef(pathname)

  useEffect(() => {
    const el = canvas.current
    const ctx = el.getContext('2d')
    const color = getComputedStyle(document.documentElement).getPropertyValue('--star').trim()
    const pointer = { x: 0, y: 0 }
    const eased = { x: 0, y: 0 }
    let stars = []
    let width = 0
    let height = 0
    let frame = 0
    let jumpUntil = 0

    const resize = () => {
      const scale = Math.min(devicePixelRatio || 1, 2)
      width = innerWidth
      height = innerHeight
      el.width = width * scale
      el.height = height * scale
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      stars = Array.from({ length: Math.min(220, Math.round((width * height) / 6000)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        depth: 0.2 + Math.random() * 0.8,
      }))
      if (!motion) draw(0)
    }

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height)
      const jumping = now < jumpUntil
      eased.x += (pointer.x - eased.x) * 0.05
      eased.y += (pointer.y - eased.y) * 0.05

      for (const star of stars) {
        if (motion) {
          star.y += star.depth * 0.15
          if (jumping) {
            star.x += (star.x - width / 2) * 0.06 * star.depth
            star.y += (star.y - height / 2) * 0.06 * star.depth
          }
          if (star.x < 0 || star.x > width || star.y < 0 || star.y > height) {
            // Respawn near the middle during a jump, along the top while drifting.
            star.x = jumping ? width / 2 + (Math.random() - 0.5) * 200 : Math.random() * width
            star.y = jumping ? height / 2 + (Math.random() - 0.5) * 200 : 0
          }
        }
        const x = star.x + eased.x * star.depth * 30
        const y = star.y + eased.y * star.depth * 30
        ctx.fillStyle = ctx.strokeStyle = `rgb(${color} / ${0.25 + star.depth * 0.6})`
        if (jumping) {
          ctx.lineWidth = star.depth * 1.8
          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.lineTo(x + (x - width / 2) * 0.18 * star.depth, y + (y - height / 2) * 0.18 * star.depth)
          ctx.stroke()
        } else {
          ctx.beginPath()
          ctx.arc(x, y, star.depth * 1.3, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      if (motion) frame = requestAnimationFrame(draw)
    }

    const move = (e) => {
      pointer.x = e.clientX / width - 0.5
      pointer.y = e.clientY / height - 0.5
    }
    const jump = () => (jumpUntil = performance.now() + 800)

    resize()
    addEventListener('resize', resize)
    if (motion) {
      addEventListener('pointermove', move, { passive: true })
      addEventListener('hyperspace', jump)
      frame = requestAnimationFrame(draw)
    }
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', resize)
      removeEventListener('pointermove', move)
      removeEventListener('hyperspace', jump)
    }
  }, [motion, theme])

  useEffect(() => {
    if (lastPath.current !== pathname) jumpToLightspeed()
    lastPath.current = pathname
  }, [pathname])

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
}
