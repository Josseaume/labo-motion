import Aurora from './Aurora.jsx'
import ScrambleText from './ScrambleText.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <header className="hero">
      <Aurora className="hero-aurora" />
      <div className="hero-grain" />
      <div className="hero-inner">
        <p className="eyebrow">SPEC-00 · AURORA + SHEEN + SCRAMBLE</p>
        <h1>
          LABO
          <br />
          MOTION
        </h1>
        <p className="sub">
          <ScrambleText text="douze effets, zéro dépendance, 100 % fait maison." delay={400} />
        </p>
      </div>
      <p className="scroll-hint">▼ DESCENDRE</p>
    </header>
  )
}
