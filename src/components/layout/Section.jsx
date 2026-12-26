import Reveal from '../ui/Reveal'
import PixelAccent from '../ui/PixelAccent'

/**
 * Shared wrapper for each page section: small label, bold title, short accent rule.
 */
export default function Section({ id, eyebrow, title, intro, tinted = false, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-[var(--header-h)] ${tinted ? 'bg-ice' : 'bg-surface'}`}
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-8 sm:py-20">
        <Reveal className="mx-auto mb-7 max-w-2xl text-center sm:mb-10">
          {eyebrow && (
            <p className="mb-2.5 inline-flex items-center gap-2 rounded-full bg-peri-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent ring-1 ring-inset ring-peri-200/70">
              <PixelAccent variant="inline" />
              {eyebrow}
            </p>
          )}
          <h2 id={`${id}-title`} className="text-[clamp(1.75rem,4.5vw,2.25rem)] font-bold tracking-tight">
            {title}
          </h2>
          <span
            className="mx-auto mt-3 block h-1 w-14 rounded-full bg-gradient-to-r from-sky-accent via-accent to-brand"
            aria-hidden="true"
          />
          {intro && <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-body/90 sm:text-base">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
