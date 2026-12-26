import { useEffect } from 'react'

/**
 * Locks background page scrolling while a modal/lightbox is mounted,
 * compensating for the scrollbar width to prevent any layout shift.
 */
export default function useBodyScrollLock(enabled = true) {
  useEffect(() => {
    if (!enabled) return
    const html = document.documentElement
    const body = document.body
    const scrollbarWidth = window.innerWidth - html.clientWidth

    const prevHtmlOverflow = html.style.overflow
    const prevBodyOverflow = body.style.overflow
    const prevBodyPaddingRight = body.style.paddingRight

    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'

    if (scrollbarWidth > 0) {
      const currentPadding = parseFloat(window.getComputedStyle(body).paddingRight) || 0
      body.style.paddingRight = `${currentPadding + scrollbarWidth}px`
      html.style.setProperty('--scrollbar-comp', `${scrollbarWidth}px`)
    }

    return () => {
      html.style.overflow = prevHtmlOverflow
      body.style.overflow = prevBodyOverflow
      body.style.paddingRight = prevBodyPaddingRight
      html.style.removeProperty('--scrollbar-comp')
    }
  }, [enabled])
}
