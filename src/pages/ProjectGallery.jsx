import { useParams } from 'react-router-dom'
import { projects } from '../data/portfolio.js'
import { galleries } from '../data/gallery.js'
import useTitle from '../hooks/useTitle.js'
import Gallery from '../components/Gallery.jsx'
import ProjectHeader from '../components/ProjectHeader.jsx'
import { DownloadButtons, ProjectLinks } from '../components/Projects.jsx'
import { container } from '../components/ui.jsx'
import NotFound from './NotFound.jsx'

function Page({ project, gallery }) {
  useTitle(`${project.title} screenshots`)
  return (
    <>
      <ProjectHeader project={project} kicker="Gallery">
        <p className="mt-4 max-w-2xl text-muted">{gallery.note}</p>
      </ProjectHeader>
      <div className={`${container} py-10 sm:py-14`}>
        <Gallery shots={gallery.shots} label={project.title} />
        <div className="mt-14 max-w-xl space-y-4 border-t border-border pt-10">
          <p className="font-display text-lg font-bold">Try the real thing</p>
          <ProjectLinks project={project} />
          <DownloadButtons project={project} />
        </div>
      </div>
    </>
  )
}

export default function ProjectGallery() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)
  if (!project || !galleries[id]) return <NotFound />
  return <Page key={id} project={project} gallery={galleries[id]} />
}
