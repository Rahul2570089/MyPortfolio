export default function ProjectItem({ project }) {
  const repoName = project.repo.split('/').pop();

  return (
    <article className={`project-card project-card--${project.accent}`}>
      <div className="project-card__bar">
        <span /><span /><span />
        <code>github.com/Rahul2570089/{repoName}</code>
      </div>

      <div className="project-card__body">
        <div className="project-card__heading">
          <div>
            <h3>{project.title}</h3>
            <p>{project.subtitle}</p>
          </div>
          <span className="project-card__glyph" aria-hidden="true">
            {project.title
              .split(' ')
              .map((word) => word[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()}
          </span>
        </div>

        <p className="project-card__description">{project.description}</p>

        <ul className="project-card__highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <div className="chip-row project-card__stack">
          {project.stack.map((item) => (
            <span className="chip chip--small" key={item}>{item}</span>
          ))}
        </div>
      </div>

      <a className="project-card__link" href={project.repo} target="_blank" rel="noreferrer">
        View repository <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
