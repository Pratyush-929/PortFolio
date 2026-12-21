import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = process.env.DB_PATH || path.join(__dirname, 'portfolio.db');
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');

export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      inquiry_type TEXT NOT NULL,
      message TEXT NOT NULL,
      encrypted INTEGER DEFAULT 0,
      status TEXT DEFAULT 'unread',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      highlights TEXT DEFAULT '[]',
      tech_stack TEXT NOT NULL,
      period TEXT NOT NULL,
      github_url TEXT DEFAULT '#',
      demo_url TEXT,
      featured INTEGER DEFAULT 1
    )
  `);

  // Ensure highlights column exists on pre-existing databases
  const projectCols = db.prepare('PRAGMA table_info(projects)').all().map((c) => c.name);
  if (!projectCols.includes('highlights')) {
    db.exec(`ALTER TABLE projects ADD COLUMN highlights TEXT DEFAULT '[]'`);
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS certifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      issuer TEXT NOT NULL,
      status TEXT NOT NULL,
      badge_color TEXT NOT NULL,
      skills TEXT NOT NULL,
      credential_id TEXT DEFAULT '',
      issue_date TEXT DEFAULT '',
      expiry_date TEXT DEFAULT '',
      verification_link TEXT DEFAULT ''
    )
  `);

  // Remove old fabricated advisories table if present
  db.exec(`DROP TABLE IF EXISTS advisories`);

  seedData();
}

function seedData() {
  db.prepare('DELETE FROM projects').run();
  db.prepare('DELETE FROM certifications').run();

  // ── Projects (from both CVs) ──────────────────────────────────
  const insertProj = db.prepare(`
    INSERT INTO projects (title, category, description, highlights, tech_stack, period, github_url, demo_url, featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertProj.run(
    'Secure Distributed Intrusion Detection System (S-DIDS)',
    'Defensive Security',
    'Developed a distributed agent-and-manager prototype that sends simulated security alerts to a central monitoring dashboard with encrypted alert transmission using Fernet, socket-based client-server communication, and a login-protected manager interface.',
    JSON.stringify([
      'Developed a distributed agent-and-manager prototype that sends simulated security alerts to a central monitoring dashboard.',
      'Implemented encrypted alert transmission using Fernet and socket-based client-server communication.',
      'Built a live alert view showing severity details and alert history, with a source-IP blacklist workflow and login-protected manager interface.',
      'Added supporting authentication, data-structure and logic-test modules.',
    ]),
    'Python, Tkinter, sockets, cryptography (Fernet), bcrypt, threading',
    'SOC & Security Project',
    'https://github.com/Pratyush-929',
    null,
    1
  );

  insertProj.run(
    'Ethical Reconnaissance & Network Mapping Tool',
    'Network Reconnaissance',
    'Created a Python GUI tool for authorized reconnaissance against a specified IP address or domain, featuring targeted TCP port checks, banner grabbing, DNS/subdomain enumeration, and web-directory discovery.',
    JSON.stringify([
      'Created a Python GUI tool for authorized reconnaissance against a specified IP address or domain.',
      'Implemented targeted TCP port checks with basic banner grabbing, DNS / subdomain enumeration, and web-directory discovery.',
      'Added threaded scan execution, linked-list result storage, and automatic generation of a text scan report.',
    ]),
    'Python, Tkinter, sockets, DNS resolver, Requests, threading',
    'Security Tooling Project',
    'https://github.com/Pratyush-929',
    null,
    1
  );

  insertProj.run(
    'Memory Corruption & Vulnerability Research Labs',
    'Vulnerability Research',
    'Practised low-level C programming and studied stack- and heap-based memory corruption concepts through controlled lab exercises, alongside a separate CVE-2023-0179 proof-of-concept research folder for vulnerability-study purposes.',
    JSON.stringify([
      'Buffer-overflow, Heap-Overflow, and Stack-Overflow study exercises in controlled lab repositories.',
      'Practised low-level C programming and studied stack- and heap-based memory corruption concepts.',
      'Maintained a separate CVE-2023-0179 proof-of-concept research folder for vulnerability-study purposes.',
    ]),
    'C, Linux, shell scripting',
    'Research Labs',
    'https://github.com/Pratyush-929',
    null,
    1
  );

  insertProj.run(
    'Trailblaze – Mountain Biking & Tourism Platform',
    'Full-Stack Web Dev',
    'Developed a full-stack web platform concept connecting mountain-biking riders with trails, rentals, guides and tourism experiences in Nepal.',
    JSON.stringify([
      'Developed a full-stack web platform concept connecting mountain-biking riders with trails, rentals, guides and tourism experiences in Nepal.',
      'Organized the application into separate frontend and backend components, with ongoing development of booking and user-facing features.',
    ]),
    'JavaScript, React, Node.js, Express.js, MySQL',
    'Web Development Project',
    'https://github.com/Pratyush-929',
    null,
    1
  );

  insertProj.run(
    'Bike Website & Web Application Components',
    'Web Development',
    'Worked on JavaScript/TypeScript web application components, including a React/Vite frontend and a separate Node.js backend repository.',
    JSON.stringify([
      'Worked on JavaScript/TypeScript web application components, including a React/Vite frontend and a separate Node.js backend repository.',
      'Backend structure includes routing, middleware, models, controllers and database-related components.',
    ]),
    'JavaScript, TypeScript, React, Vite, Node.js, Express.js',
    'Web Components Project',
    'https://github.com/Pratyush-929',
    null,
    0
  );

  // ── Certifications (from both CVs) ─────────────────────────────
  const insertCert = db.prepare(`
    INSERT INTO certifications (title, issuer, status, badge_color, skills, credential_id, issue_date, expiry_date, verification_link)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertCert.run(
    '07CTF – Capture The Flag (CTF) Participation Certificate',
    '07CTF',
    'Participation',
    '#10b981',
    'Capture The Flag, Cybersecurity Challenge, Problem Solving',
    '',
    'September 2026',
    '',
    ''
  );

  insertCert.run(
    'Four-Day Intensive Learning & Professional Development Workshop',
    'Professional Development Workshop',
    'Completed',
    '#06b6d4',
    'Intensive Learning, Professional Development',
    '',
    '23–26 November 2026',
    '',
    ''
  );
}

export default db;
