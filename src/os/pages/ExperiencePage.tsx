import { experience } from '../../data/content'

export default function ExperiencePage() {
  return (
    <article className="page">
      <h1 className="page-title">Experience</h1>
      {experience.map((job) => (
        <section key={job.company} className="card">
          <div className="card-head">
            <div>
              <h2 className="card-title">{job.company}</h2>
              <p className="card-subtitle">{job.role}</p>
            </div>
            <span className="badge">{job.period}</span>
          </div>
          <ul className="bullets">
            {job.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          {job.url && (
            <a className="text-link" href={job.url} target="_blank" rel="noopener noreferrer">
              View results →
            </a>
          )}
        </section>
      ))}
    </article>
  )
}
