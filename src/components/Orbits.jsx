import Reveal from './Reveal.jsx'
import './Orbits.css'

/** Anneaux en rotation, satellites contre-tournés pour rester droits. 100 % CSS. */
export default function Orbits() {
  return (
    <Reveal className="orbit-stage">
      <div className="ring r3">
        <span className="sat">CSS</span>
        <span className="sat b">SQL</span>
      </div>
      <div className="ring r2">
        <span className="sat">TS</span>
        <span className="sat b">JAVA</span>
      </div>
      <div className="ring r1">
        <span className="sat">JS</span>
      </div>
      <div className="orbit-center">CORE</div>
    </Reveal>
  )
}
