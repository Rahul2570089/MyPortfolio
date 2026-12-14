import { profile } from '../data/portfolio';
import photo from '../image-optimized.jpg';

const stats = [
  { value: '3+', label: 'Years building software' },
  { value: '6', label: 'Featured backend systems' },
  { value: 'Python · Go · Rust', label: 'Core engineering stack' },
];

export default function Aboutme() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="portrait-frame">
            <img src={photo} alt="Portrait of Rahul Shinde" />
            <span className="portrait-status" aria-hidden="true" />
          </div>
          <div className="portrait-caption">
            <strong>{profile.currentRole}</strong>
            <span>{profile.location}</span>
          </div>
        </div>

        <div className="about-content">
          <p className="eyebrow">About</p>
          <h2 id="about-title">Backend systems, DevOps, and applied AI.</h2>
          <p>{profile.summary}</p>
          <p>
            I care about the parts of software that are easy to ignore until production: clear service
            boundaries, reliable deployments, useful observability, and code that another engineer can
            operate confidently.
          </p>

          <div className="button-row">
            <a className="button button--primary" href={profile.links.github} target="_blank" rel="noreferrer">
              View GitHub
            </a>
            <a className="button button--secondary" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              Connect on LinkedIn
            </a>
            <a className="button button--ghost" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </div>

          <dl className="stats-grid">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
