import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, FileText } from 'lucide-react'
import { projects } from '../data/portfolio.js'
import { stories } from '../data/stories.js'
import useTitle from '../hooks/useTitle.js'
import OpeningCrawl from '../components/OpeningCrawl.jsx'
import ProjectHeader from '../components/ProjectHeader.jsx'
import StoryExtra from '../components/StoryExtras.jsx'
import { Reveal } from '../components/Effects.jsx'
import { DownloadButtons, ProjectLinks } from '../components/Projects.jsx'
import RepoActivity from '../components/RepoActivity.jsx'
import { container, primaryButton, secondaryButton } from '../components/ui.jsx'
import NotFound from './NotFound.jsx'

function useActiveChapter(count, id) {
  const [active, setActive] = useState(0)
  useEffect(() => {
    setActive(0)
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.chapter))),
      // A thin band near the middle of the screen decides which chapter is being read.
      { rootMargin: '-35% 0px -60% 0px' },
    )
    document.querySelectorAll('[data-chapter]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [count, id])
  return active
}

function Story({ project, story }) {
  useTitle(`Origin of ${project.title}`)
  const active = useActiveChapter(story.chapters.length, project.id)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <>
      <ProjectHeader project={project} kicker="Origin story">
        <p className="mt-4 max-w-2xl text-lg italic text-link">{story.opening}</p>
        <div className="mt-6">
          <OpeningCrawl episode={project.episode} title={project.title} paragraphs={story.crawl} />
        </div>
        <img src={project.image.src} alt={project.image.alt} width="960" height="540" className="mt-10 aspect-video w-full max-w-3xl rounded-2xl border border-border object-cover" />
      </ProjectHeader>

      <div className={`${container} grid gap-10 py-10 sm:py-14 lg:grid-cols-[15rem_1fr]`}>
        <nav aria-label="Chapters" className="hidden lg:block">
          <ol className="sticky top-24 space-y-1">
            {story.chapters.map((chapter, i) => (
              <li key={chapter.title}>
                <Link
                  to={{ hash: `#chapter-${i + 1}` }}
                  aria-current={i === active ? 'step' : undefined}
                  className={`block border-l-2 py-2 pl-4 ${i === active ? 'border-saber font-semibold' : 'border-border text-muted'}`}
                >
                  {i + 1}. {chapter.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl space-y-14">
          {story.highlight && (
            <aside aria-labelledby="why-title" className="rounded-2xl border-2 border-saber bg-surface p-6 shadow-[0_0_18px_var(--saber)] sm:p-8">
              <h2 id="why-title" className="font-display text-sm font-bold uppercase tracking-[0.25em] text-heading">
                {story.highlight.title}
              </h2>
              <p className="mt-3 text-xl font-semibold leading-relaxed sm:text-2xl">{story.highlight.text}</p>
              <p className="mt-3 text-muted">{story.highlight.detail}</p>
            </aside>
          )}

          {story.chapters.map((chapter, i) => (
            <section key={`${project.id}-${chapter.title}`} id={`chapter-${i + 1}`} data-chapter={i} aria-labelledby={`chapter-${i + 1}-title`}>
              <Reveal>
                <p aria-hidden="true" className="font-display text-5xl font-black text-border">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h2 id={`chapter-${i + 1}-title`} className="mt-1 font-display text-xl font-bold text-heading sm:text-2xl">
                  <span className="sr-only">Chapter {i + 1}: </span>
                  {chapter.title}
                </h2>
                {chapter.body.map((text) => (
                  <p key={text} className="mt-4 text-lg leading-relaxed text-muted">
                    {text}
                  </p>
                ))}
                {chapter.extra && (
                  <div className="mt-6">
                    <StoryExtra type={chapter.extra} story={story} />
                  </div>
                )}
              </Reveal>
            </section>
          ))}

          <div className="space-y-4 border-t border-border pt-10">
            <p className="font-display text-lg font-bold">Continue the journey</p>
            <div className="flex flex-wrap gap-3">
              <Link to={`/projects/${project.id}/docs`} className={primaryButton}>
                <FileText className="size-4" aria-hidden="true" /> Try the documentation
              </Link>
              {next !== project && (
                <Link to={`/projects/${next.id}`} className={secondaryButton}>
                  {next.episode} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              )}
            </div>
            <RepoActivity url={project.links.github} />
            <ProjectLinks project={project} />
            <DownloadButtons project={project} />
          </div>
        </div>
      </div>
    </>
  )
}

export default function ProjectStory() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)
  if (!project || !stories[id]) return <NotFound />
  return <Story key={id} project={project} story={stories[id]} />
}
