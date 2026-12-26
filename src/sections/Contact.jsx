import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { links } from '../data/links'
import Section from '../components/layout/Section'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Icon, { GitHubIcon, LinkedInIcon } from '../components/ui/Icon'
import PixelAccent from '../components/ui/PixelAccent'

const ResumePreviewModal = lazy(() => import('../components/ui/ResumePreviewModal'))

function formatDisplayUrl(url) {
  if (!url) return ''
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [previewResume, setPreviewResume] = useState(false)
  const copyTimer = useRef(null)

  useEffect(() => () => clearTimeout(copyTimer.current), [])

  const copyEmail = async () => {
    if (!links.email) return
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(links.email)
      } else {
        const input = document.createElement('textarea')
        input.value = links.email
        input.setAttribute('readonly', '')
        input.style.position = 'fixed'
        input.style.opacity = '0'
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
      }
      setCopied(true)
      clearTimeout(copyTimer.current)
      copyTimer.current = setTimeout(() => setCopied(false), 2400)
    } catch {
      /* clipboard blocked */
    }
  }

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
    <Section id="contact" eyebrow="Get in touch" title="Let's Connect">
      <Reveal className="relative overflow-hidden rounded-3xl border border-line/80 bg-gradient-to-br from-ice via-surface to-sky-50/70 p-5 shadow-soft sm:p-8">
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
                    className="btn-press group flex h-full min-h-[72px] items-center gap-3.5 rounded-2xl border border-line/80 bg-surface/95 p-4 shadow-xs backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-peri-300 hover:shadow-soft"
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
                      <p className="text-xs font-semibold uppercase tracking-wider text-body/80">
                        {r.label}
                      </p>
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
                  <div className="flex min-h-[72px] items-center gap-3.5 rounded-2xl border border-line/80 bg-surface/90 p-4">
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

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button
            href={links.email ? `mailto:${links.email}` : ''}
            icon={<Icon name="Mail" className="h-4 w-4" />}
            disabledLabel="Email coming soon"
          >
            Email Me
          </Button>

          {links.email && (
            <Button
              variant="soft"
              onClick={copyEmail}
              icon={<Icon name={copied ? 'Check' : 'Copy'} className="h-4 w-4" />}
              aria-label={copied ? 'Email address copied to clipboard' : 'Copy email address'}
            >
              {copied ? 'Email Copied!' : 'Copy Email'}
            </Button>
          )}

          {links.resume ? (
            <Button
              variant="secondary"
              onClick={() => setPreviewResume(true)}
              icon={<Icon name="Eye" className="h-4 w-4" />}
            >
              Preview Resume
            </Button>
          ) : (
            <Button
              href=""
              variant="secondary"
              icon={<Icon name="FileDown" className="h-4 w-4" />}
              disabledLabel="Resume coming soon"
            >
              Download Resume
            </Button>
          )}
        </div>

        <span className="sr-only" role="status" aria-live="polite">
          {copied ? `Copied ${links.email} to clipboard` : ''}
        </span>
      </Reveal>

      {previewResume && links.resume && (
        <Suspense fallback={null}>
          <ResumePreviewModal
            resumeUrl={links.resume}
            onClose={() => setPreviewResume(false)}
          />
        </Suspense>
      )}
    </Section>
  )
}
