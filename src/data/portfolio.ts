export interface NavItem {
  id: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  icon: 'code' | 'sparkles' | 'layout';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  duration?: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  role?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  badge: string;
  date?: string;
  icon: 'brain' | 'bar-chart' | 'shield' | 'briefcase' | 'code' | 'trophy';
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  level: string;
}

export const PROFILE = {
  monogram: 'MS',
  fullName: 'K Manvith Shetty',
  shortName: 'Manvith Shetty',
  role: 'Full-Stack Developer.',
  eyebrow: 'K Manvith Shetty —',
  location: 'Puttur, Karnataka',
  availability: 'Available for internships & projects',
  institution: 'B.E. CSE · NMAMIT',
  summary:
    'Computer Science Engineering student with hands-on full-stack experience in Java, React.js, Spring Boot, and MongoDB. Passionate about building scalable web applications, AI-powered tools, and clean user interfaces.',
  aboutParagraphs: [
    'I am currently pursuing my Bachelor of Engineering in Computer Science and Engineering at NMAM Institute of Technology (NMAMIT), building on a strong Diploma foundation from Vivekananda Polytechnic (9.08 CGPA).',
    'Through internships at Elevance Skills and The Web People, I have worked across both frontend interfaces and backend REST APIs — from Java and Spring Boot services to responsive React.js, Next.js, and TypeScript web apps integrated with AI tooling like the Gemini API.',
  ],
  email: 'manviths41@gmail.com',
  // Free key from https://web3forms.com (enter manviths41@gmail.com → check inbox)
  // Set here or as VITE_WEB3FORMS_KEY in Cloudflare Pages environment variables.
  web3formsKey: '',
  phone: '+91 73383 08031',
  phoneHref: 'tel:+917338308031',
  github: 'https://github.com/manvith-shetty18',
  githubHandle: 'manvith-shetty18',
  linkedin: 'https://www.linkedin.com/in/manvith-shetty18',
  linkedinHandle: 'manvith-shetty18',
  languages: ['English', 'Kannada', 'Hindi', 'Tulu'],
  interests: ['UI Design', 'AI', 'Open-Source Projects'],
};

export const STATS = [
  { label: 'B.E. CGPA', value: '8.30', note: 'NMAMIT' },
  { label: 'Diploma CGPA', value: '9.08', note: 'Vivekananda Poly.' },
  { label: 'Internships', value: '02', note: 'Full-Stack Web' },
  { label: 'Projects', value: '04', note: 'Shipped & Built' },
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack Web',
    subtitle: 'React, Next.js & Spring Boot',
    description:
      'End-to-end web applications engineered with clean RESTful APIs, responsive frontends, and reliable MongoDB data layers.',
    features: [
      'CRUD apps & REST API architecture',
      'Java, Spring Boot & Express backends',
      'Responsive React & Next.js interfaces',
    ],
    icon: 'code',
  },
  {
    id: 'ai-apps',
    title: 'AI-Powered Tools',
    subtitle: 'Gemini API & Agentic Workflows',
    description:
      'Practical AI integrations that bring real-time code analysis, automation, and intelligent assistance directly into web products.',
    features: [
      'Gemini AI API integration',
      'Agentic AI workflow prototypes',
      'Real-time analysis & feedback UIs',
    ],
    icon: 'sparkles',
  },
  {
    id: 'ui-design',
    title: 'UI / UX Design',
    subtitle: 'Figma & Clean Design Systems',
    description:
      'Thoughtful, minimal interfaces designed in Figma and translated into accessible, pixel-clean frontend components.',
    features: [
      'Wireframing & Figma prototypes',
      'Component-driven responsive layouts',
      'Agile tracking with Jira & Git',
    ],
    icon: 'layout',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'elevance-skills',
    role: 'Full Stack Web Development Intern',
    company: 'Elevance Skills',
    period: 'Jun 2026 — Aug 2026',
    duration: '18 Jun – 15 Aug 2026',
    current: true,
    highlights: [
      'Worked on MovieParty during the full-stack internship, gaining practical end-to-end web development experience.',
      'Contributed to a Next.js, React.js, and TypeScript application featuring modern video integration workflows.',
    ],
    tags: ['Next.js', 'React.js', 'TypeScript', 'next-video', 'Full-Stack'],
  },
  {
    id: 'the-web-people',
    role: 'Full Stack Development Intern',
    company: 'The Web People',
    period: 'Dec 2024 — Mar 2025',
    current: false,
    highlights: [
      'Developed responsive user interfaces using HTML, CSS, and JavaScript.',
      'Contributed to backend APIs and server-side logic using Java and Express.',
      'Participated in debugging, testing, and documentation to support reliable project delivery.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Java', 'Express'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'product-catalogue',
    index: '01',
    title: 'Product Catalogue Website',
    category: 'Full-Stack CRUD',
    description:
      'Full-stack product management application with CRUD operations, responsive UI, and RESTful APIs built with React and Spring Boot.',
    longDescription:
      'A complete product catalogue and management web application designed end-to-end. The UI was planned in Figma, development sprints were tracked in Jira, and the frontend communicates with Spring Boot REST APIs backed by MongoDB.',
    highlights: [
      'Complete CRUD operations with RESTful Spring Boot APIs',
      'Responsive React.js storefront and management interface',
      'MongoDB persistence layer for structured product records',
      'UI designed in Figma and workflow managed via Jira',
    ],
    tech: ['React.js', 'Spring Boot', 'Java', 'MongoDB', 'Figma', 'Jira'],
    githubUrl: 'https://github.com/manvith-shetty18',
    role: 'Full-Stack Developer & UI Designer',
  },
  {
    id: 'ai-code-reviewer',
    index: '02',
    title: 'AI Code Reviewer Application',
    category: 'AI / Developer Tool',
    description:
      'Responsive AI-powered web application integrating the Gemini API for source-code analysis and real-time improvement suggestions.',
    longDescription:
      'Built to help developers catch bugs, improve readability, and follow best practices faster. Users can submit source code through a clean interface powered by Java/Express backend endpoints and receive structured Gemini AI review feedback in real time.',
    highlights: [
      'Gemini AI API integration for automated source-code review',
      'Real-time actionable improvement suggestions',
      'Hybrid backend powered by Java and Express',
      'Planned in Figma and delivered using Jira workflows',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Java', 'Express', 'Gemini AI API', 'Figma', 'Jira'],
    githubUrl: 'https://github.com/manvith-shetty18',
    role: 'Full-Stack Developer',
  },
  {
    id: 'movie-party',
    index: '03',
    title: 'MovieParty',
    category: 'Internship Project',
    description:
      'Movie-party web application built with Next.js, React, and TypeScript featuring modern video integration during the Elevance Skills internship.',
    longDescription:
      'Developed during the Full Stack Web Development internship at Elevance Skills (June – August 2026). Focused on crafting a smooth, responsive Next.js experience with modern video playback integration via next-video.',
    highlights: [
      'Built with Next.js, React.js, and TypeScript',
      'Integrated video playback workflows using next-video',
      'Shipped as part of the Elevance Skills internship program',
    ],
    tech: ['Next.js', 'React.js', 'TypeScript', 'next-video'],
    githubUrl: 'https://github.com/manvith-shetty18',
    liveUrl: 'https://github.com/manvith-shetty18',
    role: 'Full-Stack Web Intern',
  },
  {
    id: 'deploydeck',
    index: '04',
    title: 'DeployDeck',
    category: 'Team Project · UI',
    description:
      'Collaborative deployment-focused web application where I contributed clean, user-friendly UI design improvements across the interface.',
    longDescription:
      'A team-built application centered around simplifying deployment workflows. Collaborated closely with fellow developers to refine layout clarity, visual hierarchy, and overall usability across the platform.',
    highlights: [
      'Contributed UI design improvements across key screens',
      'Collaborated within a multi-member development team',
      'Focused on clarity and usability for deployment workflows',
    ],
    tech: ['UI Design', 'Team Collaboration', 'Web Development'],
    githubUrl: 'https://github.com/manvith-shetty18',
    role: 'UI Contributor',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'agentic-ai',
    title: 'Agentic AI Application Development',
    issuer: 'L&T EduTech · 35 hours',
    badge: 'First Class',
    date: 'Sep 2026',
    icon: 'brain',
  },
  {
    id: 'advanced-excel',
    title: 'Advanced Excel for Data Analysts',
    issuer: 'Gradient Learnings',
    badge: 'Certification',
    date: 'Oct 2026',
    icon: 'bar-chart',
  },
  {
    id: 'cyber-sim',
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte / Forage',
    badge: 'Simulation',
    date: 'Jul 2026',
    icon: 'shield',
  },
  {
    id: 'elevance-cert',
    title: 'Full Stack Web Development Internship',
    issuer: 'Elevance Skills',
    badge: 'Internship',
    date: 'Aug 2026',
    icon: 'briefcase',
  },
  {
    id: 'web-people-cert',
    title: 'Full Stack Development Program',
    issuer: 'The Web People',
    badge: 'Internship',
    date: 'Mar 2025',
    icon: 'briefcase',
  },
  {
    id: 'infosys-html',
    title: 'HTML Certification',
    issuer: 'Infosys Springboard',
    badge: 'Certification',
    icon: 'code',
  },
  {
    id: 'athernex',
    title: 'Athernex Hackathon',
    issuer: 'ByteXync (DSCE) & CodeIO (BMSCE)',
    badge: 'Participant',
    icon: 'trophy',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages & Frameworks',
    items: ['Java', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Spring Boot', 'Express', 'HTML', 'CSS'],
  },
  {
    category: 'Database',
    items: ['MongoDB'],
  },
  {
    category: 'AI & Analytics',
    items: ['Gemini AI API', 'Agentic AI', 'Advanced Excel'],
  },
  {
    category: 'Tools & Workflow',
    items: ['Git', 'GitHub', 'Eclipse', 'Figma', 'Jira'],
  },
  {
    category: 'Fundamentals & Security',
    items: ['Cybersecurity Fundamentals', 'RESTful APIs', 'CRUD Architecture'],
  },
  {
    category: 'Soft Skills',
    items: ['Problem-Solving', 'Team Collaboration', 'Time Management'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'nmamit',
    degree: 'Bachelor of Engineering in Computer Science and Engineering',
    institution: 'NMAM Institute of Technology (NMAMIT)',
    period: 'Present',
    score: 'CGPA: 8.30',
    level: "Bachelor's Degree",
  },
  {
    id: 'vivekananda',
    degree: 'Diploma in Computer Science and Engineering',
    institution: 'Vivekananda Polytechnic',
    period: '2023 — 2025',
    score: 'CGPA: 9.08',
    level: 'Diploma',
  },
];

export const COURSEWORK = [
  'Data Structures',
  'Object-Oriented Programming',
  'Database Management Systems',
  'Web Technologies',
  'Software Engineering',
];
