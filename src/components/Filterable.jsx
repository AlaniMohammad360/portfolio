// HOW FILTERING WORKS: we store only the search text and chosen chip in state.
// The visible list is recalculated from them on every render, never stored.
import { useState } from 'react'

export default function Filterable({ items, label, children }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('All')
  const chips = ['All', ...new Set(items.flatMap((i) => [i.category, ...(i.tags ?? [])]))]

  const visible = items.filter((item) => {
    const inChip = active === 'All' || item.category === active || item.tags?.includes(active)
    const text = Object.values(item).flat().join(' ').toLowerCase()
    return inChip && text.includes(query.trim().toLowerCase())
  })

  return (
    <>
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
        aria-label={`Search ${label}`} placeholder={`Search ${label}`}
        className="w-full rounded-md border border-line bg-card p-2 sm:max-w-sm" />
      <div role="group" aria-label={`Filter ${label}`} className="my-4 flex flex-wrap gap-2">
        {chips.map((c) => (
          <button key={c} onClick={() => setActive(c)} aria-pressed={active === c}
            className="rounded-full border border-line px-3 py-1 aria-pressed:bg-accent aria-pressed:text-on-accent">{c}</button>
        ))}
      </div>
      <p role="status" className="mb-3 text-sm text-muted">
        {visible.length ? `Showing ${visible.length} of ${items.length}` : 'No matches. Clear the search or choose All.'}
      </p>
      {children(visible)}
    </>
  )
}
