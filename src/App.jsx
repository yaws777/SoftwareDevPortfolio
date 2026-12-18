import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import Starfield from './components/Starfield.jsx'
import Contact from './components/Contact.jsx'
import { ScrollManager, ScrollProgress } from './components/Effects.jsx'
import Home from './pages/Home.jsx'
import ProjectStory from './pages/ProjectStory.jsx'
import ProjectDocs from './pages/ProjectDocs.jsx'
import ProjectGallery from './pages/ProjectGallery.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Link
        to={{ hash: '#main' }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-btn focus:px-4 focus:py-2 focus:font-semibold focus:text-btn-text"
        onClick={() => document.getElementById('main')?.focus()}
      >
        Skip to content
      </Link>
      <Starfield />
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:id" element={<ProjectStory />} />
          <Route path="/projects/:id/docs" element={<ProjectDocs />} />
          <Route path="/projects/:id/gallery" element={<ProjectGallery />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Contact />
      {/* After the routes, so the target page exists when it scrolls. */}
      <ScrollManager />
    </BrowserRouter>
  )
}
