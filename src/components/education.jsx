import { education } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="section section--muted" aria-labelledby="education-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Education</p>
          <h2 id="education-title">Academic background</h2>
        </div>

        <div className="education-grid">
          {education.map((item) => (
            <article className="education-card card-surface" key={item.school}>
              <div className="education-card__icon" aria-hidden="true">ED</div>
              <div>
                <h3>{item.degree}</h3>
                <p className="education-school">{item.school}</p>
                <p className="education-meta">{item.period} · {item.location}</p>
                <p>{item.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
