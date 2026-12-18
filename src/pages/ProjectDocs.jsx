import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/portfolio.js'
import { axisArchitecture, beanArchitecture, beanChecks, beanRoles, clinicArchitecture, clinicRoles, clinicScores } from '../data/docs.js'
import useTitle from '../hooks/useTitle.js'
import ProjectHeader from '../components/ProjectHeader.jsx'
import VisitSimulator from '../components/docs/VisitSimulator.jsx'
import QuizDemo from '../components/docs/QuizDemo.jsx'
import { ArchitectureMap, CheckList, Evaluation, RoleExplorer, ScoreCalculator } from '../components/docs/Blocks.jsx'
import { Levels } from '../components/StoryExtras.jsx'
import { DownloadButtons, ProjectLinks } from '../components/Projects.jsx'
import { container } from '../components/ui.jsx'
import NotFound from './NotFound.jsx'

// [anchor, heading, short explanation, content]
const manuals = {
  clinic: {
    intro: 'How the clinic system works. Every demo below runs on made-up data in your browser.',
    sections: [
      ['simulator', 'Walk through a clinic visit', 'Check a student in, dispense medicine and watch stock and messages change. Try asking for more tablets than a batch holds.', <VisitSimulator />],
      ['roles', 'Who uses it', 'Four portals, one record.', <RoleExplorer roles={clinicRoles} />],
      ['architecture', 'How it fits together', 'Select a part to see its job.', <ArchitectureMap nodes={clinicArchitecture} flow />],
      ['evaluation', 'How it scored', 'ISO 25010 results from our capstone study.', <Evaluation scores={clinicScores} />],
    ],
  },
  axis: {
    intro: 'How the game works, with a small web version you can play right here.',
    sections: [
      ['play', 'Play a sample round', 'Five questions with the same timer and scoring rules as the game. This is a web sample, not the Unity build.', <QuizDemo />],
      ['levels', 'Level map', 'Each continent unlocks the next.', <Levels />],
      ['scoring', 'Scoring calculator', 'Faster answers and longer streaks earn more.', <ScoreCalculator />],
      ['architecture', 'Inside the Unity project', 'Select a part to see its job.', <ArchitectureMap nodes={axisArchitecture} />],
    ],
  },
  beanbrew: {
    intro: 'How Bean & Brew works, from the owner’s console to the barista’s screen.',
    sections: [
      ['roles', 'Who uses it', 'Four modules, one shared database. Pick a role to see what it can do.', <RoleExplorer roles={beanRoles} />],
      ['architecture', 'How it fits together', 'Select a part to see its job.', <ArchitectureMap nodes={beanArchitecture} />],
      ['tests', 'What the tests checked', 'The database test suite ran on December 17, 2026 and passed 100 of 100 checks. It does not cover a live Supabase deployment or the payment gateway webhook.', <CheckList rows={beanChecks} />],
    ],
  },
}

function Docs({ project, manual }) {
  useTitle(`${project.title} documentation`)
  return (
    <>
      <ProjectHeader project={project} kicker="Documentation">
        <p className="mt-4 max-w-2xl text-lg text-muted">{manual.intro}</p>
        <nav aria-label="On this page" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {manual.sections.map(([anchor, heading]) => (
              <li key={anchor}>
                <Link to={{ hash: `#${anchor}` }} className="press inline-flex min-h-11 items-center rounded-full border border-control px-4 text-sm font-semibold hover:border-saber">
                  {heading}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </ProjectHeader>

      <div className={`${container} space-y-14 py-10 sm:py-14`}>
        {manual.sections.map(([anchor, heading, text, content]) => (
          <section key={anchor} id={anchor} aria-labelledby={`${anchor}-title`}>
            <h2 id={`${anchor}-title`} className="font-display text-xl font-bold text-heading sm:text-2xl">
              {heading}
            </h2>
            <p className="mb-6 mt-2 text-muted">{text}</p>
            {content}
          </section>
        ))}
        <div className="max-w-xl space-y-4 border-t border-border pt-10">
          <p className="font-display text-lg font-bold">Try the real thing</p>
          <ProjectLinks project={project} />
          <DownloadButtons project={project} />
        </div>
      </div>
    </>
  )
}

export default function ProjectDocs() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)
  if (!project || !manuals[id]) return <NotFound />
  return <Docs key={id} project={project} manual={manuals[id]} />
}
