import { profile } from '../data/profile'
import { links } from '../data/links'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import PixelAccent from '../components/ui/PixelAccent'
import SocialLinks from '../components/SocialLinks'
import TypedRoles from '../components/TypedRoles'

export default function Hero() {
  const words = profile.name.split(' ')
  const first = words.slice(0, -1).join(' ')
  const last = words[words.length - 1]

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative flex min-h-screen min-h-[100svh] flex-col justify-center overflow-hidden bg-surface pt-24 pb-12"
    >
      {/* Soft lavender & pastel blue ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(62% 52% at 48% 0%, var(--color-peri-100), transparent 72%), radial-gradient(48% 45% at 88% 22%, var(--color-sky-100), transparent 68%), radial-gradient(42% 40% at 12% 85%, var(--color-peri-50), transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(var(--color-peri-200) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* Subtle floating pixel-inspired corner accents */}
      <PixelAccent className="animate-float absolute left-6 top-28 hidden opacity-70 sm:grid lg:left-16" />
      <PixelAccent className="animate-float-slow absolute bottom-12 right-6 hidden rotate-180 opacity-70 sm:grid lg:right-16" />

      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-5 py-6 text-center sm:px-8 sm:py-8">
        <p className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-peri-200/80 bg-surface/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand shadow-xs backdrop-blur-sm">
          <PixelAccent variant="inline" />
          Hello, I'm
        </p>

        <h1
          id="home-title"
          className="mt-6 animate-rise text-5xl font-bold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl"
          style={{ animationDelay: '100ms' }}
        >
          {first}{' '}
          <span className="bg-gradient-to-r from-brand via-accent to-sky-accent bg-clip-text text-transparent">
            {last}
          </span>
        </h1>

        <div className="mt-5 animate-rise" style={{ animationDelay: '200ms' }}>
          <TypedRoles roles={profile.roles} />
        </div>

        <p
          className="mt-5 max-w-2xl animate-rise text-base leading-relaxed text-body/95 sm:text-lg"
          style={{ animationDelay: '300ms' }}
        >
          {profile.tagline}
        </p>

        <div
          className="mt-8 flex animate-rise flex-wrap items-center justify-center gap-3.5"
          style={{ animationDelay: '400ms' }}
        >
          <Button href="#portfolio" icon={<Icon name="ArrowDown" className="h-4 w-4" />}>
            View Portfolio
          </Button>
          <Button
            href={links.resume}
            variant="soft"
            download
            icon={<Icon name="FileDown" className="h-4 w-4" />}
            disabledLabel="Resume coming soon"
          >
            Download Resume
          </Button>
        </div>

        <div className="mt-7 animate-rise" style={{ animationDelay: '500ms' }}>
          <SocialLinks />
        </div>
      </div>
    </section>
  )
}
