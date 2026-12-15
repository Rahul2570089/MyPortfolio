import React, { useState } from 'react';
import { PROFILE, PLATFORM_LINKS } from '../data/portfolioData';
import { CloseIcon, MenuIcon, PlatformIcon } from './Icons';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#profiles', label: 'Profiles' },
  { href: '#contact', label: 'Contact' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const quickPlatforms = PLATFORM_LINKS.filter((p) => p.id === 'github' || p.id === 'linkedin');

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#about" className="brand-link" aria-label={PROFILE.name}>
          <span className="brand-monogram">{PROFILE.initials}</span>
          <span className="brand-name">{PROFILE.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link-item">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          {quickPlatforms.map((platform) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label={platform.name}
              title={platform.name}
            >
              <PlatformIcon id={platform.id} size={18} />
            </a>
          ))}
          <a href="#contact" className="btn-nav-cta">
            Let&apos;s Talk
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
