import { projects } from '../../data/content'

export default function ProjectsPage() {
  return (
    <article className="page">
      <h1 className="page-title">Projects</h1>
      {projects.map((project) => (
        <section key={project.name} className="card">
          <p className="label">{project.context}</p>
          <h2 className="card-title">{project.name}</h2>
          <p className="card-subtitle">{project.tagline}</p>
          <ul className="bullets">
            {project.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <ul className="chips" aria-label="Tech stack">
            {project.tech.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          {project.url && (
            <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">
              View repository →
            </a>
          )}
        </section>
      ))}
    </article>
  )
}
