import { useState } from 'react'
import projects from '../data/projects'
import Filterable from '../components/Filterable'
import Modal from '../components/Modal'
import { Title, Tags, ExtLink, card, btn } from '../components/ui'

export default function Projects() {
  const [selected, setSelected] = useState(null) // null means the drawer is closed
  return (
    <>
      <Title>Projects</Title>
      <Filterable items={projects} label="projects">
        {(list) => (
          <ul className="grid gap-4 md:grid-cols-2">
            {list.map((p) => (
              <li key={p.title} className={`${card} space-y-3`}>
                <h2 className="text-xl font-bold">{p.title}</h2>
                <p className="text-sm text-muted">{p.role}, {p.year}</p>
                <p>{p.summary}</p>
                <Tags items={p.tags} />
                <div className="flex flex-wrap items-center gap-4">
                  <button onClick={() => setSelected(p)} className={btn} aria-label={`Details for ${p.title}`}>Details</button>
                  {p.demo && <ExtLink href={p.demo}>Live demo</ExtLink>}
                  {p.repo && <ExtLink href={p.repo}>Code</ExtLink>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Filterable>
      {selected && (
        <Modal title={selected.title} onClose={() => setSelected(null)}>
          {selected.image && <img src={selected.image} alt={selected.imageAlt} className="rounded" />}
          {['problem', 'solution', 'architecture', 'takeaways'].map((key) => (
            <section key={key}>
              <h3 className="font-bold capitalize">{key}</h3>
              <p>{selected[key]}</p>
            </section>
          ))}
        </Modal>
      )}
    </>
  )
}
