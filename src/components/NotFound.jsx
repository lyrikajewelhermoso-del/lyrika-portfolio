import Button from './ui/Button'
import Icon from './ui/Icon'
import PixelAccent from './ui/PixelAccent'

/**
 * Custom 404 page matching the portfolio's pastel blue & lavender pixel aesthetic.
 */
export default function NotFound({ onGoHome }) {
  return (
    <main
      id="main"
      className="relative flex min-h-screen min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-surface px-5 py-20 text-center"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(60% 50% at 50% 0%, var(--color-peri-100), transparent 72%), radial-gradient(45% 42% at 85% 30%, var(--color-sky-100), transparent 68%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(var(--color-peri-200) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      <PixelAccent className="animate-float absolute left-6 top-20 opacity-60 sm:left-16" />
      <PixelAccent className="animate-float-slow absolute bottom-16 right-6 rotate-180 opacity-60 sm:right-16" />

      <div className="relative mx-auto max-w-lg rounded-3xl border border-line/80 bg-surface/90 p-7 shadow-soft backdrop-blur-md sm:p-10">
        <p className="inline-flex items-center gap-2 rounded-full bg-peri-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent ring-1 ring-inset ring-peri-200/70">
          <PixelAccent variant="inline" />
          Error 404
        </p>

        <h1 className="mt-4 bg-gradient-to-r from-brand via-accent to-sky-accent bg-clip-text text-[clamp(3.5rem,14vw,6rem)] font-bold leading-none text-transparent">
          404
        </h1>

        <h2 className="mt-3 text-xl font-bold text-ink sm:text-2xl">
          Page not found
        </h2>

        <p className="mt-2.5 text-sm leading-relaxed text-body/90 sm:text-base">
          The page you are looking for doesn&apos;t exist or may have been moved. Let&apos;s get you back to the portfolio.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            onClick={onGoHome}
            icon={<Icon name="Home" className="h-4 w-4" />}
          >
            Back to Portfolio
          </Button>
        </div>
      </div>
    </main>
  )
}
