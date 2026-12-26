import { profile } from '../data/profile'
import { experience } from '../data/experience'
import Section from '../components/layout/Section'
import Reveal from '../components/ui/Reveal'
import Badge from '../components/ui/Badge'
import Editable from '../components/ui/Editable'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import ImageFrame from '../components/ui/ImageFrame'
import PixelAccent from '../components/ui/PixelAccent'

function TimelineItem({ item, tone, isLast }) {
  const iconTone =
    tone === 'blue'
      ? 'bg-sky-50 text-sky-accent ring-sky-200/80'
      : 'bg-peri-100/90 text-brand ring-peri-200/70'

  const lineTone = tone === 'blue' ? 'bg-sky-200/80' : 'bg-peri-200/80'

  return (
    <li className="relative flex items-start gap-3.5 pb-5 last:pb-0">
      {/* Vertical timeline connector */}
      {!isLast && (
        <span
          aria-hidden="true"
          className={`absolute left-5 top-11 bottom-0 w-px -translate-x-1/2 ${lineTone}`}
        />
      )}

      <span
        className={`relative z-10 mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl ring-1 ring-inset ${iconTone}`}
      >
        <Icon name={item.icon} className="h-[18px] w-[18px]" />
      </span>

      <div className="min-w-0 flex-1 pt-0.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-semibold leading-snug text-ink">
            <Editable value={item.primary} />
          </p>
          {item.dates && (
            <Badge tone={tone === 'blue' ? 'sky' : 'blue'}>{item.dates}</Badge>
          )}
        </div>

        {item.secondary && (
          <p className="mt-0.5 text-sm text-body/90">
            <Editable value={item.secondary} />
          </p>
        )}

        {item.honors?.length > 0 && (
          <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Academic honors">
            {item.honors.map((honor) => (
              <li key={honor}>
                <Badge>{honor}</Badge>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}

function TimelineList({ title, items, tone = 'purple' }) {
  return (
    <div>
      <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-ink">
        <PixelAccent variant="inline" />
        <span>{title}</span>
      </h3>
      <ol className="relative">
        {items.map((item, idx) => (
          <TimelineItem
            key={item.key}
            item={item}
            tone={tone}
            isLast={idx === items.length - 1}
          />
        ))}
      </ol>
    </div>
  )
}

export default function About() {
  const { about, education } = profile

  const educationItems = education.map((e) => ({
    key: e.school,
    icon: 'GraduationCap',
    primary: e.school,
    secondary: e.program,
    dates: e.years,
    honors: e.honors,
  }))

  const hasProfessionalExp = experience.length > 0
  const experienceItems = experience.map((x) => ({
    key: x.id ?? x.title,
    icon: 'Briefcase',
    primary: x.title,
    secondary: x.organization,
    dates: x.dates,
    summary: x.summary,
    highlights: x.highlights,
  }))

  return (
    <Section id="about" eyebrow="Who I am" title="About Me" tinted>
      {/* Balanced two-column intro + portrait */}
      <div className="mx-auto grid max-w-5xl items-center gap-7 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-12 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <Reveal className="relative mx-auto w-44 sm:w-56 md:w-full">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl bg-gradient-to-b from-peri-100 via-sky-50 to-peri-100 p-1.5 shadow-soft ring-1 ring-peri-200/80 transition duration-500 hover:shadow-lift">
            <div className="h-full w-full overflow-hidden rounded-t-full rounded-b-[1.25rem]">
              <ImageFrame
                src={profile.aboutPhoto}
                alt={profile.aboutPhotoAlt}
                label="Half-body photo"
                gray
                className="transition duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
          <PixelAccent className="animate-float absolute -bottom-2 -right-2 opacity-80" />
        </Reveal>

        <Reveal delay={100} className="min-w-0 text-center md:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-accent">
            {profile.degree}
          </p>
          <h3 className="mt-2 text-2xl font-bold leading-tight text-ink sm:text-4xl">
            {profile.name.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="text-brand">{profile.name.split(' ').slice(-1)}</span>
          </h3>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-body/95 sm:text-base">
            {about.bio.map((p, i) => (
              <p key={i}>
                <Editable value={p} />
              </p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <Button href="#contact" variant="primary" size="sm">
              Get in touch
            </Button>
            <Button href="#portfolio" variant="soft" size="sm">
              Explore my projects
            </Button>
          </div>
        </Reveal>
      </div>

      {/* Consistent 3-column focus areas */}
      <ul className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-3 lg:gap-5">
        {about.focusAreas.map((area, i) => {
          const isBlue = area.accent === 'blue'
          return (
            <Reveal as="li" key={area.title} delay={i * 80} className="h-full">
              <div className="accent-card group flex h-full flex-col rounded-2xl border border-line/80 bg-surface/95 p-5 shadow-xs backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-peri-300 hover:shadow-lift">
                <span
                  className={`mb-3.5 grid h-11 w-11 place-items-center rounded-xl ring-1 ring-inset transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                    isBlue
                      ? 'bg-sky-50 text-sky-accent ring-sky-200/80'
                      : 'bg-peri-100/90 text-brand ring-peri-200/70'
                  }`}
                >
                  <Icon name={area.icon ?? 'ShieldCheck'} className="h-5 w-5" />
                </span>
                <h3 className="text-base font-semibold text-ink">{area.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-body/90">
                  <Editable value={area.description} />
                </p>
              </div>
            </Reveal>
          )
        })}
      </ul>

      {/* Experience & Education Timeline */}
      <Reveal
        className={`mx-auto mt-8 grid w-full max-w-5xl gap-7 rounded-3xl border border-line/80 bg-surface/90 p-5 shadow-soft backdrop-blur-sm sm:p-7 ${
          hasProfessionalExp ? 'md:grid-cols-2 md:gap-10' : ''
        }`}
      >
        {hasProfessionalExp && (
          <TimelineList title="Experience" items={experienceItems} tone="blue" />
        )}
        <TimelineList title="Education" items={educationItems} tone="purple" />
      </Reveal>
    </Section>
  )
}
