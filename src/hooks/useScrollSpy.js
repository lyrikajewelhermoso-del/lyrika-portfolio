import { useEffect, useState } from 'react'

/** Returns the id of the section currently in view (for highlighting the nav). */
export default function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (elements.length === 0) return

    let frame
    const update = () => {
      const scrollBottom = window.scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      // If scrolled near the very bottom, highlight the last section (Contact).
      if (docHeight - scrollBottom < 36) {
        setActive(elements[elements.length - 1].id)
        return
      }

      // Otherwise pick the last section whose top has passed the upper viewport threshold.
      const offset = 150
      let current = elements[0].id
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= offset) {
          current = el.id
        }
      }
      setActive(current)
    }

    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    update()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  return active
}
