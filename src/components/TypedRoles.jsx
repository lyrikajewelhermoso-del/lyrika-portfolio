import { useEffect, useMemo, useState } from 'react'

/**
 * Typewriter that cycles through roles. The first word is lighter purple and the
 * rest is deep purple (as in the design). With "reduce motion" it shows the first role only.
 */
export default function TypedRoles({ roles }) {
  const reduce = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])
  const [index, setIndex] = useState(0)
  const [count, setCount] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce || roles.length === 0) return
    const full = roles[index]
    let timer
    if (!deleting && count < full.length) timer = setTimeout(() => setCount(count + 1), 70)
    else if (!deleting) timer = setTimeout(() => setDeleting(true), 1700)
    else if (count > 0) timer = setTimeout(() => setCount(count - 1), 35)
    else {
      setDeleting(false)
      setIndex((index + 1) % roles.length)
    }
    return () => clearTimeout(timer)
  }, [count, deleting, index, roles, reduce])

  const text = reduce ? roles[0] : roles[index].slice(0, count)
  const space = text.indexOf(' ')
  const head = space < 0 ? text : text.slice(0, space)
  const tail = space < 0 ? '' : text.slice(space)

  return (
    <p className="inline-flex min-h-[2.25rem] max-w-full items-center justify-center rounded-full border border-sky-200/70 bg-sky-50/75 px-3.5 py-1 text-sm font-medium shadow-xs backdrop-blur-sm sm:px-4 sm:text-lg">
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap items-center justify-center">
        <span className="text-sky-accent">{head}</span>
        <span className="whitespace-pre text-brand">{tail}</span>
        {!reduce && (
          <span className="ml-1.5 inline-block h-4 w-1.5 animate-blink rounded-[1px] bg-accent align-middle" />
        )}
      </span>
    </p>
  )
}
