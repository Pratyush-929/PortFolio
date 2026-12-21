import React, { useState, useEffect } from 'react';
import { Award, CheckCircle2, Calendar } from 'lucide-react';
import { initialCertifications } from '../data/portfolioData';

export default function Certifications() {
  const [certs, setCerts] = useState(initialCertifications);

  useEffect(() => {
    fetchCerts();
  }, []);

  const fetchCerts = async () => {
    try {
      const res = await fetch('/api/certs');
      if (!res.ok) return;
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setCerts(json.data);
      }
    } catch {
      // Offline / GitHub Pages static mode: already initialized with initialCertifications
    }
  };

  return (
    <section id="certs" className="section">
      <div className="container">

        {/* Header */}
        <div className="section-header">
          <div className="section-tag">
            <Award size={16} />
            <span>Certificates &amp; Workshops</span>
          </div>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            CTF participation and professional development certificates listed in my CVs.
          </p>
        </div>

        {/* Certs Grid */}
        <div className="grid-2">
          {certs.map((cert) => (
            <div key={cert.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                {/* Top Bar */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{
                      width: '10px', height: '10px',
                      borderRadius: '50%',
                      background: cert.badge_color || 'var(--accent-emerald)',
                      display: 'inline-block',
                      flexShrink: 0
                    }} />
                    <span className="font-mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      {cert.issuer}
                    </span>
                  </div>
                  <span className="badge badge-emerald">
                    <CheckCircle2 size={10} />
                    {cert.status}
                  </span>
                </div>

                {/* Title */}
                <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.75rem', lineHeight: 1.4 }}>
                  {cert.title}
                </h3>

                {/* Date */}
                <div className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.9rem' }}>
                  <Calendar size={14} style={{ color: 'var(--accent-emerald)' }} />
                  <span>{cert.issue_date}</span>
                </div>

                {/* Skill tags */}
                {cert.skills && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {cert.skills.split(',').map((skill, idx) => (
                      <span key={idx} className="tech-tag">{skill.trim()}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
