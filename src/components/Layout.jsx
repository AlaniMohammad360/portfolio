import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import profile from '../data/profile'
import { Socials } from './ui'

const links = [['/', 'Home'], ['/experience', 'Experience'], ['/projects', 'Projects'], ['/videos', 'Videos'],
  ['/courses', 'Courses'], ['/cv', 'CV'], ['/contact', 'Contact']]

export default function Layout() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const { pathname } = useLocation()
  const main = useRef(null)
  const lastPath = useRef(pathname)

  // After navigation, move keyboard and screen-reader focus to the new page.
  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    window.scrollTo(0, 0)
    main.current.focus({ preventScroll: true })
  }, [pathname])

  function toggleTheme() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch { /* storage blocked */ }
  }

  // HOW THE RESPONSIVE LAYOUT WORKS: classes apply to phones first;
  // prefixes such as sm: and md: change things on wider screens. flex-wrap lets the menu wrap.
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:p-3">Skip to content</a>
      <header className="no-print border-b border-line">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 p-4">
          <strong className="text-lg">{profile.name}</strong>
          <nav aria-label="Main" className="order-last flex w-full flex-wrap gap-x-4 gap-y-1 md:order-none md:w-auto">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end className={({ isActive }) => isActive ? 'font-bold text-accent underline underline-offset-8' : 'text-muted'}>
                {label}
              </NavLink>
            ))}
          </nav>
          <button onClick={toggleTheme} className="rounded-md border border-line px-3 py-1">
            {dark ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </header>
      <main id="main" ref={main} tabIndex={-1} className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 outline-none">
        <Outlet />
      </main>
      <footer className="no-print border-t border-line p-4"><div className="mx-auto max-w-5xl"><Socials /></div></footer>
    </div>
  )
}
