import Navbar from './components/Navbar';
import Aboutme from './components/Aboutme';
import Experience from './components/experience';
import Projects from './components/projects';
import Skills from './components/skills';
import Achievements from './components/achievements';
import Education from './components/education';
import Contactme from './components/contactme';
import { profile } from './data/portfolio';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow eyebrow--light">Software Engineer · Crest Data</p>
              <h1>
                Rahul <span>Shinde</span>
              </h1>
              <p className="hero-role">{profile.role}</p>
              <p className="hero-summary">{profile.heroSummary}</p>

              <div className="button-row">
                <a className="button button--primary" href="#projects">
                  Explore projects
                </a>
                <a className="button button--secondary" href={profile.links.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a className="button button--ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </div>

              <ul className="hero-meta" aria-label="Profile highlights">
                <li>{profile.location}</li>
                <li>Python · Go · Rust</li>
                <li>3+ years experience</li>
              </ul>
            </div>

            <div className="hero-panel" aria-hidden="true">
              <div className="code-window">
                <div className="code-window__bar">
                  <span /><span /><span />
                  <code>rahul@portfolio: ~/systems</code>
                </div>
                <div className="code-window__body">
                  <div className="code-line"><span className="code-keyword">const</span> engineer = {'{'} name: <span className="code-string">'Rahul'</span>, focus: <span className="code-string">'backend'</span> {'}'};</div>
                  <div className="code-line"><span className="code-keyword">await</span> engineer.<span className="code-function">build</span>({'{'} api: <span className="code-string">'Go'</span>, infra: <span className="code-string">'Kubernetes'</span>, ai: <span className="code-string">true</span> {'}'});</div>
                  <div className="code-line code-line--muted">// reliable systems, observable by default</div>
                  <div className="code-line"><span className="code-keyword">return</span> engineer.<span className="code-function">ship</span>();</div>
                </div>
              </div>

              <div className="hero-card hero-card--one">
                <span>FastAPI</span>
                <strong>API services</strong>
              </div>
              <div className="hero-card hero-card--two">
                <span>Kubernetes</span>
                <strong>Cloud deployments</strong>
              </div>
              <div className="hero-card hero-card--three">
                <span>Temporal</span>
                <strong>Workflow automation</strong>
              </div>
            </div>
          </div>
        </section>

        <Aboutme />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Education />
        <Contactme />
      </main>
    </div>
  );
}
