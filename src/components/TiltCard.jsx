import { useRef } from 'react'
import Reveal from './Reveal.jsx'
import './TiltCard.css'

/** Carte 3D : rotation vers le curseur, contenu étagé en translateZ, reflet. */
export default function TiltCard() {
  const ref = useRef(null)

  const onMove = (e) => {
    const card = ref.current
    const r = card.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    card.style.transform = `rotateY(${(px - 0.5) * 22}deg) rotateX(${(0.5 - py) * 16}deg)`
    card.style.setProperty('--gx', `${px * 100}%`)
    card.style.setProperty('--gy', `${py * 100}%`)
  }
  const onLeave = () => {
    ref.current.style.transform = 'rotateY(0) rotateX(0)'
  }

  return (
    <Reveal className="tilt-zone">
      <div ref={ref} className="tilt-card" onMouseMove={onMove} onMouseLeave={onLeave}>
        <div className="tilt-glare" />
        <span className="chip">HOLOGRAMME</span>
        <h3>Penche-moi</h3>
        <p>
          Trois plans de profondeur : la puce, le titre et ce paragraphe ne bougent pas à la même
          vitesse. C'est ça qui vend l'effet 3D.
        </p>
      </div>
    </Reveal>
  )
}
