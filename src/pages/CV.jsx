// The CV is built from the same data files, so you update content in one place.
import { useEffect, useState } from 'react'
import profile from '../data/profile'
import skills from '../data/skills'
import experience from '../data/experience'
import education from '../data/education'
import credentials from '../data/credentials'
import { Timeline } from './Experience'
import { btn, btnMain } from '../components/ui'

export default function CV() {
  const [hasPdf, setHasPdf] = useState(null) // null means still checking

  // A missing file still returns index.html (status 200), so check the file type.
  useEffect(() => {
    fetch('/cv.pdf', { method: 'HEAD' })
      .then((r) => setHasPdf(r.ok && r.headers.get('content-type')?.includes('pdf')))
      .catch(() => setHasPdf(false))
  }, [])

  return (
    <article>
      <div className="no-print mb-6 flex flex-wrap gap-3">
        {hasPdf && <a href="/cv.pdf" download className={btnMain}>Download PDF</a>}
        <button onClick={() => window.print()} className={btn}>Print this CV</button>
        {hasPdf === false && <p className="w-full text-muted">PDF not added yet. Put your file at public/cv.pdf.</p>}
      </div>
      <header className="mb-6">
        <h1 className="text-4xl font-extrabold">{profile.name}</h1>
        <p style={{ fontSize: '0.9rem' }}>{profile.phone} | {profile.location} | {profile.email}</p>
        <p className="mt-2">{profile.summary}</p>
      </header>
      <Timeline heading="Experience" entries={experience} />
      <Timeline heading="Education" entries={education} />
      <section className="mb-6">
        <h2 className="text-2xl font-bold">Skills</h2>
        {skills.map((g) => <p key={g.group}><strong>{g.group}:</strong> {g.items.map(([n, l]) => `${n} (${l})`).join(', ')}</p>)}
      </section>
      <section>
        <h2 className="text-2xl font-bold">Certificates</h2>
        <ul>{credentials.map((c) => <li key={c.title}>{c.title}, {c.provider}, {c.year}</li>)}</ul>
      </section>
    </article>
  )
}
