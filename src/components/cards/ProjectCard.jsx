import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Editable from '../ui/Editable'
import Icon from '../ui/Icon'
import ImageFrame from '../ui/ImageFrame'
import PixelAccent from '../ui/PixelAccent'

const MAX_TAGS = 6

function ProjectVisual({ project, tall = false }) {
  const { title, type, image, imageAlt, imageFit, awards = [], icon } = project
  const ratio = tall ? 'aspect-[16/10] lg:aspect-auto lg:h-full' : 'aspect-[16/9]'

  if (image) {
    const isContain = imageFit === 'contain'
    return (
      <div
        className={`relative ${ratio} overflow-hidden ${
          isContain
            ? 'flex items-center justify-center bg-gradient-to-br from-peri-50 via-sky-50/70 to-peri-100/80 p-3'
            : 'bg-peri-50'
        }`}
      >
        <ImageFrame
          src={image}
          alt={imageAlt}
          label={`${title} screenshot`}
          className={`transition duration-500 group-hover:scale-[1.03] ${
            isContain ? '!h-full !w-auto max-w-full rounded-lg !object-contain shadow-soft' : ''
          }`}
        />
        {awards.length > 0 && (
          <span className="absolute left-3 top-3">
            <Badge tone="gold">Award-winning</Badge>
          </span>
        )}
      </div>
    )
  }

  return (
    <div
      className={`relative flex ${ratio} flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-peri-50 via-sky-50/80 to-peri-100/80 p-6 text-center`}
    >
      <PixelAccent className="absolute right-4 top-4 opacity-55" />
      <PixelAccent className="absolute bottom-4 left-4 rotate-180 opacity-45" />
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-surface/90 text-brand shadow-soft ring-1 ring-peri-200/80 transition duration-300 group-hover:scale-105">
        <Icon name={icon ?? 'FolderKanban'} className="h-7 w-7" />
      </span>
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-sky-accent">
        {type}
      </p>
    </div>
  )
}

/** Project card supporting both full-width featured layout and standard grid layout. */
export default function ProjectCard({ project, onOpen, featured = false }) {
  const { title, subtitle, type, categories = [], role, dates, summary, technologies = [], links = {} } = project
  const shownTags = technologies.slice(0, MAX_TAGS)
  const extra = technologies.length - shownTags.length
  const hasRealLinks = Boolean(links.github || links.demo)

  if (featured) {
    return (
      <article className="accent-card group grid overflow-hidden rounded-2xl border border-line/80 bg-surface shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-peri-300 hover:shadow-lift lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProjectVisual project={project} tall />
        </div>

        <div className="flex flex-col gap-3 p-4 sm:gap-4 sm:p-7 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-accent sm:text-xs">
                <Editable value={type} />
              </p>
            </div>
            <h3 className="mt-1 text-xl font-bold leading-snug text-ink sm:text-2xl">
              <Editable value={title} />
            </h3>
            <p className="mt-0.5 text-xs font-medium text-brand sm:text-sm">
              <Editable value={subtitle} />
            </p>
            {categories.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-1.5 sm:mt-2.5" aria-label="Project categories">
                {categories.map((cat) => (
                  <li key={cat}>
                    <Badge tone="sky">{cat}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <p className="text-[13px] leading-relaxed text-body/95 sm:text-sm">
            <Editable value={summary} />
          </p>

          <dl className="grid grid-cols-2 gap-2.5 rounded-xl bg-ice/90 p-2.5 text-xs ring-1 ring-line/70 sm:gap-3 sm:p-3">
            <div className="min-w-0">
              <dt className="font-semibold text-ink">Role</dt>
              <dd className="mt-0.5 text-body">
                <Editable value={role} />
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="font-semibold text-ink">Duration</dt>
              <dd className="mt-0.5 text-body">
                <Editable value={dates} />
              </dd>
            </div>
          </dl>

          {shownTags.length > 0 && (
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
              {shownTags.map((t) => (
                <li key={t}>
                  <Badge>{t}</Badge>
                </li>
              ))}
              {extra > 0 && (
                <li>
                  <Badge tone="white">+{extra} more</Badge>
                </li>
              )}
            </ul>
          )}

          <div className="mt-auto flex flex-wrap gap-2 pt-1.5 sm:pt-2">
            <Button
              variant="primary"
              size="sm"
              full={!hasRealLinks}
              onClick={() => onOpen(project)}
              icon={<Icon name="ArrowUpRight" className="h-4 w-4" />}
              aria-label={`View case study for ${title}`}
            >
              View Case Study
            </Button>
            {links.github && (
              <Button href={links.github} external variant="secondary" size="sm">
                GitHub
              </Button>
            )}
            {links.demo && (
              <Button href={links.demo} external variant="soft" size="sm">
                Live Demo
              </Button>
            )}
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="accent-card group flex h-full flex-col overflow-hidden rounded-2xl border border-line/80 bg-surface shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-peri-300 hover:shadow-lift">
      <ProjectVisual project={project} />

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-accent">
            <Editable value={type} />
          </p>
          <h3 className="mt-0.5 text-lg font-semibold leading-snug text-ink">
            <Editable value={title} />
          </h3>
          <p className="mt-0.5 text-xs font-medium text-body/85 sm:text-sm">
            <Editable value={subtitle} />
          </p>
          {categories.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Project categories">
              {categories.map((cat) => (
                <li key={cat}>
                  <Badge tone="sky">{cat}</Badge>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="text-sm leading-relaxed text-body/95">
          <Editable value={summary} />
        </p>

        {(role || dates) && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-ice/90 px-3 py-2 text-xs ring-1 ring-line/70">
            <span>
              <span className="font-semibold text-ink">Role: </span>
              <Editable value={role} />
            </span>
            {role && dates && <span className="text-line" aria-hidden="true">|</span>}
            <span>
              <span className="font-semibold text-ink">Date: </span>
              <Editable value={dates} />
            </span>
          </div>
        )}

        {shownTags.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
            {shownTags.map((t) => (
              <li key={t}>
                <Badge>{t}</Badge>
              </li>
            ))}
            {extra > 0 && (
              <li>
                <Badge tone="white">+{extra} more</Badge>
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          <Button
            variant="soft"
            size="sm"
            full={!hasRealLinks}
            onClick={() => onOpen(project)}
            icon={<Icon name="ArrowUpRight" className="h-4 w-4" />}
            aria-label={`View case study for ${title}`}
          >
            View Case Study
          </Button>
          {links.github && (
            <Button href={links.github} external variant="secondary" size="sm">
              GitHub
            </Button>
          )}
          {links.demo && (
            <Button href={links.demo} external variant="primary" size="sm">
              Live Demo
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}
