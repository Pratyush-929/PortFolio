import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { profileInfo } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">

        {/* Header */}
        <div className="section-header">
          <div className="section-tag">
            <GraduationCap size={16} />
            <span>Academic Background</span>
          </div>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Academic qualifications listed in my CVs.
          </p>
        </div>

        {/* Timeline */}
        <div className="resume-timeline" style={{ maxWidth: '850px' }}>
          {profileInfo.education.map((item, idx) => (
            <div key={idx} className="card" style={{ marginBottom: '1.25rem', position: 'relative', paddingLeft: '1.75rem', borderLeft: '3px solid var(--accent-emerald)' }}>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)' }}>{item.degree}</h3>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)' }}>
                    {item.institution}
                  </div>
                </div>
                <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {item.period}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <MapPin size={14} style={{ color: 'var(--accent-emerald)' }} />
                  <span>{item.location}</span>
                </span>
                <span className="badge badge-emerald">{item.status}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
