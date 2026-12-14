import { skillGroups } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section section--muted" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Capabilities</p>
          <h2 id="skills-title">What I work with</h2>
          <p>Tools and technologies I use to design, build, deploy, and operate software systems.</p>
        </div>

        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="chip-row">
                {group.items.map((item) => (
                  <span className="chip" key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
