import React from 'react';
import { Code2, ShieldAlert, Network, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const CATEGORY_ICONS = [
  <ShieldAlert key="shield" size={18} style={{ color: 'var(--accent-emerald)' }} />,
  <Network key="network" size={18} style={{ color: 'var(--accent-cyan)' }} />,
  <Wrench key="wrench" size={18} style={{ color: '#f59e0b' }} />,
  <Code2 key="code" size={18} style={{ color: '#a855f7' }} />,
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">

        {/* Header */}
        <div className="section-header">
          <div className="section-tag">
            <Code2 size={16} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Skills, networking concepts, security tools, and development technologies from my CVs.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid-2">
          {skillCategories.soc.map((group, idx) => (
            <div key={group.label} className="card">
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {CATEGORY_ICONS[idx % CATEGORY_ICONS.length]}
                <span>{group.label}</span>
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="tech-tag"
                    style={{ fontSize: '0.78rem', padding: '0.35rem 0.7rem' }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
