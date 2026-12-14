import { projects } from '../data/portfolio';
import ProjectItem from './projectsitem';

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2 id="projects-title">Systems I have built</h2>
          <p>
            A mix of production-oriented backend work, infrastructure experiments, AI systems, and
            low-level networking projects.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <ProjectItem project={project} key={project.repo} />
          ))}
        </div>
      </div>
    </section>
  );
}
