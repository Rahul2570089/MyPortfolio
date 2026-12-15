import React from 'react';
import { PLATFORM_LINKS, PROFILE } from '../data/portfolioData';
import profilePhoto from '../image.jpg';
import { MailIcon, MapPinIcon, PlatformIcon } from './Icons';

const Hero = () => {
  return (
    <section id="about" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>
                {PROFILE.role} @ {PROFILE.company}
              </span>
              <span className="status-sep">·</span>
              <span className="status-loc">
                <MapPinIcon size={13} />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="accent-gradient">{PROFILE.name}</span>.
              <br />
              {PROFILE.headline}
            </h1>

            <p className="hero-bio">{PROFILE.bio}</p>

            <div className="hero-cta-row">
              <a href="#projects" className="btn-primary-modern">
                Explore Projects
              </a>
              <a href={`mailto:${PROFILE.email}`} className="btn-secondary-modern">
                <MailIcon size={17} />
                <span>{PROFILE.email}</span>
              </a>
            </div>

            <div className="hero-platforms" aria-label="Coding and professional profiles">
              {PLATFORM_LINKS.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noreferrer"
                  className="platform-chip"
                >
                  <PlatformIcon id={platform.id} size={16} />
                  <span>{platform.name}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="avatar-frame">
              <img
                src={profilePhoto}
                alt={PROFILE.name}
                className="avatar-img"
              />
              <div className="avatar-badge">
                <span className="mono-label">SYS // SWE</span>
                <span className="avatar-badge-sub">Go · Python · Rust</span>
              </div>
            </div>
          </div>
        </div>

        <div className="metrics-strip">
          {PROFILE.highlights.map((item) => (
            <div key={item.label} className="metric-card">
              <span className="metric-label">{item.label}</span>
              <strong className="metric-value">{item.value}</strong>
              <span className="metric-detail">{item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
