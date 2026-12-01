// Centralized portfolio content for Arpita Jain.
// Replace placeholder GitHub, LinkedIn, repository, and live demo URLs with your live links.

export const PROFILE = {
  name: 'Arpita Jain',
  role: 'AI/ML Enthusiast & Developer',
  degree: 'BTech Computer Science Student',
  heroStatement: 'Building intelligent experiences with AI.',
  tagline:
    'Designing practical machine learning pipelines and pairing them with fast, responsive web engineering.',
  aboutParagraphs: [
    'I am a BTech Computer Science student passionate about Artificial Intelligence and Machine Learning. I enjoy taking ideas from raw datasets and predictive models to polished, intuitive software interfaces.',
    'Across projects ranging from ATS resume analysis and intelligent job matching to laptop recommendation engines and journey safety solutions, my goal is to make applied AI genuinely useful and accessible.',
  ],
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Arpita_Jain_Resume.pdf',
  email: 'arpijain990@gmail.com',
  // Placeholder profile URLs — replace with your actual GitHub & LinkedIn URLs
  githubUrl: 'https://github.com/arpita-jain-placeholder',
  linkedinUrl: 'https://www.linkedin.com/in/arpita-jain-placeholder',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about', index: '01' },
  { label: 'Skills', href: '#skills', index: '02' },
  { label: 'Projects', href: '#projects', index: '03' },
  { label: 'Achievements', href: '#achievements', index: '04' },
  { label: 'Contact', href: '#contact', index: '05' },
];

export const SKILL_GROUPS = [
  {
    id: 'ml-data',
    title: 'AI, ML & Data Science',
    subtitle: 'Modeling, feature engineering & visual analytics',
    accent: 'emerald',
    items: [
      { name: 'Scikit-learn', note: 'ML Pipelines' },
      { name: 'Pandas', note: 'Data Wrangling' },
      { name: 'NumPy', note: 'Numerical Computing' },
      { name: 'Power BI', note: 'Data Visualization' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Algorithmic problem solving & structured data',
    accent: 'violet',
    items: [
      { name: 'Python', note: 'AI & Backend' },
      { name: 'Java', note: 'OOP & Core CS' },
      { name: 'C++', note: 'Algorithms' },
      { name: 'SQL', note: 'Relational Queries' },
    ],
  },
  {
    id: 'web-backend',
    title: 'Web & API Engineering',
    subtitle: 'Serving models & crafting modern interfaces',
    accent: 'emerald',
    items: [
      { name: 'React', note: 'Interactive UI' },
      { name: 'FastAPI', note: 'High-Speed APIs' },
      { name: 'Flask', note: 'Lightweight Services' },
    ],
  },
  {
    id: 'tooling',
    title: 'Developer Workflow',
    subtitle: 'Collaborative source management',
    accent: 'violet',
    items: [{ name: 'Git', note: 'Version Control' }],
  },
];

export const PROJECTS = [
  {
    id: 'resumeiq',
    number: '01',
    title: 'ResumeIQ',
    subtitle: 'AI-Powered ATS Resume Analyzer',
    description:
      'An AI-powered resume evaluation platform built to analyze resumes against Applicant Tracking System criteria, surfacing keyword alignment and structured optimization insights.',
    highlights: [
      'Analyzes resume content against Applicant Tracking System (ATS) criteria',
      'Surfaces keyword alignment and actionable optimization insights',
      'Built with a FastAPI inference service and responsive React interface',
    ],
    category: 'AI / NLP',
    accent: 'emerald',
    tags: ['Python', 'Scikit-learn', 'FastAPI', 'React'],
    // Placeholder repository & demo links — replace with live URLs when published
    repoUrl: 'https://github.com/arpita-jain-placeholder/resumeiq',
    demoUrl: null,
    highlight: null,
  },
  {
    id: 'careerlyst',
    number: '02',
    title: 'Careerlyst',
    subtitle: 'Intelligent Career & Job Matching Platform',
    description:
      'A smart career discovery and job matching platform designed to align candidate skills and profiles with relevant opportunities using data-driven matching logic.',
    highlights: [
      'Aligns candidate skill profiles with relevant career opportunities',
      'Uses structured data-driven matching logic via Python and Pandas',
      'Clean web experience powered by Flask and React',
    ],
    category: 'Intelligent Matching',
    accent: 'violet',
    tags: ['Python', 'Pandas', 'Flask', 'React'],
    // Placeholder repository & demo links — replace with live URLs when published
    repoUrl: 'https://github.com/arpita-jain-placeholder/careerlyst',
    demoUrl: null,
    highlight: null,
  },
  {
    id: 'cartiq',
    number: '03',
    title: 'CartIQ',
    subtitle: 'ML-Based Laptop Recommendation System',
    description:
      'A machine learning recommendation engine that filters, scores, and ranks laptops tailored to user workloads, hardware preferences, and budget constraints.',
    highlights: [
      'Filters and ranks laptops based on user workloads and specifications',
      'Incorporates budget constraints into ML-driven recommendation scoring',
      'Engineered with Python, Scikit-learn, NumPy, and Pandas',
    ],
    category: 'Recommendation ML',
    accent: 'emerald',
    tags: ['Python', 'Scikit-learn', 'NumPy', 'Pandas'],
    // Placeholder repository & demo links — replace with live URLs when published
    repoUrl: 'https://github.com/arpita-jain-placeholder/cartiq',
    demoUrl: null,
    highlight: null,
  },
  {
    id: 'saathiway-ai',
    number: '04',
    title: 'SaathiWay AI',
    subtitle: 'Intelligent Journey Safety Solution',
    description:
      'An AI-assisted journey safety solution engineered to support safer travel decisions and commuter confidence. Recognized among the Top 25 teams at Vedathon 2.0.',
    highlights: [
      'Selected among the Top 25 teams out of 400+ teams at Vedathon 2.0',
      'Supports safer travel route decisions and commuter confidence',
      'Full-stack architecture built with Python, FastAPI, React, and ML',
    ],
    category: 'Applied AI',
    accent: 'hybrid',
    tags: ['Python', 'FastAPI', 'React', 'ML'],
    // Placeholder repository & demo links — replace with live URLs when published
    repoUrl: 'https://github.com/arpita-jain-placeholder/saathiway-ai',
    demoUrl: null,
    highlight: 'Top 25 · Vedathon 2.0',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'vedathon',
    index: '01',
    stat: 'Top 25',
    statSub: 'of 400+ teams',
    title: 'Vedathon 2.0 Finalist',
    context: 'SaathiWay AI · Hackathon Recognition',
    accent: 'emerald',
    description:
      'Selected among the Top 25 teams out of 400+ competing teams for designing and building SaathiWay AI, an intelligent journey safety solution.',
  },
  {
    id: 'discurso',
    index: '02',
    stat: 'Head',
    statSub: 'Public Speaking',
    title: 'Discurso Masters',
    context: 'Leadership & Communication',
    accent: 'violet',
    description:
      'Led public speaking programming, workshops, and communication initiatives as the Public Speaking Head at Discurso Masters.',
  },
];
