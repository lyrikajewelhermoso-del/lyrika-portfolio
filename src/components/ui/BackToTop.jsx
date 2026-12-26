import { useEffect, useState } from 'react'
import Icon from './Icon'

/**
 * Floating back-to-top button that appears smoothly after scrolling down.
 * Sized for comfortable touch tapping (44x44px) and respects prefers-reduced-motion.
 */
export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frame
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setVisible(window.scrollY > 360)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      style={{ right: 'calc(1rem + var(--scrollbar-comp, 0px))' }}
      className={`btn-press fixed bottom-5 z-40 grid h-11 w-11 place-items-center rounded-2xl border border-peri-200/80 bg-surface/90 text-brand shadow-soft backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-peri-300 hover:bg-peri-50 hover:shadow-lift sm:bottom-6 sm:h-12 sm:w-12 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <Icon name="ArrowUp" className="h-5 w-5" />
    </button>
  )
}
