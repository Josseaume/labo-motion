import { useRef } from 'react'
import Reveal from './Reveal.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import './Dock.css'

const ITEMS = [
  { name: 'TERMINAL', glyph: '⌘' },
  { name: 'CODE', glyph: '⌥' },
  { name: 'GIT', glyph: '⎇' },
  { name: 'MUSIQUE', glyph: '♪' },
  { name: 'CAFÉ', glyph: '☕' },
  { name: 'IDÉES', glyph: '✦' },
  { name: 'ENVOI', glyph: '↗' },
]

/** Dock façon macOS : la taille suit une courbe en cloche centrée sur le curseur. */
export default function Dock() {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  const onMove = (e) => {
    if (reduced) return
    ref.current.querySelectorAll('.dock-item').forEach((it) => {
      const r = it.getBoundingClientRect()
      const d = Math.abs(e.clientX - (r.left + r.width / 2))
      const s = 1 + Math.max(0, 1 - d / 140) * 0.85
      it.style.setProperty('--s', s.toFixed(3))
    })
  }
  const onLeave = () => {
    ref.current.querySelectorAll('.dock-item').forEach((it) => it.style.setProperty('--s', 1))
  }

  return (
    <Reveal className="dock-stage">
      <div ref={ref} className="dock" onMouseMove={onMove} onMouseLeave={onLeave}>
        {ITEMS.map((it) => (
          <button key={it.name} className="dock-item" data-name={it.name}>
            {it.glyph}
          </button>
        ))}
      </div>
    </Reveal>
  )
}
