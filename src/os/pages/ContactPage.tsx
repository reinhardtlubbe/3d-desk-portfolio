import { useState } from 'react'
import { profile, referencesNote } from '../../data/content'
import AppIcon from '../AppIcon'

export default function ContactPage() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard can be unavailable (permissions, insecure context); the mailto link still works.
    }
  }

  return (
    <article className="page">
      <h1 className="page-title">Contact</h1>
      <p className="page-lead">
        I'm currently open to software engineering opportunities. The quickest way to reach me is by email.
      </p>

      <ul className="contact-list">
        <li className="card contact-row">
          <span className="contact-row__icon">
            <AppIcon name="mail" />
          </span>
          <div className="contact-row__text">
            <span className="label">Email</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <button className="btn btn--small" onClick={copyEmail}>
            {copied ? 'Copied ✓' : 'Copy'}
          </button>
        </li>

        {profile.phone && (
          <li className="card contact-row">
            <span className="contact-row__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
            </span>
            <div className="contact-row__text">
              <span className="label">Phone</span>
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            </div>
          </li>
        )}

        {profile.github && (
          <li className="card contact-row">
            <span className="contact-row__icon">
              <AppIcon name="code" />
            </span>
            <div className="contact-row__text">
              <span className="label">GitHub</span>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                {profile.github.replace(/^https?:\/\//, '')}
              </a>
            </div>
          </li>
        )}
      </ul>

      {profile.cvUrl && (
        <div className="actions contact-cv">
          <a className="btn btn--primary" href={profile.cvUrl} download>
            Download CV (PDF)
          </a>
        </div>
      )}

      <p className="muted">{referencesNote}</p>
    </article>
  )
}
