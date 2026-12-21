export const profileInfo = {
  name: 'Pratyush Sharma',
  headlineRole: 'Cybersecurity Student | SOC / Blue Team Intern',
  location: 'Kalanki, Kathmandu, Nepal',
  email: 'spratyush929@gmail.com',
  githubHandle: 'Pratyush-929',
  githubUrl: 'https://github.com/Pratyush-929',
  linkedinLabel: 'linkedin/PratyushSharma',
  linkedinUrl: 'https://www.linkedin.com/in/pratyush-sharma-01673a326/',
  summarySoc:
    'Cybersecurity and Ethical Hacking undergraduate with hands-on experience in Python programming, networking, and building an intrusion-detection prototype. Developed a distributed monitoring system with centralized security alerts, encrypted communication, alert history, and a source-IP blacklist workflow. Familiar with Linux, TCP/IP, Wireshark, Nmap, and vulnerability assessment. Seeking a SOC / Blue Team internship to build practical experience in security monitoring, threat detection, and incident investigation.',
  summaryGeneral:
    'Cybersecurity and Ethical Hacking student with hands-on experience in Python programming, network reconnaissance, vulnerability assessment, and intrusion detection. Skilled in Linux, networking, and web development, with a strong interest in ethical hacking, threat analysis, and information security. Eager to apply technical skills and continuously develop practical cybersecurity expertise.',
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
};

export const initialStats = {
  projects_count: 5,
  certifications_count: 2,
  education_period: '2024–2027',
  target_role: 'SOC / Blue Team Intern',
};

export const initialProjects = [
  {
    id: 1,
    title: 'Secure Distributed Intrusion Detection System (S-DIDS)',
    category: 'Defensive Security',
    description:
      'Developed a distributed agent-and-manager prototype that sends simulated security alerts to a central monitoring dashboard with encrypted alert transmission using Fernet, socket-based client-server communication, and a login-protected manager interface.',
    highlights: [
      'Developed a distributed agent-and-manager prototype that sends simulated security alerts to a central monitoring dashboard.',
      'Implemented encrypted alert transmission using Fernet and socket-based client-server communication.',
      'Built a live alert view showing severity details and alert history, with a source-IP blacklist workflow and login-protected manager interface.',
      'Added supporting authentication, data-structure and logic-test modules.',
    ],
    tech_stack: 'Python, Tkinter, sockets, cryptography (Fernet), bcrypt, threading',
    period: 'SOC & Security Project',
    github_url: 'https://github.com/Pratyush-929',
    demo_url: null,
    featured: 1,
  },
  {
    id: 2,
    title: 'Ethical Reconnaissance & Network Mapping Tool',
    category: 'Network Reconnaissance',
    description:
      'Created a Python GUI tool for authorized reconnaissance against a specified IP address or domain, featuring targeted TCP port checks, banner grabbing, DNS/subdomain enumeration, and web-directory discovery.',
    highlights: [
      'Created a Python GUI tool for authorized reconnaissance against a specified IP address or domain.',
      'Implemented targeted TCP port checks with basic banner grabbing, DNS / subdomain enumeration, and web-directory discovery.',
      'Added threaded scan execution, linked-list result storage, and automatic generation of a text scan report.',
    ],
    tech_stack: 'Python, Tkinter, sockets, DNS resolver, Requests, threading',
    period: 'Security Tooling Project',
    github_url: 'https://github.com/Pratyush-929',
    demo_url: null,
    featured: 1,
  },
  {
    id: 3,
    title: 'Memory Corruption & Vulnerability Research Labs',
    category: 'Vulnerability Research',
    description:
      'Practised low-level C programming and studied stack- and heap-based memory corruption concepts through controlled lab exercises, alongside a separate CVE-2023-0179 proof-of-concept research folder for vulnerability-study purposes.',
    highlights: [
      'Buffer-overflow, Heap-Overflow, and Stack-Overflow study exercises in controlled lab repositories.',
      'Practised low-level C programming and studied stack- and heap-based memory corruption concepts.',
      'Maintained a separate CVE-2023-0179 proof-of-concept research folder for vulnerability-study purposes.',
    ],
    tech_stack: 'C, Linux, shell scripting',
    period: 'Research Labs',
    github_url: 'https://github.com/Pratyush-929',
    demo_url: null,
    featured: 1,
  },
  {
    id: 4,
    title: 'Trailblaze – Mountain Biking & Tourism Platform',
    category: 'Full-Stack Web Dev',
    description:
      'Developed a full-stack web platform concept connecting mountain-biking riders with trails, rentals, guides and tourism experiences in Nepal.',
    highlights: [
      'Developed a full-stack web platform concept connecting mountain-biking riders with trails, rentals, guides and tourism experiences in Nepal.',
      'Organized the application into separate frontend and backend components, with ongoing development of booking and user-facing features.',
    ],
    tech_stack: 'JavaScript, React, Node.js, Express.js, MySQL',
    period: 'Web Development Project',
    github_url: 'https://github.com/Pratyush-929',
    demo_url: null,
    featured: 1,
  },
  {
    id: 5,
    title: 'Bike Website & Web Application Components',
    category: 'Web Development',
    description:
      'Worked on JavaScript/TypeScript web application components, including a React/Vite frontend and a separate Node.js backend repository.',
    highlights: [
      'Worked on JavaScript/TypeScript web application components, including a React/Vite frontend and a separate Node.js backend repository.',
      'Backend structure includes routing, middleware, models, controllers and database-related components.',
    ],
    tech_stack: 'JavaScript, TypeScript, React, Vite, Node.js, Express.js',
    period: 'Web Components Project',
    github_url: 'https://github.com/Pratyush-929',
    demo_url: null,
    featured: 0,
  },
];

export const initialCertifications = [
  {
    id: 1,
    title: '07CTF – Capture The Flag (CTF) Participation Certificate',
    issuer: '07CTF',
    status: 'Participation',
    badge_color: '#10b981',
    skills: 'Capture The Flag, Cybersecurity Challenge, Problem Solving',
    credential_id: '',
    issue_date: 'September 2026',
    expiry_date: '',
    verification_link: '',
  },
  {
    id: 2,
    title: 'Four-Day Intensive Learning & Professional Development Workshop',
    issuer: 'Professional Development Workshop',
    status: 'Completed',
    badge_color: '#06b6d4',
    skills: 'Intensive Learning, Professional Development',
    credential_id: '',
    issue_date: '23–26 November 2026',
    expiry_date: '',
    verification_link: '',
  },
];

export const skillCategories = {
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
};

export const initialResume = {
  profile: {
    name: profileInfo.name,
    role: profileInfo.headlineRole,
    summary_soc: profileInfo.summarySoc,
    summary_general: profileInfo.summaryGeneral,
    location: 'Kalanki, Kathmandu',
    email: profileInfo.email,
    github: profileInfo.githubHandle,
    github_url: profileInfo.githubUrl,
    linkedin: profileInfo.linkedinLabel,
    linkedin_url: profileInfo.linkedinUrl,
    footer_tag: 'Pratyush Sharma | SOC / Blue Team Internship',
  },
  skills: skillCategories,
  education: profileInfo.education,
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
};

export function evaluateTerminalCommand(rawCmd) {
  const cmd = rawCmd.trim().toLowerCase();

  if (!cmd) return '';
  if (cmd === 'help') {
    return `Available Commands:
  • help            - Display this command list
  • whoami          - Show profile summary for Pratyush Sharma
  • skills          - List technical skills from CVs
  • projects        - List selected cybersecurity & development projects
  • certs           - Display certifications
  • education       - Display education timeline
  • resume          - Jump to interactive dual-CV section
  • contact         - Display contact information
  • clear           - Clear terminal screen`;
  }

  if (cmd === 'whoami' || cmd === 'sysinfo') {
    return `Name:      Pratyush Sharma
Role:      Cybersecurity Student | SOC / Blue Team Intern
Degree:    BSc (Hons) Ethical Hacking and Cybersecurity (2024–2027)
College:   Softwarica College of IT and E-commerce, Dillibazar, Kathmandu
Location:  Kalanki, Kathmandu, Nepal
Email:     spratyush929@gmail.com
GitHub:    github.com/Pratyush-929`;
  }

  if (cmd === 'skills') {
    return `TECHNICAL SKILLS:
  Defensive Security: Intrusion-detection prototyping, alert monitoring, traffic analysis, vulnerability assessment, threat analysis
  Networking:         TCP/IP, DNS, client-server architecture, network monitoring, network reconnaissance
  Tools & Systems:    Wireshark, Nmap, Burp Suite, Linux (Kali Linux), Windows
  Programming & Dev:  Python, C, JavaScript, Git, GitHub, Tkinter, React.js, Node.js, Express.js, MySQL`;
  }

  if (cmd === 'projects') {
    return `PROJECTS:
  1. Secure Distributed Intrusion Detection System (S-DIDS)
  2. Ethical Reconnaissance & Network Mapping Tool
  3. Memory Corruption & Vulnerability Research Labs (CVE-2023-0179 study)
  4. Trailblaze – Mountain Biking & Tourism Platform
  5. Bike Website & Web Application Components`;
  }

  if (cmd === 'certs') {
    return `CERTIFICATIONS:
  1. 07CTF – Capture The Flag (CTF) Participation Certificate | September 2026
  2. Four-Day Intensive Learning & Professional Development Workshop | 23–26 November 2026`;
  }

  if (cmd === 'education') {
    return `EDUCATION:
  1. BSc (Hons) Ethical Hacking and Cybersecurity (2024–2027)
     Softwarica College of IT and E-commerce, Dillibazar, Kathmandu
  2. +2 Higher Secondary, Science Field (2022–2024)
     Little Angels College, Hattiban, Kathmandu
  3. Schooling (SEE) (2010–2022)
     Pinnacle Scholars Academy, Kalanki, Kathmandu`;
  }

  if (cmd === 'contact') {
    return `CONTACT:
  Email:    spratyush929@gmail.com
  Location: Kalanki, Kathmandu
  GitHub:   https://github.com/Pratyush-929
  LinkedIn: https://www.linkedin.com/in/pratyush-sharma-01673a326/`;
  }

  if (cmd === 'resume') {
    if (typeof window !== 'undefined') {
      window.location.hash = '#resume';
    }
    return `Redirecting view to #resume...`;
  }

  return `Command not recognized: "${rawCmd}". Type "help" for available commands.`;
}
