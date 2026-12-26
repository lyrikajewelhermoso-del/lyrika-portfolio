import { lazy, Suspense, useMemo, useRef, useState } from 'react'
import { PROJECT_CATEGORIES, projects } from '../data/projects'
import { certificates } from '../data/certificates'
import { achievements } from '../data/achievements'
import Section from '../components/layout/Section'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import ProjectCard from '../components/cards/ProjectCard'
import CertificateCard from '../components/cards/CertificateCard'
import AwardCard from '../components/cards/AwardCard'
import TechStackPanel from '../components/panels/TechStackPanel'

// The details window is only downloaded when someone opens it.
const ProjectModal = lazy(() => import('../components/cards/ProjectModal'))

const FEATURED_LIMIT = 4

const tabs = [
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'techstack', label: 'Tech Stack' },
]

export default function Portfolio() {
  const [active, setActive] = useState('projects')
  const [projectFilter, setProjectFilter] = useState('All')
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [selected, setSelected] = useState(null)
  const tabRefs = useRef({})

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return projects
    return projects.filter((p) => p.categories?.includes(projectFilter))
  }, [projectFilter])

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length }
    for (const cat of PROJECT_CATEGORIES) {
      if (cat === 'All') continue
      counts[cat] = projects.filter((p) => p.categories?.includes(cat)).length
    }
    return counts
  }, [])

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
        aria-label="Portfolio sections"
        onKeyDown={onKeyDown}
        className="mx-auto mb-4 grid w-full max-w-md grid-cols-2 gap-1.5 rounded-2xl border border-line/80 bg-peri-50/85 p-1.5 shadow-xs backdrop-blur-sm sm:mb-7 sm:flex sm:w-fit sm:max-w-full sm:gap-1"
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
              className={`btn-press min-h-[42px] rounded-xl px-3 py-2 text-center text-[13px] tracking-tight sm:min-h-[40px] sm:px-4 sm:text-sm ${
                isActive
                  ? 'bg-surface font-semibold text-brand shadow-soft ring-1 ring-peri-200/80'
                  : 'font-medium text-body/90 hover:bg-surface/60 hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          )
        })}
      </div>

      <div
        key={active}
        role="tabpanel"
        id={`panel-${active}`}
        aria-labelledby={`tab-${active}`}
        tabIndex={0}
        className="animate-fade focus:outline-none"
      >
        {active === 'projects' && (() => {
          const initialProjects = filteredProjects.slice(0, FEATURED_LIMIT)
          const extraProjects = filteredProjects.slice(FEATURED_LIMIT)

          // Spotlight card (e.g. TUKLAS) on top + 3-column row underneath.
          const spotlight =
            initialProjects.find((p) => p.featured) ??
            (initialProjects.length === 4 ? initialProjects[0] : null)
          const rowProjects = spotlight
            ? initialProjects.filter((p) => p.id !== spotlight.id)
            : initialProjects

          const gridCols = (count) =>
            count === 1
              ? 'mx-auto max-w-2xl'
              : count === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'

          return (
            <div className="space-y-4 sm:space-y-6">
              {/* Category filter pills: smooth horizontal swipe row on mobile, centered wrap on tablet/desktop */}
              <div className="relative -mx-4 sm:mx-0">
                <div
                  role="group"
                  aria-label="Filter projects by category"
                  className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto scroll-px-4 px-4 py-1 snap-x snap-proximity sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:py-0"
                >
                  {PROJECT_CATEGORIES.map((cat) => {
                    const isSelected = cat === projectFilter
                    const count = categoryCounts[cat] ?? 0
                    return (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={(e) => {
                          setProjectFilter(cat)
                          setShowAllProjects(false)
                          e.currentTarget.scrollIntoView({
                            behavior: 'smooth',
                            inline: 'center',
                            block: 'nearest',
                          })
                        }}
                        className={`btn-press snap-start inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:px-4 sm:text-sm ${
                          isSelected
                            ? 'bg-brand text-on-brand ring-1 ring-brand/40 shadow-[var(--shadow-glow)]'
                            : 'bg-surface/95 text-brand/90 ring-1 ring-line/90 hover:bg-peri-50 hover:text-brand hover:ring-peri-300'
                        }`}
                      >
                        <span>{cat}</span>
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                            isSelected ? 'bg-white/20 text-on-brand' : 'bg-peri-50 text-body/80'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    )
                  })}
                </div>
                {/* Subtle right-edge fade hint on mobile so visitors see the filter row is swipeable */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-surface to-transparent sm:hidden"
                />
              </div>

              {filteredProjects.length === 0 ? (
                <div className="mx-auto max-w-md rounded-2xl border border-line/80 bg-ice/70 p-6 text-center sm:p-8">
                  <p className="font-semibold text-ink">No projects in this category yet</p>
                  <p className="mt-1 text-sm text-body/85">
                    Try selecting another category or view all projects.
                  </p>
                </div>
              ) : (
                <div key={projectFilter} className="animate-fade space-y-4 sm:space-y-6">
                  {/* Spotlight featured project (full-width) */}
                  {spotlight && (
                    <Reveal key={spotlight.id}>
                      <ProjectCard project={spotlight} onOpen={setSelected} featured />
                    </Reveal>
                  )}

                  {/* 3-column row directly below spotlight */}
                  {rowProjects.length > 0 && (
                    <ul className={`grid items-stretch gap-4 sm:gap-6 ${gridCols(rowProjects.length)}`}>
                      {rowProjects.map((p, i) => (
                        <Reveal as="li" key={p.id} delay={i * 80} className="h-full">
                          <ProjectCard project={p} onOpen={setSelected} />
                        </Reveal>
                      ))}
                    </ul>
                  )}

                  {/* Expandable remaining projects (shown only when > 4 projects exist) */}
                  {extraProjects.length > 0 && (
                    <>
                      <div
                        id="extra-projects-panel"
                        aria-hidden={!showAllProjects}
                        className={`grid transition-[grid-template-rows,opacity,margin,visibility] duration-500 ease-out ${
                          showAllProjects
                            ? 'visible mt-0 grid-rows-[1fr] opacity-100'
                            : 'invisible -mt-6 grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <ul className={`grid items-stretch gap-5 py-1 sm:gap-6 ${gridCols(extraProjects.length)}`}>
                            {extraProjects.map((p) => (
                              <li key={p.id} className="h-full">
                                <ProjectCard project={p} onOpen={setSelected} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex justify-center pt-1">
                        <Button
                          variant="secondary"
                          onClick={() => setShowAllProjects((prev) => !prev)}
                          aria-expanded={showAllProjects}
                          aria-controls="extra-projects-panel"
                          icon={
                            <Icon
                              name={showAllProjects ? 'ChevronUp' : 'ChevronDown'}
                              className="h-4 w-4"
                            />
                          }
                        >
                          {showAllProjects
                            ? 'Show Less'
                            : `View All Projects (+${extraProjects.length})`}
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          )
        })()}

        {active === 'certificates' && (
          <ul className="grid items-stretch gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {certificates.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 80} className="h-full">
                <CertificateCard certificate={c} />
              </Reveal>
            ))}
          </ul>
        )}

        {active === 'achievements' && (
          <ul className="grid gap-5 sm:gap-6 md:grid-cols-2">
            {achievements.map((a, i) => (
              <Reveal as="li" key={a.id} delay={i * 90} className="h-full">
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
