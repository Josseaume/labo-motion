import { useEffect, useRef } from 'react'
import Reveal from './Reveal.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import './Buttons.css'

/** Bouton aimanté : glisse vers le curseur quand il approche. */
function MagnetButton({ children }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const btn = ref.current
    const zone = 90
    const onMove = (e) => {
      const r = btn.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const d = Math.hypot(dx, dy)
      btn.style.transform = d < zone ? `translate(${dx * 0.35}px,${dy * 0.35}px)` : ''
    }
    addEventListener('mousemove', onMove, { passive: true })
    return () => removeEventListener('mousemove', onMove)
  }, [reduced])

  return (
    <button ref={ref} className="btn btn-magnet">
      {children}
    </button>
  )
}

export default function Buttons() {
  return (
    <Reveal className="btn-row">
      <div>
        <button className="btn btn-shimmer">DÉPLOYER</button>
        <span className="btn-caption">shimmer</span>
      </div>
      <div>
        <button className="btn btn-beam">
          <span className="btn-beam-core">EXÉCUTER</span>
        </button>
        <span className="btn-caption">border beam</span>
      </div>
      <div>
        <MagnetButton>ATTRAPE-MOI</MagnetButton>
        <span className="btn-caption">magnétique</span>
      </div>
      <div>
        <button className="btn btn-ghost-glow">ALLUMER</button>
        <span className="btn-caption">néon</span>
      </div>
    </Reveal>
  )
}
