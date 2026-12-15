import React from 'react';
import { PLATFORM_LINKS, PROFILE } from '../data/portfolioData';
import { PlatformIcon } from './Icons';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="brand-monogram small">{PROFILE.initials}</span>
          <span className="footer-copy">
            © {year} {PROFILE.name} · {PROFILE.role} @ {PROFILE.company}
          </span>
        </div>

        <div className="footer-links" aria-label="Social links">
          {PLATFORM_LINKS.map((platform) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noreferrer"
              className="footer-icon-link"
              aria-label={platform.name}
              title={platform.name}
            >
              <PlatformIcon id={platform.id} size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
