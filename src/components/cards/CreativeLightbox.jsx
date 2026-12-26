import { useEffect, useMemo, useRef, useState } from 'react'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'
import Badge from '../ui/Badge'
import Editable from '../ui/Editable'
import Icon from '../ui/Icon'

/**
 * Large image gallery lightbox built on the native <dialog> (focus trap + Esc included).
 * Supports navigating across all creative works (and multi-page artworks) with
 * Next/Previous buttons, keyboard arrows, and mobile touch swipe while locking body scroll.
 */
export default function CreativeLightbox({
  works = [],
  work,
  initialWorkIndex = 0,
  initialPageIndex = 0,
  initialIndex = 0,
  onClose,
}) {
  const ref = useRef(null)
  const touchStartX = useRef(null)
  useBodyScrollLock(true)

  // Flatten all works + their pages into a single gallery sequence.
  const slides = useMemo(() => {
    const list = works.length ? works : work ? [work] : []
    const items = []
    list.forEach((w, wIdx) => {
      const imgs = w.images?.length ? w.images : w.image ? [w.image] : []
      imgs.forEach((src, pIdx) => {
        items.push({
          work: w,
          src,
          workIndex: wIdx,
          pageIndex: pIdx,
          totalPages: imgs.length,
        })
      })
    })
    return items
  }, [works, work])

  const startSlide = useMemo(() => {
    const targetPage = works.length ? initialPageIndex : initialIndex
    const idx = slides.findIndex(
      (s) => s.workIndex === initialWorkIndex && s.pageIndex === targetPage,
    )
    return idx >= 0 ? idx : 0
  }, [slides, works.length, initialWorkIndex, initialPageIndex, initialIndex])

  const [activeSlide, setActiveSlide] = useState(startSlide)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const showPrev = () => setActiveSlide((i) => (i - 1 + slides.length) % slides.length)
  const showNext = () => setActiveSlide((i) => (i + 1) % slides.length)

  // Keyboard arrow navigation inside the lightbox.
  useEffect(() => {
    if (slides.length <= 1) return
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setActiveSlide((i) => (i - 1 + slides.length) % slides.length)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        setActiveSlide((i) => (i + 1) % slides.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [slides.length])

  const onTouchStart = (e) => {
    if (slides.length <= 1) return
    touchStartX.current = e.touches[0].clientX
  }

  const onTouchEnd = (e) => {
    if (slides.length <= 1 || touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 40) return
    if (delta < 0) showNext()
    else showPrev()
  }

  const current = slides[activeSlide]
  if (!current) return null

  const { title, category, description, tools = [], imageAlt } = current.work
  const pageLabel =
    current.totalPages > 1 ? ` — Page ${current.pageIndex + 1} of ${current.totalPages}` : ''

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="creative-title"
      className="m-auto max-h-[92vh] w-[min(56rem,94vw)] overflow-y-auto overscroll-contain rounded-2xl border border-line/80 bg-surface p-0 text-body shadow-lift backdrop:bg-slate-950/65 backdrop:backdrop-blur-md"
    >
      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="relative flex min-h-[16rem] items-center justify-center bg-gradient-to-br from-peri-50 via-sky-50/70 to-peri-100/70 p-3 sm:p-5"
      >
        <img
          key={current.src}
          src={current.src}
          alt={`${imageAlt || title}${pageLabel}`}
          className="animate-fade mx-auto max-h-[66vh] w-auto max-w-full rounded-lg object-contain shadow-soft"
        />

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous artwork"
              className="btn-press absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-surface/95 text-ink shadow-soft hover:bg-surface sm:h-11 sm:w-11"
            >
              <Icon name="ChevronLeft" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next artwork"
              className="btn-press absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-surface/95 text-ink shadow-soft hover:bg-surface sm:h-11 sm:w-11"
            >
              <Icon name="ChevronRight" className="h-5 w-5" />
            </button>
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-surface/95 px-3 py-1 text-xs font-semibold text-ink shadow-soft backdrop-blur-sm">
              {activeSlide + 1} / {slides.length}
            </span>
          </>
        )}

        <button
          type="button"
          onClick={() => ref.current.close()}
          aria-label="Close image viewer"
          className="btn-press absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-surface/95 text-ink shadow-soft hover:bg-peri-100"
        >
          <Icon name="X" className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-2.5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 id="creative-title" className="text-lg font-semibold text-ink sm:text-xl">
            <Editable value={title} />
          </h3>
          <Badge tone="sky">{category}</Badge>
          {current.totalPages > 1 && (
            <Badge tone="white">
              Page {current.pageIndex + 1} of {current.totalPages}
            </Badge>
          )}
        </div>
        {description && (
          <p className="text-sm leading-relaxed text-body/95">
            <Editable value={description} />
          </p>
        )}
        {tools.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Tools used">
            {tools.map((t) => (
              <li key={t}>
                <Badge tone="white">{t}</Badge>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  )
}
