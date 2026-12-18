import { Link, NavLink } from 'react-router-dom'
import { ArrowLeft, BookOpen, FileText, Images } from 'lucide-react'
import { container } from './ui.jsx'

const tab = 'saber-hover inline-flex min-h-11 items-center gap-2 font-semibold aria-[current=page]:text-heading aria-[current=page]:after:scale-x-100'

export default function ProjectHeader({ project, kicker, children }) {
  return (
    <div className={`${container} pt-10`}>
      <Link to="/#projects" className="inline-flex min-h-11 items-center gap-2 text-link">
        <ArrowLeft className="size-4" aria-hidden="true" /> All projects
      </Link>
      <nav aria-label="Project pages" className="mt-2 flex flex-wrap gap-x-6 border-b border-border">
        <NavLink to={`/projects/${project.id}`} end className={tab}>
          <BookOpen className="size-4" aria-hidden="true" /> Origin story
        </NavLink>
        <NavLink to={`/projects/${project.id}/docs`} className={tab}>
          <FileText className="size-4" aria-hidden="true" /> Documentation
        </NavLink>
        <NavLink to={`/projects/${project.id}/gallery`} className={tab}>
          <Images className="size-4" aria-hidden="true" /> Gallery
        </NavLink>
      </nav>
      <p className="mt-10 text-sm font-semibold uppercase tracking-[0.25em] text-muted">
        {project.episode} · {kicker}
      </p>
      <h1 className="mt-3 font-display text-3xl font-black text-heading sm:text-5xl">{project.title}</h1>
      {children}
    </div>
  )
}
