import Reveal from './Reveal.jsx'
import './SpotlightCards.css'

const CARDS = [
  {
    cls: '',
    glyph: '◍',
    title: 'Bordure lumineuse',
    text: 'Un halo radial peint sur le calque de bordure, révélé uniquement au survol.',
  },
  {
    cls: 'c2',
    glyph: '◐',
    title: 'Halo intérieur',
    text: 'Le même dégradé, plus large et plus doux, projeté dans la carte elle-même.',
  },
  {
    cls: 'c3',
    glyph: '◉',
    title: 'Deux variables CSS',
    text: "Tout l'effet tient dans deux variables mises à jour par un seul écouteur.",
  },
]

function onMove(e) {
  const card = e.currentTarget
  const r = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${e.clientX - r.left}px`)
  card.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function SpotlightCards() {
  return (
    <div className="cards">
      {CARDS.map((c) => (
        <Reveal key={c.title}>
          <div className={`spot-card ${c.cls}`.trim()} onMouseMove={onMove}>
            <div className="spot-card-inner">
              <div className="glyph">{c.glyph}</div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
