import { codingProfiles, highlights } from '../data/portfolio';

const profileMarks = {
  github: 'GH',
  linkedin: 'in',
  leetcode: 'LC',
  hackerrank: 'HR',
};

export default function Achievements() {
  return (
    <section id="highlights" className="section" aria-labelledby="highlights-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Highlights</p>
          <h2 id="highlights-title">Credentials and coding profiles</h2>
          <p>Professional milestones and the places where my engineering work is public.</p>
        </div>

        <div className="highlights-layout">
          <div className="highlight-list card-surface">
            <h3>Selected highlights</h3>
            <ul>
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="profile-grid">
            {codingProfiles.map((profile) => (
              <a
                className="profile-card"
                href={profile.url}
                target="_blank"
                rel="noreferrer"
                key={profile.name}
              >
                <span className="profile-card__mark">{profileMarks[profile.icon]}</span>
                <span className="profile-card__copy">
                  <strong>{profile.name}</strong>
                  <span>{profile.username}</span>
                  <small>{profile.description}</small>
                </span>
                <span className="profile-card__arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
