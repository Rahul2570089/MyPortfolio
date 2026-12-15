import React from 'react';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-block">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">01 / Career &amp; Education</span>
          <h2 className="section-title">Experience &amp; Background</h2>
        </div>

        <div className="experience-layout">
          <div className="timeline-column">
            <h3 className="column-heading">Work Experience</h3>
            <div className="timeline-list">
              {EXPERIENCE.map((item) => (
                <article key={`${item.company}-${item.period}`} className="timeline-card">
                  <div className="timeline-top">
                    <div>
                      <h4 className="timeline-role">{item.role}</h4>
                      <p className="timeline-org">
                        {item.company} <span className="muted-dot">·</span> {item.location}
                      </p>
                    </div>
                    <span className={`period-badge ${item.current ? 'period-current' : ''}`}>
                      {item.period}
                    </span>
                  </div>
                  <p className="timeline-summary">{item.summary}</p>
                  <div className="chip-row">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tech-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="timeline-column">
            <h3 className="column-heading">Education</h3>
            <div className="timeline-list">
              {EDUCATION.map((edu) => (
                <article key={edu.institution} className="timeline-card">
                  <div className="timeline-top">
                    <div>
                      <h4 className="timeline-role">{edu.degree}</h4>
                      <p className="timeline-org">
                        {edu.institution} <span className="muted-dot">·</span> {edu.location}
                      </p>
                    </div>
                    <span className="period-badge">{edu.period}</span>
                  </div>
                  <ul className="edu-list">
                    {edu.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
