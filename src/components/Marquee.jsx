import Reveal from './Reveal.jsx'
import './Marquee.css'

const ROW_1 = ['aurora', 'spotlight', 'tilt 3D', 'scramble', 'shimmer', 'météores', 'orbites', 'dock', 'magnet lines', 'dot field']
const ROW_2 = ['vanilla JS', 'zéro dépendance', '60 fps', 'CSS only', 'canvas', 'requestAnimationFrame', 'mask-image', 'translateZ', 'conic-gradient', 'IntersectionObserver']

function Row({ words, reverse }) {
  const twice = [...words, ...words]
  return (
    <div className={`marquee ${reverse ? 'rev' : ''}`.trim()}>
      {twice.map((w, i) => (
        <span key={i} className="m-item">
          {w}
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <Reveal className="marquee-wrap">
      <Row words={ROW_1} />
      <Row words={ROW_2} reverse />
    </Reveal>
  )
}
