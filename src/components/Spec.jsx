import Reveal from './Reveal.jsx'

/** Section « paillasse » : étiquette mono, titre, note, puis la démo. */
export default function Spec({ idx, label, title, note, children }) {
  return (
    <section className="spec">
      <Reveal>
        <p className="spec-label">
          <span className="idx">{idx}</span> {label}
        </p>
        <h2>{title}</h2>
        <p className="note">{note}</p>
      </Reveal>
      {children}
    </section>
  )
}
