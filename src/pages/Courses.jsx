import { useState } from 'react'
import credentials from '../data/credentials'
import Filterable from '../components/Filterable'
import Modal from '../components/Modal'
import { Title, ExtLink, card, btn } from '../components/ui'

export default function Courses() {
  const [selected, setSelected] = useState(null)
  return (
    <>
      <Title>Courses and certificates</Title>
      <Filterable items={credentials} label="courses">
        {(list) => (
          <ul className="space-y-3">
            {list.map((c) => (
              <li key={c.title} className={`${card} flex flex-wrap items-center justify-between gap-3`}>
                <div>
                  <h2 className="font-bold">{c.title}</h2>
                  <p className="text-sm text-muted">{c.provider}, {c.year}</p>
                </div>
                <div className="flex items-center gap-4">
                  {c.url && <ExtLink href={c.url}>Verify</ExtLink>}
                  <button onClick={() => setSelected(c)} className={btn} aria-label={`Preview ${c.title}`}>Preview</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Filterable>
      {selected && (
        <Modal title={selected.title} onClose={() => setSelected(null)}>
          {selected.image
            ? <img src={selected.image} alt={selected.alt || `Certificate for ${selected.title}`} />
            : <p className="rounded border border-dashed border-line p-8 text-center text-muted">No certificate image yet.</p>}
        </Modal>
      )}
    </>
  )
}
