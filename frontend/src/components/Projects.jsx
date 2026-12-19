import { useRef } from 'react'
import { ArrowUpRight, Github, X, SquareParking, BookOpen, MessagesSquare } from 'lucide-react'
import { projects, moreProjects } from '../data/projects'
import { Section, External } from './Common'
import ProjectArt from './ProjectArt'
import Pipeline from './Pipeline'

const otherIcons = [SquareParking, BookOpen, MessagesSquare]

function Links({ project }) {
  return <>
    <External href={project.repo} className="text-link" aria-label={project.name + ' on GitHub'}>
      <Github size={18} /> GitHub
    </External>
    {project.demo && <External href={project.demo} className="text-link" aria-label={'Live demo of ' + project.name}>
      Live demo <ArrowUpRight size={17} />
    </External>}
  </>
}

function Project({ project }) {
  const dialog = useRef(null)
  const { name, subtitle, summary, stack, art, problem, architecture, contribution } = project
  return (
    <article className={project.pipeline ? 'project frame with-pipeline' : 'project frame'} id={art}>
      {!project.pipeline && <ProjectArt art={art} />}
      <div className="project-copy">
        {project.status && <span className="project-status">{project.status}</span>}
        <h3>{name}</h3>
        {project.pipeline && <strong className="project-category">{subtitle}</strong>}
        <p>{summary}</p>
        <ul className="tags" aria-label="Technology stack">
          {stack.map(item => <li key={item}>{item}</li>)}
        </ul>
        <div className="actions">
          <button className="button small" aria-haspopup="dialog" aria-label={'View case study for ' + name}
            onClick={() => dialog.current.showModal()}>
            Case study <ArrowUpRight />
          </button>
          <Links project={project} />
        </div>
      </div>
      {project.pipeline && <Pipeline stages={project.pipeline} />}
      <dialog className="frame" ref={dialog} aria-labelledby={art + '-title'}
        onClick={e => { if (e.target === e.currentTarget) dialog.current.close() }}>
        <div>
          <div className="dialog-heading">
            <h3 id={art + '-title'}>{name}</h3>
            <button className="icon-button" onClick={() => dialog.current.close()} aria-label="Close case study"><X /></button>
          </div>
          <div className="details">
            <strong>{subtitle}</strong>
            {project.scope && <p className="project-scope">{project.scope}</p>}
            <h4>The problem</h4>
            <p>{problem}</p>
            {project.solution && <>
              <h4>Solution</h4>
              <p>{project.solution}</p>
            </>}
            {project.screenshot && (
              <External href={project.screenshot.src} className="screenshot-link" aria-label="View full-size screenshot in a new tab">
                <img className="project-shot" loading="lazy" {...project.screenshot} />
                <span className="text-link">View full-size screenshot <ArrowUpRight size={16} /></span>
              </External>
            )}
            <h4>{project.solution ? 'Key features & architecture' : 'Solution & architecture'}</h4>
            <ul>{architecture.map(point => <li key={point}>{point}</li>)}</ul>
            <h4>My contribution</h4>
            <p>{contribution}</p>
            <h4>Technology stack</h4>
            <p>{stack.join(' · ')}</p>
            <div className="actions"><Links project={project} /></div>
          </div>
        </div>
      </dialog>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Featured Projects">
      <div className="project-grid">
        {projects.map(project => <Project key={project.name} project={project} />)}
      </div>
      <h3 className="subhead">More Projects</h3>
      <div className="other-grid">
        {moreProjects.map((project, i) => {
          const Icon = otherIcons[i]
          return <article className="compact frame" key={project.name}>
            <Icon size={30} />
            <h4>{project.name}</h4>
            <p>{project.summary}</p>
            <div className="actions"><Links project={project} /></div>
          </article>
        })}
      </div>
    </Section>
  )
}
