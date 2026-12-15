import React from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

const SkillsSection = () => {
  return (
    <section id="skills" className="section-block section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">02 / Technical Stack</span>
          <h2 className="section-title">Tools &amp; Technologies</h2>
          <p className="section-subtitle">
            Core languages, distributed systems primitives, cloud/AI tooling, and observability across production work and personal builds.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="skill-card">
              <h3 className="skill-group-title">{group.title}</h3>
              <div className="skill-pills">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
