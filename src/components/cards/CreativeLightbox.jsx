import { useEffect, useRef, useState } from 'react'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'
import Badge from '../ui/Badge'
import Editable from '../ui/Editable'
import Icon from '../ui/Icon'

/** Large image viewer built on the native <dialog> (focus trap + Esc included). */
export default function CreativeLightbox({ work, initialIndex = 0, onClose }) {
  const ref = useRef(null)
  const [activeImage, setActiveImage] = useState(initialIndex)
  useBodyScrollLock()

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const { title, category, description, tools, image, images = [], imageAlt } = work
  const slides = images.length ? images : [image]

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="creative-title"
      className="m-auto max-h-[92vh] w-[min(56rem,94vw)] overflow-y-auto overscroll-contain rounded-2xl border border-line/80 bg-surface p-0 text-body shadow-lift backdrop:bg-slate-950/60 backdrop:backdrop-blur-md"
    >
      <div className="relative bg-peri-50">
        <img src={slides[activeImage]} alt={`${imageAlt}, page ${activeImage + 1}`} className="mx-auto max-h-[70vh] w-auto object-contain" />
        {slides.length > 1 && (
          <>
            <button type="button" onClick={() => setActiveImage((current) => (current - 1 + slides.length) % slides.length)} aria-label="Previous brochure page" className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-surface/95 text-ink shadow-soft hover:bg-surface">
              <Icon name="ChevronLeft" />
            </button>
            <button type="button" onClick={() => setActiveImage((current) => (current + 1) % slides.length)} aria-label="Next brochure page" className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-surface/95 text-ink shadow-soft hover:bg-surface">
              <Icon name="ChevronRight" />
            </button>
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-surface/95 px-3 py-1 text-xs font-medium text-ink shadow-soft">
              {activeImage + 1} / {slides.length}
            </span>
          </>
        )}
        <button
          type="button"
          onClick={() => ref.current.close()}
          aria-label="Close image viewer"
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-surface text-ink shadow-soft hover:bg-peri-100"
        >
          <Icon name="X" />
        </button>
      </div>
      <div className="space-y-2 p-5">
        <div className="flex flex-wrap items-center gap-3">
          <h3 id="creative-title" className="text-xl font-semibold">
            <Editable value={title} />
          </h3>
          <Badge>{category}</Badge>
        </div>
        <p className="text-sm leading-relaxed">
          <Editable value={description} />
        </p>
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
