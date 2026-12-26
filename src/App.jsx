// HOW ROUTING WORKS: the URL picks which page renders inside Layout's <Outlet />.
// public/_redirects makes Cloudflare serve index.html for every path, so refresh works.
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import Videos from './pages/Videos'
import Courses from './pages/Courses'
import Contact from './pages/Contact'
import CV from './pages/CV'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="experience" element={<Experience />} />
        <Route path="projects" element={<Projects />} />
        <Route path="videos" element={<Videos />} />
        <Route path="courses" element={<Courses />} />
        <Route path="contact" element={<Contact />} />
        <Route path="cv" element={<CV />} />
        <Route path="*" element={<h1 className="text-3xl font-bold">Page not found. Use the menu above.</h1>} />
      </Route>
    </Routes>
  )
}
