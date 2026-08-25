import { useEffect, useRef } from 'react'
import useReducedMotion from '../hooks/useReducedMotion.js'

/** Grille d'aiguilles qui s'orientent vers le curseur avec inertie. */
export default function MagnetLines() {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const dpr = Math.min(devicePixelRatio || 1, 2)
    let W, H, pins = [], raf
    let mx = -1e4, my = -1e4

    const build = () => {
      W = cv.clientWidth
      H = cv.clientHeight
      cv.width = W * dpr
      cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      pins = []
      const gap = 44
      for (let y = gap; y < H; y += gap)
        for (let x = gap; x < W; x += gap) pins.push({ x, y, a: Math.PI / 4, ta: Math.PI / 4 })
    }
    build()
    addEventListener('resize', build, { passive: true })

    const onMove = (e) => {
      const r = cv.getBoundingClientRect()
      mx = e.clientX - r.left
      my = e.clientY - r.top
    }
    cv.addEventListener('mousemove', onMove, { passive: true })

    const frame = (t) => {
      ctx.clearRect(0, 0, W, H)
      for (const p of pins) {
        if (mx > -1e3) p.ta = Math.atan2(my - p.y, mx - p.x)
        else p.ta = Math.PI / 4 + Math.sin(t * 0.0006 + p.x * 0.01 + p.y * 0.008) * 0.5
        let diff = p.ta - p.a
        while (diff > Math.PI) diff -= 2 * Math.PI
        while (diff < -Math.PI) diff += 2 * Math.PI
        p.a += diff * 0.1
        const d = Math.hypot(p.x - mx, p.y - my)
        const near = Math.max(0, 1 - d / 220)
        const len = 13 + near * 7
        ctx.strokeStyle =
          near > 0.02
            ? `rgba(244,${114 + near * 80},182,${0.35 + near * 0.65})`
            : 'rgba(139,148,171,.4)'
        ctx.lineWidth = 1.6 + near * 0.9
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(p.x - Math.cos(p.a) * len, p.y - Math.sin(p.a) * len)
        ctx.lineTo(p.x + Math.cos(p.a) * len, p.y + Math.sin(p.a) * len)
        ctx.stroke()
      }
      if (!reduced) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', build)
      cv.removeEventListener('mousemove', onMove)
    }
  }, [reduced])

  return (
    <div className="stage">
      <canvas ref={ref} style={{ cursor: 'crosshair' }} />
    </div>
  )
}
