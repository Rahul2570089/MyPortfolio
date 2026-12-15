import React from 'react';
import { CONTACT_FORM_ACTION, PLATFORM_LINKS, PROFILE } from '../data/portfolioData';
import { ExternalLinkIcon, MailIcon, MapPinIcon, PlatformIcon } from './Icons';

const ContactSection = () => {
  return (
    <section id="contact" className="section-block">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">05 / Get In Touch</span>
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">
            Open to engineering discussions, backend/systems architecture collaborations, and interesting technical problems.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <h3 className="contact-card-title">Direct Channels</h3>
            <p className="contact-card-desc">
              The fastest way to reach me is via email or LinkedIn. You can also explore my repositories and problem-solving history below.
            </p>

            <div className="contact-meta-list">
              <a href={`mailto:${PROFILE.email}`} className="contact-meta-item">
                <MailIcon size={18} />
                <span>{PROFILE.email}</span>
              </a>
              <div className="contact-meta-item">
                <MapPinIcon size={18} />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="contact-links-grid">
              {PLATFORM_LINKS.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-platform-link"
                >
                  <span className="contact-platform-left">
                    <PlatformIcon id={platform.id} size={17} />
                    <span>{platform.name}</span>
                  </span>
                  <ExternalLinkIcon size={14} />
                </a>
              ))}
            </div>
          </div>

          <form action={CONTACT_FORM_ACTION} method="POST" className="contact-form-card">
            <h3 className="contact-card-title">Send a Message</h3>
            <input type="hidden" name="_subject" value="New message from Portfolio" />

            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className="form-input"
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="text"
                rows={4}
                className="form-input form-textarea"
                placeholder="Tell me what you'd like to discuss..."
                required
              />
            </div>

            <button type="submit" className="btn-primary-modern form-submit-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
