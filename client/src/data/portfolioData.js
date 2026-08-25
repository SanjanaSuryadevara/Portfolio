export const navLinks = [
  { label: 'Home',           href: '#home'           },
  { label: 'About',          href: '#about'          },
  { label: 'Skills',         href: '#skills'         },
  { label: 'Projects',       href: '#projects'       },
  { label: 'Experience',     href: '#experience'     },
  { label: 'Education',      href: '#education'      },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume',         href: '#resume'         },
  { label: 'Contact',        href: '#contact'        },
]

export const social = {
  github:   'https://github.com/SanjanaSuryadevara',
  linkedin: 'https://linkedin.com/in/sanjana-suryadevara',
  leetcode: 'https://leetcode.com/sanjana5c4',
  email:    'sanjanasuryadevara2004@gmail.com',
  phone:    '+91 79933 39855',
  location: 'Hyderabad, Telangana, India',
}

export const education = [
  {
    degree:      'B.Tech, Computer Science & Engineering',
    institution: 'Gokaraju Rangaraju Institute of Engineering and Technology',
    location:    'Hyderabad, India',
    period:      'Graduated July 2025',
    cgpa:        '8.23 / 10',
    tags:        [],
  },
  {
    degree:      'Senior Secondary (XII)',
    institution: 'FIITJEE Junior College',
    location:    'Hyderabad, India',
    period:      'Graduated June 2021',
    cgpa:        '88%',
    tags:        [],
  },
  {
    degree:      'Secondary Education (X)',
    institution: "Bhavan's Sri Ramakrishna Vidyalaya",
    location:    'Hyderabad, India',
    period:      'Graduated March 2019',
    cgpa:        '9.3 / 10',
    tags:        [],
  },
]

export const skills = {
  'Languages':          ['Java', 'C', 'C++', 'Python'],
  'Web & Data':          ['HTML', 'CSS', 'JavaScript', 'React', 'SQL', 'MySQL'],
  'Tools':               ['Git', 'GitHub', 'GitHub Copilot'],
  'Enterprise / Pega':   ['Pega Constellation', 'Case Management', 'Workflow Automation'],
}

export const experience = [
  {
    role:     'Programmer Analyst Trainee',
    company:  'Cognizant',
    location: 'Hyderabad, Onsite',
    period:   'Dec 2025 – Present',
    bullets:  [
      'Trained in Pega PRPC, building low-code applications with workflows and dynamic UI.',
      'Gaining hands-on exposure to enterprise application development, SDLC concepts, and case lifecycle design.',
    ],
  },
  {
    role:     'Java Programming Intern',
    company:  'CodSoft',
    location: 'Virtual',
    period:   'Jun 2024 – Jul 2024',
    bullets:  [
      'Developed Java-based applications, including an ATM interface and problem-solving tools, strengthening core programming concepts.',
    ],
  },
  {
    role:     'Web Development & Designing Intern',
    company:  'Oasis Infobyte',
    location: 'Virtual',
    period:   'Jan 2024 – Feb 2024',
    bullets:  [
      'Built responsive web applications — a landing page, portfolio website, and utility tools — using HTML, CSS, and JavaScript.',
    ],
  },
]

export const projects = [
  {
    name:        'ProjectPulse',
    description: 'A collaborative project management platform with project submission, faculty approval workflows, and centralized repository management — plus role-based auth, real-time chat, and document sharing.',
    tech:        ['React.js', 'Spring Boot', 'MongoDB'],
    github:      null,
    live:        null,
  },
  {
    name:        'Currency Classification & Counterfeit Detection',
    description: 'An ML pipeline combining a CNN for currency classification with an SVM for counterfeit detection, with image preprocessing to improve accuracy — wrapped in a real-time prediction app.',
    tech:        ['Python', 'CNN', 'SVM'],
    github:      null,
    live:        null,
  },
  {
    name:        'Hybrid Gesture–Voice Virtual Mouse',
    description: 'A touchless interaction system combining MediaPipe-based gesture recognition with voice commands for cursor and system control — built for hands-free, accessible navigation.',
    tech:        ['Python', 'MediaPipe', 'Voice'],
    github:      null,
    live:        null,
  },
  {
    name:        'Signal — AI Resume Intelligence Platform',
    description: 'A full-stack AI platform that analyzes resumes with ATS scoring, generates AI-powered resume content, matches resumes to job descriptions, and exports professional PDF/DOCX resumes.',
    tech:        ['React.js', 'FastAPI', 'Llama 3.3'],
    github:      null,
    live:        null,
  },
  {
    name:        'Gemini AI Assistant',
    description: "An AI-powered conversational assistant leveraging Google's Gemini API for real-time responses, persistent chat history, Markdown support, syntax-highlighted code blocks, and a responsive dark/light themed interface.",
    tech:        ['React.js', 'Gemini API', 'JavaScript'],
    github:      null,
    live:        null,
  },
]

export const certifications = [
  { title: 'Certified System Architect (CSA)', issuer: 'Pega',                     icon: '🏛️' },
  { title: 'GitHub Copilot',                   issuer: 'Microsoft',                icon: '💻' },
  { title: 'SQL',                              issuer: 'HackerRank',               icon: '🗄️' },
  { title: 'Java',                             issuer: 'HackerRank',               icon: '☕' },
  { title: 'React',                            issuer: 'HackerRank',               icon: '⚛️' },
  { title: 'Basics of Python',                 issuer: 'Infosys SpringBoard',      icon: '🐍' },
  { title: 'Operating Systems Basics',         issuer: 'Cisco Networking Academy', icon: '💻' },
  { title: 'JavaScript Essentials 1',          issuer: 'Cisco Networking Academy', icon: '💻' },
  { title: 'Programming Essentials in C and Advanced Programming in C', issuer: 'Cisco Networking Academy', icon: '💻' },
]
