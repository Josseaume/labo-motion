import { useEffect, useRef } from 'react'
import useReducedMotion from '../hooks/useReducedMotion.js'
import './BlobCursor.css'

/** Curseur double : point net + blob qui traîne derrière (lerp). */
export default function BlobCursor() {
  const dotRef = useRef(null)
  const blobRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const dot = dotRef.current
    const blob = blobRef.current
    let mx = innerWidth / 2, my = innerHeight / 2
    let bx = mx, by = my
    let raf

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      dot.style.transform = `translate(${mx}px,${my}px)`
    }
    const onOver = (e) => {
      const hot = e.target.closest('button, a, .dock-item, .spot-card, .m-item')
      blob.classList.toggle('is-hover', Boolean(hot))
    }
    const loop = () => {
      bx += (mx - bx) * 0.14
      by += (my - by) * 0.14
      blob.style.transform = `translate(${bx}px,${by}px)`
      raf = requestAnimationFrame(loop)
    }
    addEventListener('mousemove', onMove, { passive: true })
    addEventListener('mouseover', onOver, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      removeEventListener('mousemove', onMove)
      removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  if (reduced) return null
  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={blobRef} className="cursor-blob" />
    </>
  )
}
