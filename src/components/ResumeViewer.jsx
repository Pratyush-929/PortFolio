import React, { useState, useEffect } from 'react';
import { FileText, Printer, Copy, Check, Shield, Layers } from 'lucide-react';
import { initialResume } from '../data/portfolioData';

export default function ResumeViewer() {
  const [resumeData, setResumeData] = useState(initialResume);
  const [activeCv, setActiveCv] = useState('soc');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchResume();
  }, []);

  const fetchResume = async () => {
    try {
      const res = await fetch('/api/resume');
      if (!res.ok) return;
      const json = await res.json();
      if (json.success && json.data) {
        setResumeData(json.data);
      }
    } catch {
      // Offline / GitHub Pages static mode: already initialized with initialResume
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const { profile, skills, education, certifications, projects_soc, projects_general } = resumeData;
  const isSoc = activeCv === 'soc';
  const activeSummary = isSoc ? profile.summary_soc : profile.summary_general;
  const activeProjects = isSoc ? projects_soc : projects_general;
  const activeSkills = isSoc ? skills.soc : skills.general;

  const handleCopyMarkdown = () => {
    const title = isSoc
      ? `${profile.name} — SOC / Blue Team Intern CV`
      : `${profile.name} — General Cybersecurity & Development CV`;

    let md = `# ${title}\n`;
    md += `${profile.location} | ${profile.email} | GitHub: github.com/${profile.github} | LinkedIn: ${profile.linkedin}\n\n`;
    md += `## Summary\n${activeSummary}\n\n`;
    md += `## Technical Skills\n`;
    activeSkills.forEach((group) => {
      md += `- **${group.label}:** ${group.items.join(', ')}\n`;
    });
    md += `\n## Projects\n`;
    activeProjects.forEach((proj) => {
      md += `### ${proj.title}\n`;
      proj.bullets.forEach((b) => (md += `- ${b}\n`));
      md += `*Technologies: ${proj.technologies}*\n\n`;
    });
    md += `## Education\n`;
    education.forEach((edu) => {
      md += `- **${edu.degree}** (${edu.period}) — ${edu.institution}, ${edu.location}\n`;
    });
    md += `\n## Certifications\n`;
    certifications.forEach((cert) => {
      md += `- **${cert.name}** | ${cert.date}\n`;
    });

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="resume" className="section section-alt">
      <div className="container">

        {/* Top Header & Actions Bar */}
        <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '1.5rem', gap: '1rem' }}>
          <div>
            <div className="section-tag">
              <FileText size={16} />
              <span>Official CVs</span>
            </div>
            <h2 className="section-title">Curriculum Vitae</h2>
            <p className="section-subtitle">
              Switch between both versions of my CV — tailored for SOC / Blue Team internships and general cybersecurity &amp; development roles.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button onClick={handleCopyMarkdown} className="btn btn-secondary">
              {copied ? <Check size={16} style={{ color: 'var(--accent-emerald)' }} /> : <Copy size={16} />}
              <span>{copied ? 'Copied MD' : 'Copy MD'}</span>
            </button>

            <button onClick={handlePrint} className="btn btn-primary">
              <Printer size={16} />
              <span>Export PDF / Print</span>
            </button>
          </div>
        </div>

        {/* Dual-CV Switcher */}
        <div className="no-print" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          <button
            onClick={() => setActiveCv('soc')}
            className={isSoc ? 'btn btn-primary' : 'btn btn-secondary'}
          >
            <Shield size={15} />
            <span>SOC / Blue Team Intern CV</span>
          </button>
          <button
            onClick={() => setActiveCv('general')}
            className={!isSoc ? 'btn btn-primary' : 'btn btn-secondary'}
          >
            <Layers size={15} />
            <span>General Cybersecurity &amp; Dev CV</span>
          </button>
        </div>

        {/* Clean Printable CV Document */}
        <div className="cv-document">

          {/* Top Header */}
          <div style={{
            padding: '2rem 2.25rem 1.5rem',
            borderBottom: '2px solid #0f3b66',
            background: '#ffffff',
            color: '#0f172a',
          }}>
            <h1 style={{
              fontSize: '2rem',
              fontWeight: 800,
              color: '#0f2f57',
              lineHeight: 1.2,
              marginBottom: '0.25rem',
            }}>
              {profile.name}
            </h1>
            {isSoc && (
              <div style={{
                fontSize: '0.88rem',
                fontWeight: 700,
                color: '#1d4ed8',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                marginBottom: '0.6rem',
              }}>
                {profile.role}
              </div>
            )}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.4rem 0.9rem',
              fontSize: '0.83rem',
              color: '#475569',
            }}>
              <span>{profile.location}</span>
              <span>|</span>
              <a href={`mailto:${profile.email}`} style={{ color: '#1d4ed8', fontWeight: 500 }}>
                {profile.email}
              </a>
              <span>|</span>
              <a href={profile.github_url} target="_blank" rel="noopener noreferrer" style={{ color: '#1d4ed8', fontWeight: 500 }}>
                github.com/{profile.github}
              </a>
              <span>|</span>
              <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" style={{ color: '#1d4ed8', fontWeight: 500 }}>
                {profile.linkedin}
              </a>
            </div>
          </div>

          {/* CV Body */}
          <div className="cv-main-content" style={{ padding: '1.75rem 2.25rem 2.25rem' }}>

            {/* Professional Summary */}
            <div className="cv-main-section">
              <div className="cv-main-title" style={{ borderBottomColor: '#1d4ed8' }}>
                {isSoc ? 'Professional Summary' : 'Profile Summary'}
              </div>
              <p style={{ fontSize: '0.9rem', lineHeight: 1.65, color: '#334155' }}>
                {activeSummary}
              </p>
            </div>

            {/* Technical Skills */}
            <div className="cv-main-section">
              <div className="cv-main-title" style={{ borderBottomColor: '#1d4ed8' }}>
                {isSoc ? 'Technical Skills' : 'Skills'}
              </div>
              {isSoc ? (
                <div style={{ border: '1px solid #e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
                  {activeSkills.map((group, idx) => (
                    <div
                      key={group.label}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'minmax(160px, 220px) 1fr',
                        borderBottom: idx === activeSkills.length - 1 ? 'none' : '1px solid #e2e8f0',
                        fontSize: '0.86rem',
                      }}
                    >
                      <div style={{
                        padding: '0.7rem 0.9rem',
                        fontWeight: 700,
                        color: '#0f2f57',
                        background: '#f8fafc',
                        borderRight: '1px solid #e2e8f0',
                      }}>
                        {group.label}
                      </div>
                      <div style={{ padding: '0.7rem 0.9rem', color: '#334155' }}>
                        {group.items.join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem', color: '#334155' }}>
                  {activeSkills.map((group) => (
                    <div key={group.label}>
                      <strong style={{ color: '#0f2f57' }}>{group.label}:</strong> {group.items.join(', ')}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Projects */}
            <div className="cv-main-section">
              <div className="cv-main-title" style={{ borderBottomColor: '#1d4ed8' }}>
                {isSoc ? 'Selected Projects' : 'Projects'}
              </div>
              {activeProjects.map((proj) => (
                <div key={proj.title} className="cv-item-box">
                  <div className="cv-item-title" style={{ color: '#0f172a', marginBottom: '0.35rem' }}>
                    {proj.title}
                  </div>
                  <ul style={{
                    paddingLeft: '1.2rem',
                    fontSize: '0.85rem',
                    color: '#334155',
                    lineHeight: 1.6,
                    marginBottom: '0.35rem',
                  }}>
                    {proj.bullets.map((bullet, idx) => (
                      <li key={idx} style={{ marginBottom: '0.2rem' }}>{bullet}</li>
                    ))}
                  </ul>
                  <div style={{ fontSize: '0.82rem', color: '#475569', fontStyle: 'italic' }}>
                    <strong style={{ fontStyle: 'normal', color: '#0f2f57' }}>Technologies:</strong> {proj.technologies}
                  </div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="cv-main-section">
              <div className="cv-main-title" style={{ borderBottomColor: '#1d4ed8' }}>
                Education
              </div>
              {education.map((edu, idx) => (
                <div key={idx} className="cv-item-box" style={{ paddingBottom: '0.85rem', marginBottom: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div className="cv-item-title">{edu.degree}</div>
                    <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: '#64748b', fontWeight: 600 }}>
                      {edu.period}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#475569', marginTop: '0.15rem' }}>
                    {edu.institution}, {edu.location}
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div>
              <div className="cv-main-title" style={{ borderBottomColor: '#1d4ed8' }}>
                Certifications
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.88rem', color: '#334155' }}>
                {certifications.map((cert) => (
                  <div key={cert.name}>
                    <strong style={{ color: '#0f172a' }}>{cert.name}</strong>
                    <span style={{ color: '#64748b' }}> | {cert.date}</span>
                  </div>
                ))}
              </div>
            </div>

            {isSoc && (
              <div style={{ marginTop: '1.75rem', textAlign: 'right', fontSize: '0.76rem', color: '#64748b' }}>
                {profile.footer_tag}
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
