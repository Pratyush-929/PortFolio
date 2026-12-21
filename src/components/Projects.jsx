import React, { useState, useEffect } from 'react';
import { Terminal, ExternalLink } from 'lucide-react';
import { initialProjects } from '../data/portfolioData';

export default function Projects() {
  const [projects, setProjects] = useState(initialProjects);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      if (!res.ok) return;
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setProjects(json.data);
      }
    } catch {
      // Offline / GitHub Pages static mode: already initialized with initialProjects
    }
  };

  const securityCategories = ['Defensive Security', 'Network Reconnaissance', 'Vulnerability Research'];
  const filteredProjects = projects.filter((proj) => {
    if (filter === 'SECURITY') return securityCategories.includes(proj.category);
    if (filter === 'WEB') return !securityCategories.includes(proj.category);
    return true;
  });

  return (
    <section id="projects" className="section section-alt">
      <div className="container">

        {/* Header + Filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div>
            <div className="section-tag">
              <Terminal size={16} />
              <span>Selected Projects</span>
            </div>
            <h2 className="section-title">Projects &amp; Labs</h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>
              Cybersecurity prototypes, reconnaissance tooling, vulnerability research labs, and full-stack web projects.
            </p>
          </div>

          <div style={{
            display: 'flex', alignItems: 'center',
            padding: '0.25rem', borderRadius: '8px',
            background: 'var(--bg-tertiary)', border: '1px solid var(--card-border)',
            gap: '0.15rem',
          }}>
            {[
              { id: 'ALL', label: `All (${projects.length})` },
              { id: 'SECURITY', label: 'Cybersecurity' },
              { id: 'WEB', label: 'Web Dev' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className="font-mono"
                style={{
                  padding: '0.35rem 0.75rem',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  transition: 'all 0.15s ease',
                  background: filter === tab.id ? 'var(--accent-emerald)' : 'transparent',
                  color: filter === tab.id ? '#fff' : 'var(--text-muted)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid-2">
          {filteredProjects.map((proj) => (
            <div key={proj.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>

                {/* Category */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="badge badge-cyan">{proj.category}</span>
                  <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {proj.period}
                  </span>
                </div>

                {/* Title */}
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.6rem', color: 'var(--text-primary)', lineHeight: 1.35 }}>
                  {proj.title}
                </h3>

                {/* Bullet Highlights */}
                {Array.isArray(proj.highlights) && proj.highlights.length > 0 ? (
                  <ul style={{ paddingLeft: '1.1rem', fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {proj.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
                    {proj.description}
                  </p>
                )}

                {/* Tech stack badges */}
                <div className="project-card-badges">
                  {proj.tech_stack.split(',').map((tech, idx) => (
                    <span key={idx} className="tech-tag">
                      {tech.trim()}
                    </span>
                  ))}
                </div>

              </div>

              {/* GitHub Link */}
              <div style={{ paddingTop: '0.9rem', borderTop: '1px solid var(--card-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', marginTop: '0.5rem' }} className="font-mono">
                <a
                  href={proj.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontWeight: 700, color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  <span>GitHub Profile</span>
                  <ExternalLink size={14} />
                </a>
                {proj.demo_url && (
                  <a
                    href={proj.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                  >
                    <span>Live Link</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
