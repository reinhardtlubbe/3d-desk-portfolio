import { education } from '../../data/content'

export default function EducationPage() {
  return (
    <article className="page">
      <h1 className="page-title">Education</h1>
      <ol className="timeline">
        {education.map((item) => (
          <li key={item.institution} className="timeline__item">
            <span className="timeline__period">{item.period}</span>
            <h2 className="card-title">{item.institution}</h2>
            <p className="card-subtitle">{item.qualification}</p>
            {item.details.length > 0 && (
              <>
                <p className="label">Relevant areas of study</p>
                <ul className="chips">
                  {item.details.map((d) => (
                    <li key={d} className="chip">
                      {d}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </li>
        ))}
      </ol>
    </article>
  )
}
