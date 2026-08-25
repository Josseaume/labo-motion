import useReveal from '../hooks/useReveal.js'

export default function Reveal({ className = '', children }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal ${className}`.trim()}>
      {children}
    </div>
  )
}
