import { projects } from '../../data/content'
import { DIAGRAMS } from '../diagrams'

export default function ProjectsPage() {
  return (
    <article className="page">
      <h1 className="page-title">Projects</h1>
      {projects.map((project) => (
        <section key={project.name} className="card project">
          <p className="label">{project.context}</p>
          <h2 className="card-title">{project.name}</h2>
          <p className="card-subtitle">{project.tagline}</p>

          {project.summary && <p className="project__summary">{project.summary}</p>}

          {project.stats && (
            <dl className="stats">
              {project.stats.map((s) => (
                <div key={s.label} className="stat">
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <ul className="bullets">
            {project.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>

          {project.sections && (
            <details className="project__more">
              <summary>More details</summary>
              {project.sections.map((section) => {
                const Diagram = section.diagram ? DIAGRAMS[section.diagram] : null
                return (
                  <div key={section.title} className="project__section">
                    <h3>{section.title}</h3>
                    {Diagram && (
                      <div className="diagram">
                        <Diagram />
                      </div>
                    )}
                    {section.items.length > 0 && (
                      <ul className="bullets">
                        {section.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )
              })}
            </details>
          )}

          <ul className="chips" aria-label="Tech stack">
            {project.tech.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>

          {(project.url || project.liveUrl) && (
            <div className="project__links">
              {project.liveUrl && (
                <a className="text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live site →
                </a>
              )}
              {project.url && (
                <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">
                  View repository →
                </a>
              )}
            </div>
          )}
        </section>
      ))}
    </article>
  )
}
