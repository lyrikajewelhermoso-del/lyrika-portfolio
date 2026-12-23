import { lazy, Suspense, useMemo, useState } from 'react'
import { creativeWorks } from '../data/creativeWorks'
import Section from '../components/layout/Section'
import Reveal from '../components/ui/Reveal'
import CreativeCard from '../components/cards/CreativeCard'

// The image viewer is only downloaded when someone opens an image.
const CreativeLightbox = lazy(() => import('../components/cards/CreativeLightbox'))

export default function CreativeWorks() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  // Filter buttons are built from the categories used in src/data/creativeWorks.js
  const categories = useMemo(() => ['All', ...new Set(creativeWorks.map((w) => w.category))], [])
  const visible = filter === 'All' ? creativeWorks : creativeWorks.filter((w) => w.category === filter)
  const openWork = (work, pageIndex = 0) => setSelected({ work, pageIndex })

  return (
    <Section
      id="creative"
      eyebrow="Graphic Design"
      title="Creative Works"
      tinted
    >
      {categories.length > 2 && (
        <div role="group" aria-label="Filter creative works" className="mb-7 flex flex-wrap justify-center gap-2">
          {categories.map((c) => {
            const on = c === filter
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(c)}
                className={`btn-press h-9 rounded-full px-4 text-sm font-semibold hover:-translate-y-0.5 ${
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
        <ul
          key={filter}
          className={`grid items-stretch gap-6 ${
            visible.length === 2 || visible.length === 4
              ? 'mx-auto max-w-5xl sm:grid-cols-2'
              : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visible.map((w, i) => (
            <Reveal as="li" key={w.id} delay={i * 90} className="h-full">
              <CreativeCard work={w} onOpen={openWork} />
            </Reveal>
          ))}
        </ul>
      )}

      {selected && (
        <Suspense fallback={null}>
          <CreativeLightbox
            work={selected.work}
            initialIndex={selected.pageIndex}
            onClose={() => setSelected(null)}
          />
        </Suspense>
      )}
    </Section>
  )
}
