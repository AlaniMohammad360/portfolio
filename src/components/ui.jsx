import profile from '../data/profile'

export const btn = 'inline-block rounded-md border border-accent px-4 py-2 font-semibold text-accent disabled:opacity-50'
export const btnMain = `${btn} bg-accent !text-on-accent`
export const card = 'rounded-lg border border-line bg-card p-4'

export const Title = ({ children }) => <h1 className="mb-6 text-4xl font-extrabold">{children}</h1>

export const Tags = ({ items }) => (
  <ul className="flex flex-wrap gap-2 text-sm text-muted">
    {items.map((t) => <li key={t} className="rounded border border-line px-2">{t}</li>)}
  </ul>
)

export const ExtLink = ({ href, children, className = 'text-accent underline' }) => (
  <a href={href} target="_blank" rel="noreferrer" className={className}>{children}</a>
)

export const Socials = () => (
  <ul className="flex flex-wrap gap-4">
    {profile.socials.map((s) => <li key={s.label}><ExtLink href={s.url}>{s.label}</ExtLink></li>)}
  </ul>
)
