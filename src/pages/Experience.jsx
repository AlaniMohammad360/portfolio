import experience from '../data/experience'
import education from '../data/education'
import { Title, Tags } from '../components/ui'

export function Timeline({ heading, entries }) {
  return (
    <section className="mb-8">
      <h2 className="mb-4 text-2xl font-bold">{heading}</h2>
      <ol className="border-l-2 border-accent">
        {entries.map((e) => (
          <li key={e.role + e.org} className="mb-6 pl-5">
            <h3 className="text-lg font-bold">{e.role}, {e.org}</h3>
            <p className="text-sm text-muted">{e.dates}, {e.location}</p>
            <ul className="my-2 list-disc pl-5">{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            <Tags items={e.stack} />
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function Experience() {
  return (
    <>
      <Title>Experience and education</Title>
      <Timeline heading="Work" entries={experience} />
      <Timeline heading="Education" entries={education} />
    </>
  )
}
