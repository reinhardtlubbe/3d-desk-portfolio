import { skills } from '../../data/content'

export default function SkillsPage() {
  return (
    <article className="page">
      <h1 className="page-title">Skills</h1>
      <div className="skill-groups">
        {skills.map((group) => (
          <section key={group.label} className="card">
            <h2 className="label">{group.label}</h2>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item} className="chip chip--strong">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  )
}
