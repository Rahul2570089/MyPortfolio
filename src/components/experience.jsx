import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section section--muted" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2 id="experience-title">Professional work</h2>
          <p>Roles where I have owned backend systems, infrastructure automation, and product engineering work.</p>
        </div>

        <div className="timeline">
          {experience.map((job) => (
            <article className="timeline-card" key={`${job.company}-${job.period}`}>
              <div className="timeline-card__top">
                <div>
                  <h3>{job.role}</h3>
                  <p className="timeline-company">{job.company}</p>
                </div>
                <div className="timeline-meta">
                  <span>{job.period}</span>
                  <span>{job.location}</span>
                </div>
              </div>
              <ul>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="chip-row">
                {job.skills.map((skill) => (
                  <span className="chip" key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
