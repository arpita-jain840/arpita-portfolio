
// ==========================================
// ARPITA JAIN | PORTFOLIO DATA
// ==========================================

export const PROFILE = {
  name: 'Arpita Jain',
  role: 'AI/ML Developer & Computer Science Student',
  degree: 'BTech Computer Science Engineering',
  college: 'ADGIPS, IPU University',

  heroStatement: 'Building intelligent solutions with AI.',

  tagline:
    'Exploring Artificial Intelligence, Machine Learning and software development to turn ideas into practical, impactful products.',

  aboutParagraphs: [
    'I am a third-year Computer Science Engineering student at ADGIPS, IPU University, passionate about Artificial Intelligence, Machine Learning and building meaningful technology.',
    'I enjoy developing projects that solve real-world problems — from AI-powered resume analysis and intelligent career matching to machine learning recommendation systems. I believe in learning by building, experimenting and continuously improving my skills.'
  ],

  resumeUrl: '/resume.pdf',
  resumeFileName: 'Arpita_Jain_Resume.pdf',

  email: 'arpijain990@gmail.com',

  githubUrl: 'https://github.com/arpita-jain840',
  linkedinUrl: 'https://www.linkedin.com/in/arpita-jain-922a58321',
};


// ==========================================
// NAVIGATION
// ==========================================

export const NAV_LINKS = [
  { label: 'About', href: '#about', index: '01' },
  { label: 'Skills', href: '#skills', index: '02' },
  { label: 'Projects', href: '#projects', index: '03' },
  { label: 'Achievements', href: '#achievements', index: '04' },
  { label: 'Contact', href: '#contact', index: '05' },
];


// ==========================================
// SKILLS
// ==========================================

export const SKILL_GROUPS = [
  {
    id: 'ai-ml',
    title: 'AI, ML & Data Science',
    subtitle: 'Building intelligent systems and data-driven solutions',
    accent: 'emerald',
    items: [
      { name: 'Python', note: 'AI & ML Development' },
      { name: 'Scikit-learn', note: 'Machine Learning' },
      { name: 'Pandas', note: 'Data Analysis' },
      { name: 'NumPy', note: 'Numerical Computing' },
      { name: 'Matplotlib', note: 'Data Visualization' },
      { name: 'Power BI', note: 'Business Intelligence' },
    ],
  },

  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core programming and problem solving',
    accent: 'violet',
    items: [
      { name: 'Python', note: 'Programming' },
      { name: 'Java', note: 'Object-Oriented Programming' },
      { name: 'C++', note: 'Data Structures & Algorithms' },
      { name: 'SQL', note: 'Database Queries' },
    ],
  },

  {
    id: 'web-backend',
    title: 'Web & Backend Development',
    subtitle: 'Building interfaces and backend services',
    accent: 'emerald',
    items: [
      { name: 'React', note: 'Frontend Development' },
      { name: 'Flask', note: 'Python Backend' },
      { name: 'FastAPI', note: 'API Development' },
      { name: 'HTML & CSS', note: 'Web Fundamentals' },
    ],
  },

  {
    id: 'databases-tools',
    title: 'Databases & Developer Tools',
    subtitle: 'Working with data and development workflows',
    accent: 'violet',
    items: [
      { name: 'MySQL', note: 'Relational Database' },
      { name: 'SQLite', note: 'Database Management' },
      { name: 'MongoDB', note: 'NoSQL Database' },
      { name: 'Git & GitHub', note: 'Version Control' },
      { name: 'VS Code', note: 'Development Environment' },
    ],
  },
];


// ==========================================
// PROJECTS
// ==========================================

export const PROJECTS = [
  {
    id: 'resumeiq',
    number: '01',
    title: 'ResumeIQ',
    subtitle: 'AI-Powered ATS Resume Analyzer',

    description:
      'An AI-powered resume analysis platform that evaluates resumes against ATS criteria and provides structured feedback to help candidates improve their resumes.',

    highlights: [
      'Analyzes resume content and checks important ATS-related elements',
      'Identifies missing information, weak keywords and improvement areas',
      'Includes AI-powered resume rewriting and cover letter generation',
      'Built with Flask backend and React-based frontend',
    ],

    category: 'AI / NLP',
    accent: 'emerald',

    tags: ['Python', 'Flask', 'React', 'Gemini API'],

    repoUrl: 'https://github.com/arpita-jain840/ResumeIQ',
    demoUrl: 'https://resumeiq-br96.onrender.com',

    highlight: 'AI-Powered Resume Analysis',
  },

  {
    id: 'careerlyst',
    number: '02',
    title: 'Careerlyst',
    subtitle: 'Intelligent Career & Job Matching Platform',

    description:
      'An intelligent career discovery platform designed to connect candidates with relevant opportunities by analyzing their profiles, skills and job preferences.',

    highlights: [
      'Extracts relevant information from candidate profiles and resumes',
      'Uses Sentence Transformers for semantic similarity-based matching',
      'Ranks opportunities according to candidate preferences and skills',
      'Built using FastAPI, SQLite and Python-based AI components',
    ],

    category: 'AI-Powered Matching',
    accent: 'violet',

    tags: [
      'Python',
      'FastAPI',
      'SQLite',
      'Sentence Transformers',
    ],

    repoUrl: null,
    demoUrl: null,

    highlight: 'Intelligent Job Matching',
  },

  {
    id: 'cartiq',
    number: '03',
    title: 'CartIQ',
    subtitle: 'ML-Based Laptop Recommendation System',

    description:
      'A machine learning-based laptop recommendation system that processes laptop specifications and helps users discover suitable devices based on their preferences and budget.',

    highlights: [
      'Processes and cleans real-world laptop product data',
      'Performs feature engineering on hardware specifications',
      'Uses Scikit-learn preprocessing and machine learning techniques',
      'Generates recommendations based on user requirements',
    ],

    category: 'Machine Learning',
    accent: 'emerald',

    tags: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'NumPy',
    ],

    repoUrl: 'https://github.com/arpita-jain840/CartIQ',
    demoUrl: null,

    highlight: 'ML Recommendation Engine',
  },

  {
    id: 'saathiway-ai',
    number: '04',
    title: 'SaathiWay AI',
    subtitle: 'AI-Assisted Journey Safety Solution',

    description:
      'A journey safety solution designed to help commuters make safer travel decisions through route risk assessment, safety indicators and a guardian dashboard.',

    highlights: [
      'Designed a journey safety and route risk assessment experience',
      'Includes risk scores, contributing factors and warning indicators',
      'Features a Guardian Dashboard concept for journey monitoring',
      'Recognized among the Top 25 teams at Vedathon 2.0 out of 400+ teams',
    ],

    category: 'Applied AI',
    accent: 'hybrid',

    tags: [
      'Python',
      'React',
      'AI',
      'Risk Assessment',
    ],

    repoUrl: null,
    demoUrl: 'https://saathi-way-ai.vercel.app',

    highlight: 'Top 25 · Vedathon 2.0',
  },
];


// ==========================================
// ACHIEVEMENTS
// ==========================================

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
      'Selected among the Top 25 teams out of 400+ participating teams at Vedathon 2.0 for developing SaathiWay AI, a journey safety solution.',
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
      'Served as Public Speaking Head at Discurso Masters, contributing to public speaking initiatives, communication activities and leadership experiences.',
  },
];
