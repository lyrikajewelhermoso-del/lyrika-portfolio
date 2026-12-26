import { lazy, Suspense, useMemo, useState } from 'react'
import { creativeWorks } from '../data/creativeWorks'
import Section from '../components/layout/Section'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import CreativeCard from '../components/cards/CreativeCard'

// The image viewer is only downloaded when someone opens an image.
const CreativeLightbox = lazy(() => import('../components/cards/CreativeLightbox'))

const FEATURED_LIMIT = 4

export default function CreativeWorks() {
  const [filter, setFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState(null)

  // Filter buttons are built from the categories used in src/data/creativeWorks.js
  const categories = useMemo(
    () => ['All', ...new Set(creativeWorks.map((w) => w.category))],
    [],
  )
  const visible = useMemo(
    () => (filter === 'All' ? creativeWorks : creativeWorks.filter((w) => w.category === filter)),
    [filter],
  )

  const initialWorks = visible.slice(0, FEATURED_LIMIT)
  const extraWorks = visible.slice(FEATURED_LIMIT)

  // Spotlight card on top + 3-column row underneath when showing 4 items.
  const spotlight = initialWorks.length === 4 ? initialWorks[0] : null
  const rowWorks = spotlight ? initialWorks.slice(1) : initialWorks

  const openWork = (work, pageIndex = 0) => {
    const workIndex = visible.findIndex((w) => w.id === work.id)
    setSelected({ workIndex: workIndex >= 0 ? workIndex : 0, pageIndex })
  }

  const gridCols = (count) =>
    count === 1
      ? 'mx-auto max-w-2xl'
      : count === 2
        ? 'mx-auto max-w-5xl sm:grid-cols-2'
        : 'sm:grid-cols-2 lg:grid-cols-3'

  return (
    <Section id="creative" eyebrow="Graphic Design" title="Creative Works" tinted>
      {categories.length > 2 && (
        <div
          role="group"
          aria-label="Filter creative works"
          className="mb-6 flex flex-wrap justify-center gap-2"
        >
          {categories.map((c) => {
            const on = c === filter
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setFilter(c)
                  setShowAll(false)
                }}
                className={`btn-press min-h-[38px] rounded-full px-4 text-sm font-semibold hover:-translate-y-0.5 ${
                  on
                    ? 'bg-brand text-on-brand shadow-[var(--shadow-glow)]'
                    : 'bg-surface text-brand ring-1 ring-line hover:bg-peri-50 hover:ring-peri-300'
                }`}
              >
                {c}
              </button>
            )
          })}
        </div>
      )}

      {visible.length === 1 ? (
        <Reveal key={filter} className="mx-auto max-w-5xl">
          <CreativeCard work={visible[0]} onOpen={openWork} featured />
        </Reveal>
      ) : (
        <div key={filter} className="animate-fade space-y-6">
          {/* Spotlight featured creative work (full-width) */}
          {spotlight && (
            <Reveal key={spotlight.id}>
              <CreativeCard work={spotlight} onOpen={openWork} featured />
            </Reveal>
          )}

          {/* 3-column row directly below spotlight */}
          {rowWorks.length > 0 && (
            <ul className={`grid items-stretch gap-5 sm:gap-6 ${gridCols(rowWorks.length)}`}>
              {rowWorks.map((w, i) => (
                <Reveal as="li" key={w.id} delay={i * 80} className="h-full">
                  <CreativeCard work={w} onOpen={openWork} />
                </Reveal>
              ))}
            </ul>
          )}

          {/* Expandable remaining creative works (shown only when > 4 works exist) */}
          {extraWorks.length > 0 && (
            <>
              <div
                id="extra-creative-panel"
                aria-hidden={!showAll}
                className={`grid transition-[grid-template-rows,opacity,margin,visibility] duration-500 ease-out ${
                  showAll
                    ? 'visible mt-0 grid-rows-[1fr] opacity-100'
                    : 'invisible -mt-6 grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <ul className={`grid items-stretch gap-5 py-1 sm:gap-6 ${gridCols(extraWorks.length)}`}>
                    {extraWorks.map((w) => (
                      <li key={w.id} className="h-full">
                        <CreativeCard work={w} onOpen={openWork} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex justify-center pt-1">
                <Button
                  variant="secondary"
                  onClick={() => setShowAll((prev) => !prev)}
                  aria-expanded={showAll}
                  aria-controls="extra-creative-panel"
                  icon={
                    <Icon name={showAll ? 'ChevronUp' : 'ChevronDown'} className="h-4 w-4" />
                  }
                >
                  {showAll
                    ? 'Show Less'
                    : `View All Creative Works (+${extraWorks.length})`}
                </Button>
              </div>
            </>
          )}
        </div>
      )}

      {selected && (
        <Suspense fallback={null}>
          <CreativeLightbox
            works={visible}
            initialWorkIndex={selected.workIndex}
            initialPageIndex={selected.pageIndex}
            onClose={() => setSelected(null)}
          />
        </Suspense>
      )}
    </Section>
  )
}
