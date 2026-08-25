import { useMemo } from 'react'
import Reveal from './Reveal.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import './Meteors.css'

/** Ciel d'étoiles scintillantes traversé de météores aléatoires. */
export default function Meteors() {
  const reduced = useReducedMotion()

  const stars = useMemo(
    () =>
      Array.from({ length: 40 }, () => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: `${Math.random() * 3}s`,
      })),
    [],
  )
  const meteors = useMemo(
    () =>
      Array.from({ length: 9 }, () => ({
        left: `${10 + Math.random() * 100}%`,
        duration: `${2.4 + Math.random() * 3.2}s`,
        delay: `${Math.random() * 6}s`,
      })),
    [],
  )

  return (
    <Reveal>
      <div className="meteor-stage">
        {stars.map((s, i) => (
          <span key={i} className="star" style={{ left: s.left, top: s.top, animationDelay: s.delay }} />
        ))}
        {!reduced &&
          meteors.map((m, i) => (
            <span
              key={i}
              className="meteor"
              style={{ left: m.left, animationDuration: m.duration, animationDelay: m.delay }}
            />
          ))}
        <div className="core">
          La nuit porte projet
          <small>ATELIER OUVERT 24/7</small>
        </div>
      </div>
    </Reveal>
  )
}
