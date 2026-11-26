import { education, experience, MODEL_LICENSE, modelCredits, profile } from '../../data/content'
import type { PageProps } from './types'
import Avatar from '../../ui/Avatar'

export default function AboutPage({ onOpenApp }: PageProps) {
  const study = education[0]
  const work = experience[0]

  return (
    <article className="page">
      <header className="about-hero">
        <Avatar className="about-avatar" />
        <div>
          <h1 className="page-title">{profile.name}</h1>
          <p className="page-subtitle">{profile.title}</p>
          <span className="badge badge--live">Open to work</span>
        </div>
      </header>

      <p className="page-lead">{profile.summary}</p>

      <dl className="facts">
        <div>
          <dt>Studying</dt>
          <dd>
            {study.qualification}, {study.institution} ({study.period})
          </dd>
        </div>
        <div>
          <dt>Industry exposure</dt>
          <dd>
            {work.company} ({work.period})
          </dd>
        </div>
      </dl>

      <div className="actions">
        <button className="btn btn--primary" onClick={() => onOpenApp('contact')}>
          Get in touch
        </button>
        <button className="btn" onClick={() => onOpenApp('projects')}>
          View projects
        </button>
        {profile.cvUrl && (
          <a className="btn" href={profile.cvUrl} download>
            Download CV
          </a>
        )}
        {profile.github && (
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        )}
      </div>

      <footer className="credits">
        <p className="label">3D model credits</p>
        <p>
          {modelCredits.map((c, i) => (
            <span key={c.source}>
              {i > 0 && ' · '}
              <a href={c.source} target="_blank" rel="noopener noreferrer">
                {c.title}
              </a>{' '}
              by{' '}
              <a href={c.authorUrl} target="_blank" rel="noopener noreferrer">
                {c.author}
              </a>
            </span>
          ))}
          . Licensed under{' '}
          <a href={MODEL_LICENSE.url} target="_blank" rel="noopener noreferrer">
            {MODEL_LICENSE.name}
          </a>
          ; resized and scaled for this scene.
        </p>
      </footer>
    </article>
  )
}
