import React, { useState } from 'react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { ExternalLinkIcon, GitHubIcon } from './Icons';

const LANGUAGE_COLORS = {
  Go: '#00ADD8',
  Python: '#3572A5',
  Rust: '#DEA584',
  Dart: '#00B4AB',
};

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="section-block">
      <div className="container">
        <div className="section-header projects-header-row">
          <div>
            <span className="section-kicker">03 / Selected Work</span>
            <h2 className="section-title">Engineering Projects</h2>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className={`project-card ${project.featured ? 'project-featured' : ''}`}
            >
              <div className="project-card-top">
                <div className="project-meta">
                  <span className="lang-pill">
                    <span
                      className="lang-dot"
                      style={{ backgroundColor: LANGUAGE_COLORS[project.language] || '#38bdf8' }}
                      aria-hidden="true"
                    />
                    {project.language}
                  </span>
                  <span className="project-year">{project.year}</span>
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="repo-icon-link"
                  aria-label={`View ${project.title} on GitHub`}
                  title="View Repository"
                >
                  <GitHubIcon size={18} />
                </a>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <div className="project-card-bottom">
                <div className="chip-row">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  <span>Source Code</span>
                  <ExternalLinkIcon size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
