import { profile } from '../data/portfolio';

export default function Contactme() {
  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="container contact-panel">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Let's build reliable systems together.</h2>
          <p>
            I am interested in backend engineering, platform work, DevOps, and applied AI projects
            where correctness, scale, and operability matter.
          </p>
        </div>

        <div className="contact-actions">
          <a className="button button--primary" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="button-row">
            <a className="button button--secondary" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="button button--secondary" href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="button button--ghost" href={profile.links.leetcode} target="_blank" rel="noreferrer">
              LeetCode
            </a>
            <a className="button button--ghost" href={profile.links.hackerrank} target="_blank" rel="noreferrer">
              HackerRank
            </a>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="container footer__inner">
          <span>© {new Date().getFullYear()} Rahul Shinde</span>
          <span>Backend · DevOps · Cloud-Native Systems</span>
        </div>
      </footer>
    </section>
  );
}
