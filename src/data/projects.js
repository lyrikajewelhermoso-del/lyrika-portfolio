// ✏️ EDIT ME: projects. Copy an entry to add a new one.
//
// Fields:
//   id            unique short name (no spaces)
//   title         project name
//   subtitle      short tagline
//   type          e.g. 'Capstone Project (Team)'
//   categories    filter categories: 'Quality Assurance', 'Software Development', 'UI/UX and Design', 'Other Projects'
//   role          your role ("" or "[Add ...]" shows a placeholder)
//   dates         e.g. 'Aug 2025 – May 2026'
//   summary       one or two sentences shown on the card
//   description   detailed overview shown in the case study modal (array of paragraphs)
//   contributions key duties & contributions (array of strings)
//   technologies  list of tools
//   image         primary screenshot (import from ../assets/images) or null
//   images        optional array of screenshots for the swipeable gallery
//   imageAlt      short description of the screenshot
//   links         { github, demo, docs } – leave "" if none (only real links are rendered)

import tuklasLogin from '../assets/images/tuklas-login.png'
import lmsDashboard from '../assets/images/lms-dashboard.jpg'
import dmsDashboard from '../assets/images/dms-dashboard.png'
import plpConfessions from '../assets/images/plp-confessions.jpg'

export const PROJECT_CATEGORIES = [
  'All',
  'Quality Assurance',
  'Software Development',
  'UI/UX and Design',
  'Other Projects',
]

export const projects = [
  {
    id: 'tuklas',
    title: 'TUKLAS',
    subtitle: 'AI-Powered Intelligent Examination System',
    type: 'Capstone Project (Team)',
    categories: ['Quality Assurance', 'Software Development'],
    role: 'QA and Documentation',
    dates: 'July 2026 – October 2026',
    featured: true,
    summary:
      'Capstone exam platform with AI-assisted test generation, browser/webcam monitoring, and ML-based dishonesty prediction.',
    description: [
      'Team capstone platform built to modernize online exams with AI-assisted test generation, browser and webcam monitoring, and machine learning-based dishonesty prediction.',
    ],
    contributions: [
      'Tested core exam workflows and validated system functionalities.',
      'Authored technical and system documentation.',
      'Conducted QA checks and end-to-end system testing.',
    ],
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Python',
      'YOLO',
      'FaceMesh',
      'Groq AI',
      'Random Forest',
    ],
    awards: [
      '2nd Place – Best Presenter',
      '3rd Place – Best in Paper',
      '14th Regional Student Research Colloquium',
    ],
    image: tuklasLogin,
    images: [{ src: tuklasLogin, alt: 'TUKLAS online examination system login screen' }],
    imageAlt: 'TUKLAS online examination system login screen',
    links: { github: '', demo: '', docs: '' },
  },
  {
    id: 'lms',
    title: 'AurvantaOS Learning',
    subtitle: 'Learning Management System',
    type: 'On-the-Job Training Project',
    categories: ['Software Development', 'UI/UX and Design'],
    role: 'Development Contributor',
    dates: 'December 2026',
    summary:
      'A pilot learning management system where client companies run training programs through their own branded course sites within a shared workspace.',
    description: [
      'During my on-the-job training (OJT), I helped develop AurvantaOS Learning. Each company has a branded course site where learners can register, explore available courses, and enroll.',
      'Managers can build lessons and quizzes, assign training, and track progress. Learners can work through lessons, take assessments, and earn certificates that others can verify through a public link.',
      'The project uses React and TypeScript for the interface, Go for read requests, and PHP with Laravel for actions that change data. PostgreSQL enforces company access rules and handles quiz scoring, course completion, and certificate issuance.',
    ],
    contributions: [
      'Contributed to the development of the pilot multi-tenant learning management system during on-the-job training.',
      'Worked within a stack combining React and TypeScript for the user interface, Go for read requests, and PHP/Laravel for data mutations.',
      'Supported course, lesson, quiz, progress tracking, and verifiable certificate workflows backed by PostgreSQL.',
    ],
    technologies: [
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'Go',
      'PHP',
      'Laravel',
      'PostgreSQL',
      'Supabase',
      'Docker',
    ],
    awards: [],
    image: lmsDashboard,
    images: [{ src: lmsDashboard, alt: 'AurvantaOS Learning student dashboard' }],
    imageAlt: 'AurvantaOS Learning student dashboard',
    links: { github: '', demo: '', docs: '' },
  },
  {
    id: 'document-management-system',
    title: 'Document Management System',
    subtitle: 'Web-Based Digital Document Platform',
    type: 'Academic System Project',
    categories: ['Software Development', 'Other Projects'],
    role: 'Backend Support',
    dates: 'December 2025',
    icon: 'FileText',
    summary:
      'Web platform for organizations to store, organize, and access digital documents securely.',
    description: [
      'Web-based document platform built to help organizations store, organize, and retrieve digital files.',
    ],
    contributions: [
      'Assisted in backend development and core system features.',
      'Contributed to system documentation.',
    ],
    technologies: [
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Python',
      'Flask',
      'MySQL',
      'pdfplumber',
      'ReportLab',
      'Pandas',
      'Fernet Encryption',
    ],
    awards: [],
    image: dmsDashboard,
    images: [{ src: dmsDashboard, alt: 'DMS Portal admin dashboard' }],
    imageAlt: 'DMS Portal admin dashboard',
    links: { github: '', demo: '', docs: '' },
  },
  {
    id: 'plp-confession-board',
    title: 'PLP Confession Board',
    subtitle: 'Anonymous Student Community Platform',
    type: 'Academic Application Project',
    categories: ['Software Development', 'UI/UX and Design', 'Other Projects'],
    role: 'Application Developer',
    dates: 'May 2025',
    icon: 'MessageSquare',
    summary:
      'Anonymous student community space for sharing thoughts openly and encouraging peer support.',
    description: [
      'A student-focused anonymous platform for expressing thoughts and emotions while fostering peer support.',
    ],
    contributions: [
      'Led system development and implementation.',
      'Built the user interface and integrated the database.',
    ],
    technologies: ['Java', 'XML', 'Android Studio', 'Firebase Realtime Database'],
    awards: [],
    image: plpConfessions,
    images: [{ src: plpConfessions, alt: 'PLP Confessions mobile app home screen' }],
    imageAlt: 'PLP Confessions mobile app home screen',
    imageFit: 'contain',
    links: { github: '', demo: '', docs: '' },
  },
]
