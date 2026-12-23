import { lazy, Suspense, useRef, useState } from 'react'
import { projects } from '../data/projects'
import { certificates } from '../data/certificates'
import { achievements } from '../data/achievements'
import Section from '../components/layout/Section'
import Reveal from '../components/ui/Reveal'
import ProjectCard from '../components/cards/ProjectCard'
import CertificateCard from '../components/cards/CertificateCard'
import AwardCard from '../components/cards/AwardCard'
import TechStackPanel from '../components/panels/TechStackPanel'

// The details window is only downloaded when someone opens it.
const ProjectModal = lazy(() => import('../components/cards/ProjectModal'))

const tabs = [
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'techstack', label: 'Tech Stack' },
]

export default function Portfolio() {
  const [active, setActive] = useState('projects')
  const [selected, setSelected] = useState(null)
  const tabRefs = useRef({})

  // Keyboard support for tabs: ← → Home End
  const onKeyDown = (e) => {
    const i = tabs.findIndex((t) => t.id === active)
    let next
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = tabs.length - 1
    else return
    e.preventDefault()
    setActive(tabs[next].id)
    tabRefs.current[tabs[next].id]?.focus()
  }

  return (
    <Section id="portfolio" eyebrow="My work" title="Portfolio">
      <div
        role="tablist"
        aria-label="Portfolio categories"
        onKeyDown={onKeyDown}
        className="mx-auto mb-7 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-2xl border border-line/80 bg-peri-50/80 p-1.5 backdrop-blur-sm"
      >
        {tabs.map((t) => {
          const isActive = t.id === active
          return (
            <button
              key={t.id}
              ref={(el) => (tabRefs.current[t.id] = el)}
              id={`tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={`panel-${t.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(t.id)}
              className={`btn-press rounded-xl px-4 py-2 text-sm ${
                isActive
                  ? 'bg-surface font-semibold text-brand shadow-soft ring-1 ring-line/60'
                  : 'font-medium text-body hover:bg-surface/60 hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          )
        })}
      </div>

      <div key={active} role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} tabIndex={0} className="animate-fade focus:outline-none">
        {active === 'projects' && (() => {
          const featuredProjects = projects.filter((p) => p.featured)
          const otherProjects = projects.filter((p) => !p.featured)
          return (
            <div className="space-y-6">
              {featuredProjects.map((p) => (
                <Reveal key={p.id}>
                  <ProjectCard project={p} onOpen={setSelected} featured />
                </Reveal>
              ))}
              {otherProjects.length > 0 && (
                <ul
                  className={`grid items-stretch gap-6 ${
                    otherProjects.length === 1
                      ? 'mx-auto max-w-2xl'
                      : otherProjects.length === 2 || otherProjects.length === 4
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {otherProjects.map((p, i) => (
                    <Reveal as="li" key={p.id} delay={i * 90} className="h-full">
                      <ProjectCard project={p} onOpen={setSelected} />
                    </Reveal>
                  ))}
                </ul>
              )}
            </div>
          )
        })()}

        {active === 'certificates' && (
          <ul className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 90} className="h-full">
                <CertificateCard certificate={c} />
              </Reveal>
            ))}
          </ul>
        )}

        {active === 'achievements' && (
          <ul className="grid gap-6 md:grid-cols-2">
            {achievements.map((a, i) => (
              <Reveal as="li" key={a.id} delay={i * 100} className="h-full">
                <AwardCard award={a} />
              </Reveal>
            ))}
          </ul>
        )}

        {active === 'techstack' && <TechStackPanel />}
      </div>

      {selected && (
        <Suspense fallback={null}>
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        </Suspense>
      )}
    </Section>
  )
}
