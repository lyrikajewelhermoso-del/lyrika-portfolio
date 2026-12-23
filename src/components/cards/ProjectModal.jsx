import { useEffect, useRef } from 'react'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Editable from '../ui/Editable'
import ImageFrame from '../ui/ImageFrame'
import Icon from '../ui/Icon'

/** Accessible modal built on the native <dialog> (focus trap + Esc included). */
export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null)
  useBodyScrollLock()

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const {
    title,
    subtitle,
    type,
    role,
    dates,
    description,
    contributions = [],
    technologies = [],
    technologyDetails,
    awards = [],
    image,
    imageAlt,
    imageFit,
    icon,
    links = {},
  } = project

  const hasAnyLink = Boolean(links.github || links.demo || links.docs)

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="project-modal-title"
      className="m-auto max-h-[90vh] w-[min(44rem,92vw)] overflow-y-auto overscroll-contain rounded-2xl border border-line/80 bg-surface p-0 text-body shadow-lift backdrop:bg-slate-950/50 backdrop:backdrop-blur-md"
    >
      {image ? (
        <div
          className={`overflow-hidden ${
            imageFit === 'contain'
              ? 'flex max-h-[60vh] items-center justify-center bg-gradient-to-br from-peri-50 via-sky-50/70 to-peri-100/80 p-5'
              : 'aspect-[16/9] bg-peri-50'
          }`}
        >
          <ImageFrame
            src={image}
            alt={imageAlt}
            label={`${title} screenshot`}
            className={imageFit === 'contain' ? '!h-auto max-h-[54vh] !w-auto max-w-full rounded-xl !object-contain shadow-soft' : ''}
          />
        </div>
      ) : (
        <div className="flex items-center gap-4 bg-gradient-to-r from-peri-50 via-sky-50/80 to-peri-100/70 px-6 py-6 sm:px-8">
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

      <div className="space-y-5 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            {image && (
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-accent">
                <Editable value={type} />
              </p>
            )}
            <h3 id="project-modal-title" className="text-2xl font-bold text-ink">
              <Editable value={title} />
            </h3>
            <p className="mt-0.5 text-sm font-medium text-brand">
              <Editable value={subtitle} />
            </p>
          </div>
          <button
            type="button"
            onClick={() => ref.current.close()}
            aria-label="Close project details"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-ink ring-1 ring-line transition hover:bg-peri-50"
          >
            <Icon name="X" />
          </button>
        </div>

        {(role || dates) && <dl className="grid gap-3 rounded-xl bg-ice p-4 text-sm ring-1 ring-line/70 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-body/80">My Role</dt>
            <dd className="mt-0.5 font-semibold text-ink"><Editable value={role} /></dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-body/80">Duration</dt>
            <dd className="mt-0.5 font-semibold text-ink"><Editable value={dates} /></dd>
          </div>
        </dl>}

        <div className="space-y-3 text-sm leading-relaxed text-body/95">
          {description.map((p, i) => (
            <p key={i}>
              <Editable value={p} />
            </p>
          ))}
        </div>

        {contributions.length > 0 && (
          <div>
            <h4 className="mb-2.5 text-sm font-semibold text-ink">Key Contributions &amp; Responsibilities</h4>
            <ul className="space-y-2 text-sm">
              {contributions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Icon name="CheckCircle2" className="mt-0.5 h-4 w-4 shrink-0 text-sky-accent" />
                  <span className="leading-relaxed text-body/95">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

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
        ) : technologies.length > 0 && (
          <div>
            <h4 className="mb-2.5 text-sm font-semibold text-ink">Technologies Used</h4>
            <ul className="flex flex-wrap gap-1.5">
              {technologies.map((t) => (
                <li key={t}><Badge>{t}</Badge></li>
              ))}
            </ul>
          </div>
        )}

        {awards.length > 0 && (
          <div>
            <h4 className="mb-2.5 text-sm font-semibold text-ink">Recognition</h4>
            <ul className="flex flex-wrap gap-2">
              {awards.map((a) => (
                <li key={a}><Badge tone="gold">{a}</Badge></li>
              ))}
            </ul>
          </div>
        )}

        {hasAnyLink && (
          <div className="flex flex-wrap gap-3 pt-2">
            {links.github && (
              <Button href={links.github} external variant="soft" size="sm">
                Source code
              </Button>
            )}
            {links.demo && (
              <Button href={links.demo} external variant="primary" size="sm">
                Live demo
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
    </dialog>
  )
}
