import { useEffect, useRef, useState } from 'react'

/**
 * Subtle desktop-only custom cursor accent (pixel-inspired soft ring + dot).
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const ringRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const check = () => setEnabled(finePointer.matches && !reduceMotion.matches)
    check()

    finePointer.addEventListener('change', check)
    reduceMotion.addEventListener('change', check)
    return () => {
      finePointer.removeEventListener('change', check)
      reduceMotion.removeEventListener('change', check)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let visible = false
    let hovering = false
    let pressing = false
    let frame

    const interactiveSelector = 'a, button, [role="button"], [role="tab"], input, textarea, select, summary'

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (!visible) {
        ringX = mouseX
        ringY = mouseY
        visible = true
      }
      hovering = Boolean(e.target?.closest?.(interactiveSelector))
    }

    const onDown = () => {
      pressing = true
    }
    const onUp = () => {
      pressing = false
    }
    const onLeave = () => {
      visible = false
    }

    const tick = () => {
      ringX += (mouseX - ringX) * 0.22
      ringY += (mouseY - ringY) * 0.22

      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? '1' : '0'
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${pressing ? 0.75 : 1})`
      }
      if (ringRef.current) {
        const scale = pressing ? 0.85 : hovering ? 1.45 : 1
        ringRef.current.style.opacity = visible ? (hovering ? '0.85' : '0.45') : '0'
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`
      }
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown, { passive: true })
    window.addEventListener('mouseup', onUp, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] hidden md:block" aria-hidden="true">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-7 w-7 rounded-lg border border-sky-accent/80 bg-peri-200/15 opacity-0 transition-[opacity,border-color,background-color] duration-200 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-[2px] bg-brand opacity-0 transition-opacity duration-150 will-change-transform"
      />
    </div>
  )
}
