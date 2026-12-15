import React from 'react';
import { PLATFORM_LINKS } from '../data/portfolioData';
import { ExternalLinkIcon, PlatformIcon } from './Icons';

const CodingProfilesSection = () => {
  return (
    <section id="profiles" className="section-block section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">04 / Profiles</span>
          <h2 className="section-title">Developer &amp; Problem-Solving Profiles</h2>
          <p className="section-subtitle">
            Verified links and snapshots across GitHub, LinkedIn, LeetCode, and HackerRank.
          </p>
        </div>

        <div className="profiles-grid">
          {PLATFORM_LINKS.map((platform) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noreferrer"
              className={`profile-card profile-${platform.id}`}
            >
              <div className="profile-card-head">
                <div className="profile-icon-wrap">
                  <PlatformIcon id={platform.id} size={22} />
                </div>
                <ExternalLinkIcon size={16} className="profile-ext-icon" />
              </div>

              <div className="profile-identity">
                <h3 className="profile-name">{platform.name}</h3>
                <span className="profile-handle">{platform.handle}</span>
              </div>

              <p className="profile-stat">{platform.stat}</p>
              <p className="profile-detail">{platform.detail}</p>

              {platform.breakdown && (
                <div className="lc-breakdown" aria-label="LeetCode difficulty distribution">
                  <div className="lc-bar">
                    <span
                      className="lc-easy"
                      style={{ width: `${(platform.breakdown.easy / platform.breakdown.total) * 100}%` }}
                    />
                    <span
                      className="lc-medium"
                      style={{ width: `${(platform.breakdown.medium / platform.breakdown.total) * 100}%` }}
                    />
                    <span
                      className="lc-hard"
                      style={{ width: `${(platform.breakdown.hard / platform.breakdown.total) * 100}%` }}
                    />
                  </div>
                  <div className="lc-legend">
                    <span>Easy {platform.breakdown.easy}</span>
                    <span>Med {platform.breakdown.medium}</span>
                    <span>Hard {platform.breakdown.hard}</span>
                  </div>
                </div>
              )}

              <div className="chip-row profile-badges">
                {platform.badges.map((badge) => (
                  <span key={badge} className="tech-chip">
                    {badge}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfilesSection;
