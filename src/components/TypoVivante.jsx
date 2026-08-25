import { useEffect, useState } from 'react'
import Reveal from './Reveal.jsx'
import ScrambleText from './ScrambleText.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import './TypoVivante.css'

function WaveText({ text }) {
  return (
    <span className="fx-wave">
      {[...text].map((ch, i) => (
        <span key={i} style={{ '--i': i }}>
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </span>
  )
}

function Typewriter({ words }) {
  const reduced = useReducedMotion()
  const [state, setState] = useState({ wi: 0, ci: 0, del: false })

  useEffect(() => {
    if (reduced) return
    const word = words[state.wi]
    let pause = state.del ? 45 : 95
    if (!state.del && state.ci === word.length) pause = 1500
    else if (state.del && state.ci === 0) pause = 350
    const t = setTimeout(() => {
      setState((s) => {
        const w = words[s.wi]
        if (!s.del && s.ci === w.length) return { ...s, del: true, ci: s.ci - 1 }
        if (s.del && s.ci === 0) return { wi: (s.wi + 1) % words.length, ci: 1, del: false }
        return { ...s, ci: s.ci + (s.del ? -1 : 1) }
      })
    }, pause)
    return () => clearTimeout(t)
  }, [state, reduced, words])

  const text = reduced ? words[0] : words[state.wi].slice(0, state.ci)
  return (
    <span className="fx-type">
      Je code <span className="word">{text}</span>
      <span className="caret" />
    </span>
  )
}

const WORDS = ['des effets', 'la nuit', 'en vanilla', 'sans framework', 'pour le fun']

export default function TypoVivante() {
  return (
    <div className="typo-rows">
      <Reveal className="typo-row">
        <span className="tag">shiny</span>
        <span className="fx-shiny">Reflet métallique</span>
      </Reveal>
      <Reveal className="typo-row">
        <span className="tag">gradient flow</span>
        <span className="fx-gradient">Dégradé qui coule</span>
      </Reveal>
      <Reveal className="typo-row">
        <span className="tag">wave</span>
        <WaveText text="Onde de lettres" />
      </Reveal>
      <Reveal className="typo-row">
        <span className="tag">typewriter</span>
        <Typewriter words={WORDS} />
      </Reveal>
      <Reveal className="typo-row">
        <span className="tag">scramble</span>
        <ScrambleText text="SURVOLE-MOI POUR VOIR" trigger="hover" className="fx-scramble" />
      </Reveal>
    </div>
  )
}
