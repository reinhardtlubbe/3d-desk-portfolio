import { useState } from 'react'
import { certifications } from '../../data/content'
import AppIcon from '../AppIcon'

/** List of certifications; selecting one shows its certificate scan inside the window. */
export default function CertificationsPage() {
  const [selected, setSelected] = useState<number | null>(null)
  // Images that failed to load (file not added yet), so we can show a placeholder instead.
  const [missing, setMissing] = useState<Set<string>>(new Set())

  if (selected !== null) {
    const cert = certifications[selected]
    const hasImage = !missing.has(cert.image)
    const go = (delta: number) =>
      setSelected((selected + delta + certifications.length) % certifications.length)

    return (
      <article className="page cert-detail">
        <div className="cert-detail__bar">
          <button className="btn btn--small" onClick={() => setSelected(null)}>
            ← All certifications
          </button>
          <div className="cert-detail__nav">
            <button className="btn btn--small" onClick={() => go(-1)} aria-label="Previous certificate">
              ‹
            </button>
            <span className="muted">
              {selected + 1} / {certifications.length}
            </span>
            <button className="btn btn--small" onClick={() => go(1)} aria-label="Next certificate">
              ›
            </button>
          </div>
        </div>

        <h1 className="page-title cert-detail__title">{cert.name}</h1>
        <p className="page-subtitle">{cert.issuer}</p>
        {cert.detail && <p className="muted cert-detail__meta">{cert.detail}</p>}

        {hasImage ? (
          <figure className="cert-detail__figure">
            <img
              key={cert.image}
              src={cert.image}
              alt={`${cert.name} certificate issued by ${cert.issuer}`}
              onError={() => setMissing((m) => new Set(m).add(cert.image))}
            />
            <figcaption>
              <a className="text-link" href={cert.image} target="_blank" rel="noopener noreferrer">
                Open full size ↗
              </a>
            </figcaption>
          </figure>
        ) : (
          <div className="cert-detail__placeholder">
            <AppIcon name="award" />
            <p>Certificate image coming soon.</p>
          </div>
        )}
      </article>
    )
  }

  return (
    <article className="page">
      <h1 className="page-title">Certifications</h1>
      <p className="muted cert-hint">Select a certification to view the certificate.</p>
      <ul className="cert-list">
        {certifications.map((cert, i) => (
          <li key={cert.name}>
            <button className="card cert cert--button" onClick={() => setSelected(i)}>
              <span className="cert__icon">
                <AppIcon name="award" />
              </span>
              <span className="cert__text">
                <span className="card-title">{cert.name}</span>
                <span className="card-subtitle">{cert.issuer}</span>
              </span>
              <span className="cert__chevron" aria-hidden="true">
                ›
              </span>
            </button>
          </li>
        ))}
      </ul>
    </article>
  )
}
