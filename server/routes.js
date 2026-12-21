import express from 'express';
import db from './db.js';

const router = express.Router();

router.get('/stats', (req, res) => {
  try {
    const projCount = db.prepare('SELECT COUNT(*) as count FROM projects').get().count;
    const certCount = db.prepare('SELECT COUNT(*) as count FROM certifications').get().count;
    const msgCount = db.prepare('SELECT COUNT(*) as count FROM contact_messages').get().count;

    res.json({
      success: true,
      stats: {
        projects_count: projCount,
        certifications_count: certCount,
        messages_received: msgCount,
        education_period: '2024–2027',
        target_role: 'SOC / Blue Team Intern',
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/projects', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM projects ORDER BY featured DESC, id ASC').all();
    const projects = rows.map((row) => ({
      ...row,
      highlights: row.highlights ? JSON.parse(row.highlights) : [],
    }));
    res.json({ success: true, data: projects });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/certs', (req, res) => {
  try {
    const certs = db.prepare('SELECT * FROM certifications ORDER BY id ASC').all();
    res.json({ success: true, data: certs });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/resume', (req, res) => {
  res.json({
    success: true,
    data: {
      profile: {
        name: 'Pratyush Sharma',
        role: 'Cybersecurity Student | SOC / Blue Team Intern',
        summary_soc:
          'Cybersecurity and Ethical Hacking undergraduate with hands-on experience in Python programming, networking, and building an intrusion-detection prototype. Developed a distributed monitoring system with centralized security alerts, encrypted communication, alert history, and a source-IP blacklist workflow. Familiar with Linux, TCP/IP, Wireshark, Nmap, and vulnerability assessment. Seeking a SOC / Blue Team internship to build practical experience in security monitoring, threat detection, and incident investigation.',
        summary_general:
          'Cybersecurity and Ethical Hacking student with hands-on experience in Python programming, network reconnaissance, vulnerability assessment, and intrusion detection. Skilled in Linux, networking, and web development, with a strong interest in ethical hacking, threat analysis, and information security. Eager to apply technical skills and continuously develop practical cybersecurity expertise.',
        location: 'Kalanki, Kathmandu',
        email: 'spratyush929@gmail.com',
        github: 'Pratyush-929',
        github_url: 'https://github.com/Pratyush-929',
        linkedin: 'linkedin/PratyushSharma',
        linkedin_url: 'https://www.linkedin.com/in/pratyush-sharma-01673a326/',
        footer_tag: 'Pratyush Sharma | SOC / Blue Team Internship',
      },
      skills: {
        soc: [
          {
            label: 'Defensive Security',
            items: [
              'Intrusion-detection prototyping',
              'Security alert monitoring',
              'Network traffic analysis concepts',
              'Vulnerability assessment',
              'Threat analysis',
            ],
          },
          {
            label: 'Networking',
            items: [
              'TCP/IP',
              'DNS',
              'Client-server architecture',
              'Network monitoring',
              'Network reconnaissance',
            ],
          },
          {
            label: 'Tools & Systems',
            items: ['Wireshark', 'Nmap', 'Burp Suite', 'Linux (Kali Linux)', 'Windows'],
          },
          {
            label: 'Programming & Development',
            items: [
              'Python',
              'C',
              'JavaScript',
              'Git',
              'GitHub',
              'Tkinter',
              'React.js',
              'Node.js',
              'Express.js',
              'MySQL',
            ],
          },
        ],
        general: [
          {
            label: 'Programming Languages',
            items: ['Python', 'C', 'JavaScript'],
          },
          {
            label: 'Cybersecurity',
            items: [
              'Network Reconnaissance',
              'TCP Port Scanning',
              'DNS Enumeration',
              'Vulnerability Assessment',
              'Intrusion Detection',
            ],
          },
          {
            label: 'Security Tools',
            items: ['Wireshark', 'Burp Suite', 'Nmap'],
          },
          {
            label: 'Operating Systems',
            items: ['Linux (Kali Linux)', 'Windows'],
          },
          {
            label: 'Networking',
            items: [
              'TCP/IP Networking',
              'DNS',
              'Client-Server Architecture',
              'Network Monitoring',
            ],
          },
          {
            label: 'Web Development',
            items: [
              'Git',
              'GitHub',
              'Tkinter',
              'React.js',
              'Node.js',
              'Express.js',
              'MySQL',
              'Python',
            ],
          },
        ],
      },
      education: [
        {
          degree: 'BSc (Hons) Ethical Hacking and Cybersecurity',
          institution: 'Softwarica College of IT and E-commerce',
          location: 'Dillibazar, Kathmandu',
          period: '2024–2027',
          status: 'Undergraduate',
        },
        {
          degree: '+2 Higher Secondary, Science Field',
          institution: 'Little Angels College',
          location: 'Hattiban, Kathmandu',
          period: '2022–2024',
          status: 'Completed',
        },
        {
          degree: 'Schooling (SEE)',
          institution: 'Pinnacle Scholars Academy',
          location: 'Kalanki, Kathmandu',
          period: '2010–2022',
          status: 'Completed',
        },
      ],
      certifications: [
        {
          name: '07CTF – Capture The Flag (CTF) Participation Certificate',
          date: 'September 2026',
        },
        {
          name: 'Four-Day Intensive Learning & Professional Development Workshop',
          date: '23–26 November 2026',
        },
      ],
      projects_soc: [
        {
          title: 'Secure Distributed Intrusion Detection System (S-DIDS)',
          bullets: [
            'Developed a distributed agent-and-manager prototype that sends simulated security alerts to a central monitoring dashboard.',
            'Implemented encrypted alert transmission using Fernet and socket-based client-server communication.',
            'Built a live alert view showing severity details and alert history, with a source-IP blacklist workflow and login-protected manager interface.',
          ],
          technologies: 'Python, Tkinter, sockets, Fernet, bcrypt, threading',
        },
        {
          title: 'Ethical Reconnaissance & Network Mapping Tool',
          bullets: [
            'Created a Python GUI tool for authorized reconnaissance against a specified IP address or domain.',
            'Implemented targeted TCP port checks, basic banner grabbing, DNS / subdomain enumeration, and web-directory discovery.',
            'Added threaded scan execution, result storage, and automatic text scan-report generation.',
          ],
          technologies: 'Python, Tkinter, sockets, DNS resolver, Requests, threading',
        },
        {
          title: 'Memory Corruption & Vulnerability Research Labs',
          bullets: [
            'Practised low-level C programming and studied stack- and heap-based memory corruption concepts in controlled lab exercises.',
            'Maintained a separate CVE-2023-0179 proof-of-concept research folder for vulnerability-study purposes.',
          ],
          technologies: 'C, Linux, shell scripting',
        },
      ],
      projects_general: [
        {
          title: 'Secure Distributed Intrusion Detection System (S-DIDS)',
          bullets: [
            'Developed a distributed agent-and-manager prototype that sends simulated security alerts to a central monitoring dashboard.',
            'Implemented encrypted alert transmission using Fernet, socket-based client-server communication and a login-protected manager interface.',
            'Built a live alert view with severity details, alert history and a source-IP blacklist workflow; added supporting authentication, data-structure and logic-test modules.',
          ],
          technologies: 'Python, Tkinter, sockets, cryptography (Fernet), bcrypt, threading',
        },
        {
          title: 'Ethical Reconnaissance & Network Mapping Tool',
          bullets: [
            'Created a Python GUI tool for authorized reconnaissance against a specified IP address or domain.',
            'Implemented targeted TCP port checks with basic banner grabbing, DNS/subdomain enumeration and web-directory discovery.',
            'Added threaded scan execution, linked-list result storage and automatic generation of a text scan report.',
          ],
          technologies: 'Python, Tkinter, socket, DNS resolver, Requests, threading',
        },
        {
          title: 'Trailblaze – Mountain Biking & Tourism Platform',
          bullets: [
            'Developed a full-stack web platform concept connecting mountain-biking riders with trails, rentals, guides and tourism experiences in Nepal.',
            'Organized the application into separate frontend and backend components, with ongoing development of booking and user-facing features.',
          ],
          technologies: 'JavaScript, React, Node.js, Express.js, MySQL',
        },
        {
          title: 'Memory Corruption & Vulnerability Research Labs | Buffer-overflow • Heap-Overflow • Stack-Overflow',
          bullets: [
            'Practised low-level C programming and studied stack- and heap-based memory corruption concepts through small lab repositories.',
            'Maintained a separate CVE-2023-0179 proof-of-concept research folder for vulnerability-study purposes.',
          ],
          technologies: 'C, Linux, shell scripting',
        },
        {
          title: 'Bike Website & Web Application Components',
          bullets: [
            'Worked on JavaScript/TypeScript web application components, including a React/Vite frontend and a separate Node.js backend repository.',
            'Backend structure includes routing, middleware, models, controllers and database-related components.',
          ],
          technologies: 'JavaScript, TypeScript, React, Vite, Node.js, Express.js',
        },
      ],
    },
  });
});

router.post('/contact', (req, res) => {
  try {
    const { name, email, subject, inquiry_type, message, encrypted } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'Name, email, and message are required.' });
    }

    const stmt = db.prepare(`
      INSERT INTO contact_messages (name, email, subject, inquiry_type, message, encrypted)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      name,
      email,
      subject || 'SOC / Cybersecurity Inquiry',
      inquiry_type || 'General',
      message,
      encrypted ? 1 : 0
    );

    const ticketId = `PRATYUSH-SOC-${String(result.lastInsertRowid).padStart(5, '0')}`;

    res.status(201).json({
      success: true,
      ticket_id: ticketId,
      message: 'Transmission successfully logged in database.',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/admin/messages', (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader !== 'Bearer secadmin2026') {
    return res.status(401).json({ success: false, error: 'Unauthorized: Invalid Key' });
  }

  try {
    const messages = db.prepare('SELECT * FROM contact_messages ORDER BY created_at DESC').all();
    res.json({ success: true, data: messages });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/terminal-eval', (req, res) => {
  const { command } = req.body;
  const cmd = (command || '').trim().toLowerCase();

  if (!cmd) return res.json({ output: '' });

  let response = '';

  if (cmd === 'help') {
    response = `Available Commands:
  • help            - Display this command list
  • whoami          - Show profile summary for Pratyush Sharma
  • skills          - List technical skills from CVs
  • projects        - List selected cybersecurity & development projects
  • certs           - Display certifications
  • education       - Display education timeline
  • resume          - Jump to interactive dual-CV section
  • contact         - Display contact information
  • clear           - Clear terminal screen`;
  } else if (cmd === 'whoami' || cmd === 'sysinfo') {
    response = `Name:      Pratyush Sharma
Role:      Cybersecurity Student | SOC / Blue Team Intern
Degree:    BSc (Hons) Ethical Hacking and Cybersecurity (2024–2027)
College:   Softwarica College of IT and E-commerce, Dillibazar, Kathmandu
Location:  Kalanki, Kathmandu, Nepal
Email:     spratyush929@gmail.com
GitHub:    github.com/Pratyush-929`;
  } else if (cmd === 'skills') {
    response = `TECHNICAL SKILLS:
  Defensive Security: Intrusion-detection prototyping, alert monitoring, traffic analysis, vulnerability assessment, threat analysis
  Networking:         TCP/IP, DNS, client-server architecture, network monitoring, network reconnaissance
  Tools & Systems:    Wireshark, Nmap, Burp Suite, Linux (Kali Linux), Windows
  Programming & Dev:  Python, C, JavaScript, Git, GitHub, Tkinter, React.js, Node.js, Express.js, MySQL`;
  } else if (cmd === 'projects') {
    response = `PROJECTS:
  1. Secure Distributed Intrusion Detection System (S-DIDS)
  2. Ethical Reconnaissance & Network Mapping Tool
  3. Memory Corruption & Vulnerability Research Labs (CVE-2023-0179 study)
  4. Trailblaze – Mountain Biking & Tourism Platform
  5. Bike Website & Web Application Components`;
  } else if (cmd === 'certs') {
    response = `CERTIFICATIONS:
  1. 07CTF – Capture The Flag (CTF) Participation Certificate | September 2026
  2. Four-Day Intensive Learning & Professional Development Workshop | 23–26 November 2026`;
  } else if (cmd === 'education') {
    response = `EDUCATION:
  1. BSc (Hons) Ethical Hacking and Cybersecurity (2024–2027)
     Softwarica College of IT and E-commerce, Dillibazar, Kathmandu
  2. +2 Higher Secondary, Science Field (2022–2024)
     Little Angels College, Hattiban, Kathmandu
  3. Schooling (SEE) (2010–2022)
     Pinnacle Scholars Academy, Kalanki, Kathmandu`;
  } else if (cmd === 'contact') {
    response = `CONTACT:
  Email:    spratyush929@gmail.com
  Location: Kalanki, Kathmandu
  GitHub:   https://github.com/Pratyush-929
  LinkedIn: https://www.linkedin.com/in/pratyush-sharma-01673a326/`;
  } else if (cmd === 'resume') {
    response = `Redirecting view to #resume...`;
  } else {
    response = `Command not recognized: "${command}". Type "help" for available commands.`;
  }

  res.json({ success: true, output: response });
});

export default router;
