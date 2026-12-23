import { skillCategories } from '../../data/skills'
import Badge from '../ui/Badge'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'

/** Portfolio → Tech Stack tab (content comes from src/data/skills.js). */
export default function TechStackPanel() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {skillCategories.map((cat, i) => {
        const isBlue = i % 2 === 1
        return (
          <Reveal
            as="section"
            key={cat.title}
            delay={i * 80}
            aria-labelledby={`skill-${i}`}
            className="accent-card group h-full rounded-2xl border border-line/80 bg-surface p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-peri-300 hover:shadow-lift"
          >
            <h3 id={`skill-${i}`} className="mb-4 flex items-center gap-3 text-base font-semibold">
              <span
                className={`grid h-10 w-10 place-items-center rounded-xl ring-1 ring-inset transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                  isBlue
                    ? 'bg-sky-50 text-sky-accent ring-sky-200/80'
                    : 'bg-peri-100/90 text-brand ring-peri-200/70'
                }`}
              >
                <Icon name={cat.icon} className="h-[18px] w-[18px]" />
              </span>
              {cat.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <li key={item}>
                  <Badge>{item}</Badge>
                </li>
              ))}
            </ul>
          </Reveal>
        )
      })}
    </div>
  )
}
