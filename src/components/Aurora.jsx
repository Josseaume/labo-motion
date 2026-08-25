import { useEffect, useRef } from 'react'
import useReducedMotion from '../hooks/useReducedMotion.js'

const BLOBS = [
  { c: [94, 234, 212], r: 0.55, sx: 0.3, sy: 0.35, fx: 0.00021, fy: 0.00017, ph: 0 },
  { c: [244, 114, 182], r: 0.48, sx: 0.68, sy: 0.3, fx: 0.00017, fy: 0.00023, ph: 2.1 },
  { c: [167, 139, 250], r: 0.6, sx: 0.5, sy: 0.72, fx: 0.00013, fy: 0.00019, ph: 4.2 },
  { c: [251, 191, 36], r: 0.34, sx: 0.82, sy: 0.65, fx: 0.00025, fy: 0.00014, ph: 1.3 },
]

/** Fond aurora : 4 nappes radiales additives sur un canvas basse résolution,
 *  flouté en CSS pour rester léger. */
export default function Aurora({ className = '' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    let raf

    const size = () => {
      cv.width = Math.max(320, innerWidth / 3)
      cv.height = Math.max(240, innerHeight / 3)
    }
    size()
    addEventListener('resize', size, { passive: true })

    const frame = (t) => {
      const w = cv.width, h = cv.height
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      for (const b of BLOBS) {
        const x = (b.sx + 0.17 * Math.sin(t * b.fx + b.ph)) * w
        const y = (b.sy + 0.15 * Math.cos(t * b.fy + b.ph)) * h
        const r = b.r * Math.min(w, h) * (1 + 0.1 * Math.sin(t * 0.0004 + b.ph))
        const g = ctx.createRadialGradient(x, y, 0, x, y, r)
        g.addColorStop(0, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},.55)`)
        g.addColorStop(1, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(x, y, r, 0, 7)
        ctx.fill()
      }
      if (!reduced) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', size)
    }
  }, [reduced])

  return <canvas ref={ref} className={className} />
}
