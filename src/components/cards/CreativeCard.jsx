import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Editable from '../ui/Editable'
import Icon from '../ui/Icon'

/**
 * Gallery card for creative works.
 * Preserves original artwork proportions via `object-contain` inside a tinted gallery mat.
 * Supports a full-width `featured` spread when showcasing a single work (e.g. a 2-sided brochure).
 */
export default function CreativeCard({ work, onOpen, featured = false }) {
  const { title, category, description, tools = [], image, images = [], imageAlt } = work
  const slides = images.length ? images : image ? [image] : []

  if (featured) {
    return (
      <article className="accent-card group grid overflow-hidden rounded-3xl border border-line/80 bg-surface shadow-soft transition-all duration-300 hover:border-peri-300 hover:shadow-lift lg:grid-cols-12">
        <div className="relative bg-gradient-to-br from-peri-50 via-sky-50/70 to-peri-100/70 p-5 sm:p-7 lg:col-span-7">
          {slides.length > 1 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {slides.slice(0, 2).map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onOpen(work, idx)}
                  aria-label={`Inspect ${title} — Page ${idx + 1}`}
                  className="group/page relative flex aspect-[4/3] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-2xl bg-surface/85 p-3 shadow-xs ring-1 ring-line/80 transition duration-300 hover:-translate-y-0.5 hover:shadow-soft hover:ring-peri-300"
                >
                  <img
                    src={src}
                    alt={`${imageAlt} — Page ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full rounded-lg object-contain transition duration-500 group-hover/page:scale-[1.03]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-surface/95 px-2.5 py-1 text-[11px] font-semibold text-ink shadow-xs backdrop-blur-sm">
                    <Icon name="ZoomIn" className="h-3 w-3 text-brand" />
                    Page {idx + 1}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onOpen(work, 0)}
              aria-label={`View larger: ${title}`}
              className="relative flex aspect-[16/10] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-2xl bg-surface/85 p-4 shadow-xs ring-1 ring-line/80"
            >
              <img
                src={slides[0]}
                alt={imageAlt}
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-full rounded-lg object-contain transition duration-500 group-hover:scale-[1.03]"
              />
            </button>
          )}
        </div>

        <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{category}</Badge>
            {slides.length > 1 && <Badge tone="white">{slides.length} pages</Badge>}
          </div>

          <h3 className="text-2xl font-bold leading-snug text-ink">
            <Editable value={title} />
          </h3>

          {description && (
            <p className="text-sm leading-relaxed text-body/95">
              <Editable value={description} />
            </p>
          )}

          {tools.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-body/80">Tools Used</p>
              <ul className="flex flex-wrap gap-1.5" aria-label="Tools used">
                {tools.map((t) => (
                  <li key={t}>
                    <Badge tone="white">{t}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => onOpen(work, 0)}
              icon={<Icon name="ZoomIn" className="h-4 w-4" />}
            >
              Inspect Full Artwork
            </Button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="accent-card group flex h-full flex-col overflow-hidden rounded-2xl border border-line/80 bg-surface shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-peri-300 hover:shadow-lift">
      {slides.length > 0 && (
        <button
          type="button"
          onClick={() => onOpen(work, 0)}
          aria-label={`View larger: ${title}`}
          className="relative flex aspect-[4/3] w-full cursor-zoom-in items-center justify-center overflow-hidden bg-gradient-to-br from-peri-50 via-sky-50/70 to-peri-100/60 p-4 text-left"
        >
          <img
            src={slides[0]}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            className="max-h-full max-w-full rounded-lg object-contain shadow-xs transition duration-500 group-hover:scale-[1.04]"
          />
          {slides.length > 1 && (
            <span className="absolute bottom-3 right-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold text-ink shadow-soft backdrop-blur-md">
              {slides.length} pages
            </span>
          )}
        </button>
      )}
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold leading-snug text-ink">
            <Editable value={title} />
          </h3>
          <Badge>{category}</Badge>
        </div>
        {description && (
          <p className="text-sm leading-relaxed text-body/90">
            <Editable value={description} />
          </p>
        )}
        {tools.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Tools used">
            {tools.map((t) => (
              <li key={t}>
                <Badge tone="white">{t}</Badge>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
