import { useRef, useState } from 'react'
import Editable from '../ui/Editable'
import ImageFrame from '../ui/ImageFrame'
import Button from '../ui/Button'

export default function CertificateCard({ certificate }) {
  const { title, issuer, date, image, images = [], link } = certificate
  const slides = images.length ? images : image ? [image] : [null]
  const [activeSlide, setActiveSlide] = useState(0)
  const touchStartX = useRef(null)

  const showPrevious = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length)
  }

  const showNext = () => {
    setActiveSlide((current) => (current + 1) % slides.length)
  }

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
    else showPrevious()
  }

  return (
    <article className="accent-card group flex h-full flex-col overflow-hidden rounded-2xl border border-line/80 bg-surface shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-peri-300 hover:shadow-lift">
      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="relative aspect-[4/3] overflow-hidden bg-peri-50"
      >
        <ImageFrame
          src={slides[activeSlide]}
          alt={`${title} — Session ${activeSlide + 1}`}
          label={`Session ${activeSlide + 1} certificate`}
          className="transition duration-500 group-hover:scale-[1.04]"
        />

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              className="absolute left-2.5 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-surface/85 text-xl font-semibold text-ink shadow-soft backdrop-blur-md transition hover:scale-105 hover:bg-surface"
              aria-label="Previous certificate"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={showNext}
              className="absolute right-2.5 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-surface/85 text-xl font-semibold text-ink shadow-soft backdrop-blur-md transition hover:scale-105 hover:bg-surface"
              aria-label="Next certificate"
            >
              ›
            </button>

            <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-surface/85 px-2.5 py-1.5 shadow-xs backdrop-blur-md">
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`h-2 rounded-full transition-all ${index === activeSlide ? 'w-5 bg-brand' : 'w-2 bg-peri-300'}`}
                  aria-label={`Show session ${index + 1}`}
                  aria-current={index === activeSlide ? 'true' : undefined}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <h3 className="text-base font-semibold">
          <Editable value={title} />
        </h3>
        <p className="text-sm">
          <Editable value={issuer} />
        </p>
        <p className="text-xs">
          <Editable value={date} />
        </p>
        {link && (
          <div className="mt-3">
            <Button href={link} external variant="soft">
              View certificate
            </Button>
          </div>
        )}
      </div>
    </article>
  )
}
