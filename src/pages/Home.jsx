import { Link } from 'react-router-dom'
import profile from '../data/profile'
import skills from '../data/skills'
import { btn, btnMain, card, Socials } from '../components/ui'

export default function Home() {
  return (
    <>
      <section className="py-8 md:py-16">
        <p className="mb-4 inline-block rounded-full border border-accent px-3 py-1 text-sm">{profile.availability}</p>
        <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">{profile.name}</h1>
        <p className="mt-2 text-xl text-muted">{profile.role}</p>
        <p className="mt-6 max-w-2xl text-2xl">{profile.tagline}</p>
        <div className="my-6 flex flex-wrap gap-3">
          <Link to="/projects" className={btnMain}>View projects</Link>
          <Link to="/cv" className={btn}>View CV</Link>
        </div>
        <Socials />
      </section>
      <section aria-labelledby="skills">
        <h2 id="skills" className="mb-4 text-2xl font-bold">Skills</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {skills.map((g) => (
            <div key={g.group} className={card}>
              <h3 className="mb-2 font-bold">{g.group}</h3>
              <dl>{g.items.map(([name, level]) => (
                <div key={name} className="flex justify-between gap-2 border-t border-line py-1">
                  <dt>{name}</dt><dd className="text-muted">{level}</dd>
                </div>
              ))}</dl>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted">Confident: I work unaided. Working: I check the docs. Learning: in progress.</p>
      </section>
    </>
  )
}
