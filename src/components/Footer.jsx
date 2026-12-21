import React from 'react';
import { Shield, Cpu, Mail } from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from './SocialIcons';
import { profileInfo } from '../data/portfolioData';

export default function Footer({ onOpenAdmin }) {
  return (
    <footer className="footer">
      <div className="container">

        {/* Top row: brand + socials */}
        <div className="footer-top">

          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
            <div className="brand-logo-icon">
              <Shield size={20} />
            </div>
            <div>
              <div className="footer-brand-name">
                {profileInfo.name} <span style={{ color: 'var(--accent-emerald)' }}>//</span> Cybersecurity
              </div>
              <div className="footer-tagline">
                {profileInfo.location} · Softwarica College of IT and E-commerce
              </div>
              <div className="footer-tagline" style={{ marginTop: '0.2rem' }}>
                BSc (Hons) Ethical Hacking and Cybersecurity (2024–2027)
              </div>
            </div>
          </div>

          {/* Social links (from CVs) */}
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.6rem',
              fontWeight: 700
            }}>
              Links
            </div>
            <div className="footer-social">
              <a href={profileInfo.githubUrl}
                target="_blank" rel="noopener noreferrer"
                className="social-btn github" title="GitHub">
                <GitHubIcon size={15} />
              </a>
              <a href={profileInfo.linkedinUrl}
                target="_blank" rel="noopener noreferrer"
                className="social-btn linkedin" title="LinkedIn">
                <LinkedInIcon size={15} />
              </a>
              <a href={`mailto:${profileInfo.email}`}
                className="social-btn" title="Email">
                <Mail size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom row: copyright + admin */}
        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} {profileInfo.name} · All rights reserved
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a href={`mailto:${profileInfo.email}`}
              style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>
              {profileInfo.email}
            </a>
            <button
              onClick={onOpenAdmin}
              className="btn btn-secondary"
              style={{ fontSize: '0.75rem', padding: '0.3rem 0.75rem' }}
            >
              <Cpu size={13} style={{ color: 'var(--accent-emerald)' }} />
              <span>Admin Vault</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
