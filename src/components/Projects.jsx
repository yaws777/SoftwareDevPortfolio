import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Download, ExternalLink as ExternalIcon, FileText, Smartphone } from 'lucide-react'
import { projects } from '../data/portfolio.js'
import { galleries } from '../data/gallery.js'
import { GithubIcon } from './BrandIcons.jsx'
import TechIcon from './TechIcon.jsx'
import RepoActivity from './RepoActivity.jsx'
import { tiltProps } from './Effects.jsx'
import { card, ExternalLink, primaryButton, secondaryButton, Section } from './ui.jsx'

export function DownloadButtons({ project }) {
  if (!project.downloads.length) return null
  return (
    <>
      <div className="flex flex-wrap gap-3">
        {project.downloads.map((file) => (
          <a key={file.platform} href={file.href} download className={`${secondaryButton} flex-1 text-sm`}>
            {file.platform === 'ios' ? <Smartphone className="size-4" aria-hidden="true" /> : <Download className="size-4" aria-hidden="true" />}
            <span>
              {file.label} <span className="font-normal text-muted">({file.size})</span>
              <span className="sr-only">, download</span>
            </span>
          </a>
        ))}
      </div>
      {project.downloadNote && <p className="text-sm text-muted">{project.downloadNote}</p>}
    </>
  )
}

export function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap gap-3">
      {project.links.demo && (
        <ExternalLink href={project.links.demo} className={`${primaryButton} flex-1 whitespace-nowrap`}>
          <ExternalIcon className="size-4" aria-hidden="true" /> Live Demo
        </ExternalLink>
      )}
      {project.links.github && (
        <ExternalLink href={project.links.github} className={`${secondaryButton} flex-1 whitespace-nowrap`}>
          <GithubIcon className="size-4" /> GitHub
        </ExternalLink>
      )}
    </div>
  )
}

// A peek at the gallery, on the project card.
function Thumbnails({ project }) {
  const shots = galleries[project.id]?.shots
  if (!shots) return null
  const picks = [shots[3], shots[6], shots[11] ?? shots[8]]
  return (
    <Link to={`/projects/${project.id}/gallery`} className="press grid grid-cols-4 gap-2" aria-label={`Gallery of ${project.title}: ${shots.length} screenshots`}>
      {picks.map((s) => (
        <img key={s.file} src={s.thumb} alt="" width="480" height="270" loading="lazy" decoding="async" className="aspect-video w-full rounded-lg border border-border object-cover object-top" />
      ))}
      <span className="flex items-center justify-center rounded-lg border border-control text-sm font-semibold">+{shots.length - picks.length}</span>
    </Link>
  )
}

function ProjectCard({ project }) {
  const breakdown = [
    ['Problem', project.problem],
    ['My role', project.role],
    ['Challenge', project.challenge],
  ]

  return (
    <article {...tiltProps()} className={`${card} group flex flex-col overflow-hidden transition-[border-color,transform] hover:border-link`}>
      <div className="holo">
        <img src={project.image.src} alt={project.image.alt} width="960" height="540" loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col gap-5 p-6">
        <header>
          <p className="text-sm font-semibold uppercase tracking-widest text-muted">
            {project.episode} · {project.period}
          </p>
          <h3 className="mt-2 font-display text-xl font-bold">{project.title}</h3>
        </header>
        <dl className="space-y-3">
          {breakdown.map(([term, text]) => (
            <div key={term}>
              <dt className="text-sm font-semibold uppercase tracking-wide text-link">{term}</dt>
              <dd className="leading-relaxed text-muted">{text}</dd>
            </div>
          ))}
        </dl>
        <ul aria-label="Tech stack" className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech} className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-sm">
              <TechIcon name={tech} className="size-3.5" />
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto space-y-3 pt-2">
          <RepoActivity url={project.links.github} />
          <Thumbnails project={project} />
          <div className="flex flex-wrap gap-3">
            <Link to={`/projects/${project.id}`} className={`${secondaryButton} flex-1 whitespace-nowrap`}>
              <BookOpen className="size-4" aria-hidden="true" /> Origin story
              <span className="sr-only"> of {project.title}</span>
            </Link>
            <Link to={`/projects/${project.id}/docs`} className={`${secondaryButton} flex-1 whitespace-nowrap`}>
              <FileText className="size-4" aria-hidden="true" /> Documentation
              <span className="sr-only"> of {project.title}</span>
            </Link>
          </div>
          <ProjectLinks project={project} />
          <DownloadButtons project={project} />
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const filters = ['All', ...new Set(projects.map((p) => p.type))]
  const [filter, setFilter] = useState('All')
  const visible = projects.filter((p) => filter === 'All' || p.type === filter)

  return (
    <Section id="projects" kicker="The saga so far" title="Featured Projects">
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className="press min-h-11 rounded-full border border-control px-5 py-2 text-sm font-semibold aria-pressed:border-btn aria-pressed:bg-btn aria-pressed:text-btn-text"
          >
            {name}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        Showing {visible.length} of {projects.length} projects
      </p>
      <div className="grid gap-8 md:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
