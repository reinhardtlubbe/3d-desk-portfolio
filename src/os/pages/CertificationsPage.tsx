import { certifications } from '../../data/content'
import AppIcon from '../AppIcon'

export default function CertificationsPage() {
  return (
    <article className="page">
      <h1 className="page-title">Certifications</h1>
      <ul className="cert-list">
        {certifications.map((cert) => (
          <li key={cert.name} className="card cert">
            <span className="cert__icon">
              <AppIcon name="award" />
            </span>
            <div>
              <h2 className="card-title">{cert.name}</h2>
              <p className="card-subtitle">{cert.issuer}</p>
            </div>
          </li>
        ))}
      </ul>
    </article>
  )
}
