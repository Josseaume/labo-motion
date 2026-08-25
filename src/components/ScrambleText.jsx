import { useEffect, useRef, useState } from 'react'
import useReducedMotion from '../hooks/useReducedMotion.js'

const GLYPHS = '!<>-_\\/[]{}—=+*^?#'

/**
 * Texte « scramble » : les caractères se brouillent puis se révèlent
 * de gauche à droite.
 * trigger: "mount" (au chargement, après delay) ou "hover".
 */
export default function ScrambleText({ text, trigger = 'mount', delay = 0, speed = 2, className = '' }) {
  const [display, setDisplay] = useState(trigger === 'mount' ? '' : text)
  const busyRef = useRef(false)
  const rafRef = useRef(0)
  const reduced = useReducedMotion()

  const run = () => {
    if (busyRef.current) return
    busyRef.current = true
    let frame = 0
    const total = text.length * speed
    const tick = () => {
      let out = ''
      for (let i = 0; i < text.length; i++) {
        const revealed = frame / speed > i
        out += revealed ? text[i] : text[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0]
      }
      setDisplay(out)
      frame++
      if (frame <= total + speed) rafRef.current = requestAnimationFrame(tick)
      else {
        setDisplay(text)
        busyRef.current = false
      }
    }
    tick()
  }

  useEffect(() => {
    if (trigger !== 'mount') return
    if (reduced) {
      setDisplay(text)
      return
    }
    const t = setTimeout(run, delay)
    return () => {
      clearTimeout(t)
      cancelAnimationFrame(rafRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  return (
    <span className={className} onMouseEnter={trigger === 'hover' && !reduced ? run : undefined}>
      {display || ' '}
    </span>
  )
}
