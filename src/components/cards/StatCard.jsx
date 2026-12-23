import { useEffect, useRef, useState } from 'react'
import Icon from '../ui/Icon'

/** Number that counts up from 0 the first time it scrolls into view. */
function CountUp({ value }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || value === 0) {
      setShown(value)
      return
    }
    const el = ref.current
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min((now - start) / 900, 1)
        setShown(Math.round(value * (1 - Math.pow(1 - t, 3))))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return <span ref={ref}>{shown}</span>
}

/** Colored statistic card (icon, big number, label). */
export default function StatCard({ icon, value, label, note, color }) {
  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl p-6 text-white shadow-soft ring-1 ring-inset ring-white/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${color}`}
    >
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 ring-1 ring-inset ring-white/20 backdrop-blur-sm">
          <Icon name={icon} />
        </span>
        <span className="text-5xl font-bold leading-none tracking-tight tabular-nums" aria-label={`${value} ${label}`}>
          <CountUp value={value} />
        </span>
      </div>
      <p className="relative mt-6 text-lg font-semibold tracking-tight">{label}</p>
      <p className="relative mt-0.5 text-sm text-white/80">{note}</p>
    </div>
  )
}
