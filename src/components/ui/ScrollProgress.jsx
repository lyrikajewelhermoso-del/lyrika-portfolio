import { useEffect, useRef } from 'react'

/** Thin periwinkle bar at the very top that fills as you scroll. */
export default function ScrollProgress() {
  const bar = useRef(null)

  useEffect(() => {
    let frame
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const pct = max > 0 ? window.scrollY / max : 0
      if (bar.current) bar.current.style.transform = `scaleX(${pct})`
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-peri-100/40" aria-hidden="true">
      <div
        ref={bar}
        className="h-full origin-left scale-x-0 bg-gradient-to-r from-sky-accent via-accent to-brand transition-transform duration-75 ease-out"
      />
    </div>
  )
}
