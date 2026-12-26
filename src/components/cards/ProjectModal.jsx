import { useEffect, useRef, useState } from 'react'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Editable from '../ui/Editable'
import ImageFrame from '../ui/ImageFrame'
import Icon from '../ui/Icon'

/**
 * Accessible Project Case Study modal built on the native <dialog> (focus trap + Esc included).
 * Includes a swipeable screenshot gallery with dot indicators and click-to-zoom full preview.
 */
export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null)
  const touchStartX = useRef(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  useBodyScrollLock(true)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const {
    title,
    subtitle,
    type,
    categories = [],
    role,
    dates,
    description = [],
    contributions = [],
    challenges = [],
    technologies = [],
    technologyDetails,
    awards = [],
    image,
    images = [],
    imageAlt,
    imageFit,
    icon,
    links = {},
  } = project

  const gallery =
    images.length > 0
      ? images.map((item, idx) =>
          typeof item === 'string'
            ? { src: item, alt: `${imageAlt || title} — Screenshot ${idx + 1}` }
            : item,
        )
      : image
        ? [{ src: image, alt: imageAlt || `${title} screenshot` }]
        : []

  const hasMultiple = gallery.length > 1
  const currentSlide = gallery[activeSlide] ?? gallery[0]
  const hasAnyLink = Boolean(links.github || links.demo || links.docs)

  const goPrev = () => setActiveSlide((i) => (i - 1 + gallery.length) % gallery.length)
  const goNext = () => setActiveSlide((i) => (i + 1) % gallery.length)

  const onTouchStart = (e) => {
    if (!hasMultiple) return
    touchStartX.current = e.touches[0].clientX
  }

  const onTouchEnd = (e) => {
    if (!hasMultiple || touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 40) return
    if (delta < 0) goNext()
    else goPrev()
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) {
          if (zoomed) setZoomed(false)
          else ref.current.close()
        }
      }}
      aria-labelledby="project-modal-title"
      className="m-auto max-h-[92vh] w-[min(46rem,94vw)] overflow-y-auto overscroll-contain rounded-2xl border border-line/80 bg-surface p-0 text-body shadow-lift backdrop:bg-slate-950/55 backdrop:backdrop-blur-md"
    >
      {/* Swipeable Screenshot Gallery Header */}
      {gallery.length > 0 ? (
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className={`group/gallery relative overflow-hidden ${
            imageFit === 'contain'
              ? 'flex max-h-[54vh] items-center justify-center bg-gradient-to-br from-peri-50 via-sky-50/70 to-peri-100/80 p-4 sm:p-5'
              : 'aspect-[16/9] bg-peri-50'
          }`}
        >
          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label={`Enlarge ${currentSlide.alt}`}
            className={`relative block cursor-zoom-in focus:outline-none ${
              imageFit === 'contain' ? 'max-h-[48vh]' : 'h-full w-full'
            }`}
          >
            <ImageFrame
              key={currentSlide.src}
              src={currentSlide.src}
              alt={currentSlide.alt}
              label={`${title} screenshot`}
              className={`transition duration-300 ${
                imageFit === 'contain'
                  ? '!h-auto max-h-[48vh] !w-auto max-w-full rounded-xl !object-contain shadow-soft'
                  : ''
              }`}
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold text-ink shadow-soft backdrop-blur-md transition group-hover/gallery:bg-surface">
              <Icon name="ZoomIn" className="h-3.5 w-3.5 text-brand" />
              <span>Enlarge</span>
            </span>
          </button>

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous screenshot"
                className="btn-press absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-surface/90 text-ink shadow-soft backdrop-blur-md hover:bg-surface"
              >
                <Icon name="ChevronLeft" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next screenshot"
                className="btn-press absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-surface/90 text-ink shadow-soft backdrop-blur-md hover:bg-surface"
              >
                <Icon name="ChevronRight" className="h-5 w-5" />
              </button>
            </>
          )}

          {/* Slide indicator */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-surface/90 px-2.5 py-1.5 text-[11px] font-semibold text-ink shadow-xs backdrop-blur-md">
            {gallery.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`View screenshot ${idx + 1} of ${gallery.length}`}
                aria-current={idx === activeSlide ? 'true' : undefined}
                className={`h-2 rounded-full transition-all ${
                  idx === activeSlide ? 'w-5 bg-brand' : 'w-2 bg-peri-300'
                }`}
              />
            ))}
            <span className="ml-1 text-[10px] text-body">
              {activeSlide + 1}/{gallery.length}
            </span>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-4 bg-gradient-to-r from-peri-50 via-sky-50/80 to-peri-100/70 px-5 py-5 sm:px-8 sm:py-6">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-surface text-brand shadow-soft ring-1 ring-peri-200/80">
            <Icon name={icon ?? 'FolderKanban'} className="h-6 w-6" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-accent">
              <Editable value={type} />
            </p>
            <p className="text-sm font-medium text-ink">{subtitle}</p>
          </div>
        </div>
      )}

      {/* Case Study Content */}
      <div className="space-y-5 p-5 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {gallery.length > 0 && (
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-accent">
                <Editable value={type} />
              </p>
            )}
            <h3 id="project-modal-title" className="mt-0.5 text-xl font-bold text-ink sm:text-2xl">
              <Editable value={title} />
            </h3>
            <p className="mt-0.5 text-sm font-medium text-brand">
              <Editable value={subtitle} />
            </p>
            {categories.length > 0 && (
              <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Categories">
                {categories.map((cat) => (
                  <li key={cat}>
                    <Badge tone="sky">{cat}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button
            type="button"
            onClick={() => ref.current.close()}
            aria-label="Close project case study"
            className="btn-press grid h-10 w-10 shrink-0 place-items-center rounded-xl text-ink ring-1 ring-line hover:bg-peri-50"
          >
            <Icon name="X" className="h-5 w-5" />
          </button>
        </div>

        {(role || dates) && (
          <dl className="grid gap-3 rounded-xl bg-ice p-4 text-sm ring-1 ring-line/70 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-body/80">My Role</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                <Editable value={role} />
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-body/80">Timeline</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                <Editable value={dates} />
              </dd>
            </div>
          </dl>
        )}

        {/* Project Overview */}
        {description.length > 0 && (
          <section>
            <h4 className="mb-2 text-sm font-semibold text-ink">Project Overview</h4>
            <div className="space-y-2.5 text-sm leading-relaxed text-body/95">
              {description.map((p, i) => (
                <p key={i}>
                  <Editable value={p} />
                </p>
              ))}
            </div>
          </section>
        )}

        {/* Challenges (shown only when documented) */}
        {challenges.length > 0 && (
          <section>
            <h4 className="mb-2.5 text-sm font-semibold text-ink">Challenges Addressed</h4>
            <ul className="space-y-2 text-sm">
              {challenges.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-accent" aria-hidden="true" />
                  <span className="leading-relaxed text-body/95">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Contributions & Responsibilities */}
        {contributions.length > 0 && (
          <section>
            <h4 className="mb-2.5 text-sm font-semibold text-ink">
              Key Contributions &amp; Responsibilities
            </h4>
            <ul className="space-y-2 text-sm">
              {contributions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Icon name="CheckCircle2" className="mt-0.5 h-4 w-4 shrink-0 text-sky-accent" />
                  <span className="leading-relaxed text-body/95">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Technologies */}
        {technologyDetails ? (
          <section>
            <h4 className="mb-3 text-sm font-semibold text-ink">Technologies Used</h4>
            <dl className="divide-y divide-line text-sm">
              {technologyDetails.map(([area, tools, usage]) => (
                <div key={area} className="py-3.5">
                  <dt className="font-semibold text-ink">{area}</dt>
                  <dd className="mt-2">
                    <ul className="flex flex-wrap gap-1.5" aria-label={`${area} technologies`}>
                      {tools
                        .split(',')
                        .map((tool) => tool.trim())
                        .filter(Boolean)
                        .map((tool) => (
                          <li key={tool}>
                            <Badge>{tool}</Badge>
                          </li>
                        ))}
                    </ul>
                  </dd>
                  <dd className="mt-2 leading-relaxed text-body/90">{usage}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : (
          technologies.length > 0 && (
            <section>
              <h4 className="mb-2.5 text-sm font-semibold text-ink">Technologies Used</h4>
              <ul className="flex flex-wrap gap-1.5">
                {technologies.map((t) => (
                  <li key={t}>
                    <Badge>{t}</Badge>
                  </li>
                ))}
              </ul>
            </section>
          )
        )}

        {/* Recognition */}
        {awards.length > 0 && (
          <section>
            <h4 className="mb-2.5 text-sm font-semibold text-ink">Recognition</h4>
            <ul className="flex flex-wrap gap-2">
              {awards.map((a) => (
                <li key={a}>
                  <Badge tone="gold">{a}</Badge>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Actual Links Only */}
        {hasAnyLink && (
          <div className="flex flex-wrap gap-3 border-t border-line/80 pt-4">
            {links.github && (
              <Button href={links.github} external variant="soft" size="sm">
                Source Code
              </Button>
            )}
            {links.demo && (
              <Button href={links.demo} external variant="primary" size="sm">
                Live Demo
              </Button>
            )}
            {links.docs && (
              <Button href={links.docs} external variant="secondary" size="sm">
                Documentation
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Fullscreen Screenshot Lightbox Preview */}
      {zoomed && currentSlide && (
        <div
          role="dialog"
          aria-label={`Full size preview: ${currentSlide.alt}`}
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label="Close enlarged screenshot"
            className="btn-press absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-surface text-ink shadow-lift hover:bg-peri-50"
          >
            <Icon name="X" className="h-5 w-5" />
          </button>
          <img
            src={currentSlide.src}
            alt={currentSlide.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[94vw] rounded-xl object-contain shadow-lift"
          />
        </div>
      )}
    </dialog>
  )
}
