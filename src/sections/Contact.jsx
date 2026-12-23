import { links } from '../data/links'
import Section from '../components/layout/Section'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Icon, { GitHubIcon, LinkedInIcon } from '../components/ui/Icon'
import PixelAccent from '../components/ui/PixelAccent'

function formatDisplayUrl(url) {
  if (!url) return ''
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}

export default function Contact() {
  const rows = [
    {
      label: 'Email',
      display: links.email,
      href: links.email && `mailto:${links.email}`,
      icon: <Icon name="Mail" />,
      tone: 'purple',
    },
    {
      label: 'LinkedIn',
      display: formatDisplayUrl(links.linkedin),
      href: links.linkedin,
      icon: <LinkedInIcon />,
      tone: 'blue',
    },
    {
      label: 'GitHub',
      display: formatDisplayUrl(links.github),
      href: links.github,
      icon: <GitHubIcon />,
      tone: 'purple',
    },
  ]

  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title="Let's Connect"
    >
      <Reveal className="relative overflow-hidden rounded-3xl border border-line/80 bg-gradient-to-br from-ice via-surface to-sky-50/70 p-6 shadow-soft sm:p-8">
        <PixelAccent className="animate-float absolute right-6 top-6 hidden opacity-60 sm:grid" />

        <ul className="grid gap-4 lg:grid-cols-3">
          {rows.map((r, i) => {
            const isBlue = r.tone === 'blue'
            return (
              <Reveal as="li" key={r.label} delay={i * 80} className="h-full">
                {r.href ? (
                  <a
                    href={r.href}
                    {...(r.label !== 'Email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex h-full items-center gap-3.5 rounded-2xl border border-line/80 bg-surface/95 p-4 shadow-xs backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-peri-300 hover:shadow-soft"
                  >
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ring-1 ring-inset transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3 ${
                        isBlue
                          ? 'bg-sky-50 text-sky-accent ring-sky-200/80'
                          : 'bg-peri-100/90 text-brand ring-peri-200/70'
                      }`}
                    >
                      {r.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-body/80">{r.label}</p>
                      <p className="mt-0.5 break-all text-sm font-medium text-ink transition group-hover:text-brand">
                        {r.display}
                      </p>
                    </div>
                    <Icon
                      name="ArrowUpRight"
                      className="h-4 w-4 shrink-0 text-body/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                    />
                  </a>
                ) : (
                  <div className="flex items-center gap-3.5 rounded-2xl border border-line/80 bg-surface/90 p-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-peri-50 text-body/50">
                      {r.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">{r.label}</p>
                      <p className="text-sm italic text-body/70">Coming soon</p>
                    </div>
                  </div>
                )}
              </Reveal>
            )
          })}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button
            href={links.email ? `mailto:${links.email}` : ''}
            icon={<Icon name="Mail" className="h-4 w-4" />}
            disabledLabel="Email coming soon"
          >
            Email Me
          </Button>
          <Button
            href={links.resume}
            variant="secondary"
            download
            icon={<Icon name="FileDown" className="h-4 w-4" />}
            disabledLabel="Resume coming soon"
          >
            Download Resume
          </Button>
        </div>
      </Reveal>
    </Section>
  )
}
