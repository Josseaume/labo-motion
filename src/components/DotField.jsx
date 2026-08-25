import { useEffect, useRef } from 'react'
import useReducedMotion from '../hooks/useReducedMotion.js'

/** Grille de particules qui ondule toute seule et fuit le curseur. */
export default function DotField() {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const dpr = Math.min(devicePixelRatio || 1, 2)
    let W, H, dots = [], raf
    let mx = -1e4, my = -1e4

    const build = () => {
      W = cv.clientWidth
      H = cv.clientHeight
      cv.width = W * dpr
      cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      const gap = 26
      for (let y = gap; y < H; y += gap)
        for (let x = gap; x < W; x += gap) dots.push({ ox: x, oy: y, x, y })
    }
    build()
    addEventListener('resize', build, { passive: true })

    const onMove = (e) => {
      const r = cv.getBoundingClientRect()
      mx = e.clientX - r.left
      my = e.clientY - r.top
    }
    const onLeave = () => {
      mx = -1e4
      my = -1e4
    }
    cv.addEventListener('mousemove', onMove, { passive: true })
    cv.addEventListener('mouseleave', onLeave)

    const frame = (t) => {
      ctx.clearRect(0, 0, W, H)
      for (const d of dots) {
        const wob = Math.sin(t * 0.0011 + d.ox * 0.02 + d.oy * 0.013) * 2.2
        let tx = d.ox, ty = d.oy + wob
        const dx = tx - mx, dy = ty - my
        const dist = Math.hypot(dx, dy), R = 110
        if (dist < R) {
          const f = (R - dist) / R
          tx += (dx / dist) * f * 34
          ty += (dy / dist) * f * 34
        }
        d.x += (tx - d.x) * 0.12
        d.y += (ty - d.y) * 0.12
        const near = Math.max(0, 1 - Math.hypot(d.x - mx, d.y - my) / 150)
        ctx.fillStyle =
          near > 0.01
            ? `rgba(${94 + near * 150},${234 - near * 120},${212 - near * 30},${0.35 + near * 0.6})`
            : 'rgba(139,148,171,.35)'
        ctx.beginPath()
        ctx.arc(d.x, d.y, 1.6 + near * 1.4, 0, 7)
        ctx.fill()
      }
      if (!reduced) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', build)
      cv.removeEventListener('mousemove', onMove)
      cv.removeEventListener('mouseleave', onLeave)
    }
  }, [reduced])

  return (
    <div className="stage">
      <canvas ref={ref} />
    </div>
  )
}
