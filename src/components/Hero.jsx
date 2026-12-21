import React from 'react';
import { MapPin, GraduationCap, ArrowRight, FileText, Terminal, ShieldCheck } from 'lucide-react';
import { profileInfo } from '../data/portfolioData';

export default function Hero({ stats }) {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">

          {/* ── Left Column ────────────────────────────────── */}
          <div style={{ animation: 'fadeInUp 0.6s ease both' }}>

            {/* Status badges */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
              <span className="badge badge-emerald">
                <span className="pulse-dot" />
                {profileInfo.headlineRole}
              </span>
              <span className="badge badge-cyan">
                <MapPin size={11} />
                Kalanki, Kathmandu
              </span>
            </div>

            {/* Headline */}
            <h1 className="hero-title">
              Hello, I'm<br />
              <span className="highlight">{profileInfo.name}</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-desc">
              {profileInfo.summarySoc}
            </p>

            {/* Quick info list */}
            <ul className="hero-meta-list">
              <li>
                <GraduationCap size={16} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
                BSc (Hons) Ethical Hacking and Cybersecurity — Softwarica College (2024–2027)
              </li>
              <li>
                <ShieldCheck size={16} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
                Python · Linux (Kali) · TCP/IP · Wireshark · Nmap · Burp Suite
              </li>
            </ul>

            {/* CTA buttons */}
            <div className="hero-btns">
              <a href="#projects" className="btn btn-primary">
                <span>View Projects</span>
                <ArrowRight size={15} />
              </a>
              <a href="#resume" className="btn btn-secondary">
                <FileText size={15} style={{ color: 'var(--accent-emerald)' }} />
                <span>View Both CVs</span>
              </a>
              <a href="#terminal" className="btn btn-outline font-mono">
                <Terminal size={15} />
                <span>CLI Profile</span>
              </a>
            </div>

            {/* Stats */}
            <div className="hero-stats-row">
              <div className="stat-item">
                <span className="stat-value">{stats?.projects_count ?? 5}</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{stats?.certifications_count ?? 2}</span>
                <span className="stat-label">Certificates</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">2024–27</span>
                <span className="stat-label">BSc (Hons)</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">SOC</span>
                <span className="stat-label">Intern Target</span>
              </div>
            </div>
          </div>

          {/* ── Right Column — Terminal ───────────────────── */}
          <div style={{ animation: 'fadeInUp 0.6s 0.15s ease both' }}>
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot dot-red" />
                  <span className="dot dot-yellow" />
                  <span className="dot dot-green" />
                </div>
                <span className="font-mono" style={{ fontSize: '0.72rem', color: '#8b949e' }}>
                  pratyush@kali:~ — zsh
                </span>
              </div>

              <div className="terminal-body">
                <div style={{ color: '#6e7681', marginBottom: '1rem' }}>
                  # {profileInfo.name} · Profile Summary
                </div>

                <TermLine label="[+] Role" value="SOC / Blue Team Intern" color="#10b981" />
                <TermLine label="[+] Degree" value="BSc (Hons) Ethical Hacking" color="#38bdf8" />
                <TermLine label="    └─ College" value="Softwarica College, Dillibazar" color="#38bdf8" />
                <TermLine label="[+] Location" value="Kalanki, Kathmandu" color="#a855f7" />
                <TermLine label="[+] Email" value="spratyush929@gmail.com" color="#c9d1d9" />
                <TermLine label="[+] GitHub" value="github.com/Pratyush-929" color="#10b981" />

                <div style={{
                  margin: '1rem 0',
                  padding: '0.75rem',
                  background: '#161e2e',
                  borderRadius: '8px',
                  border: '1px solid #1f2d47',
                  fontSize: '0.78rem'
                }}>
                  <div style={{ color: '#f59e0b', fontWeight: 700, marginBottom: '0.25rem' }}>
                    Featured Project:
                  </div>
                  <div style={{ color: '#c9d1d9' }}>
                    S-DIDS — Encrypted Distributed Intrusion Detection System
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingTop: '0.25rem' }}>
                  <span style={{ color: '#10b981', fontWeight: 700 }}>$</span>
                  <span style={{ color: '#c9d1d9' }}>seeking SOC / Blue Team internship...</span>
                  <span style={{
                    width: '7px', height: '15px',
                    background: '#10b981',
                    display: 'inline-block',
                    animation: 'blink 1s step-end infinite'
                  }} />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function TermLine({ label, value, color }) {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
      <span style={{ color: '#8b949e', minWidth: '130px' }}>{label}:</span>
      <span style={{ color, fontWeight: 600 }}>{value}</span>
    </div>
  );
}
