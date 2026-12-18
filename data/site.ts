export const SITE_URL = 'https://www.marwantaha.com';
export const CV_PATH = '/Marwan_Abdelwahab_CV_2026-12.pdf';

export const SITE_META = {
  title: 'Marwan Abdelwahab | Product Engineer',
  description:
    'Frontend-first Product Engineer shipping production web and mobile products with TypeScript, React, Next.js and React Native. Strong EN/AR RTL expertise.',
};

export const SITE_HERO = {
  eyebrow: 'Senior Frontend Engineer at Teleoceans · Cairo',
  headline: 'Product Engineer',
  subtitle: 'TypeScript · React · Next.js · React Native · Web & Mobile Products',
  summary:
    'Frontend-first Product Engineer shipping production web and mobile products with TypeScript, React, Next.js and React Native. I own complete product surfaces—public sites, multi-tenant dashboards, mobile apps, APIs, auth and deployment—with strong EN/AR RTL expertise and modern AI-assisted engineering workflows.',
};

export const SITE_PROFILE = {
  name: 'Marwan Abdelwahab',
  title: 'Product Engineer',
  subtitle: 'Teleoceans · Cairo, Egypt',
  location: 'Cairo, Egypt',
  openTo: 'Open to Riyadh, Dubai & Remote',
  focus: 'Web & Mobile Products, EN/AR RTL',
};

export const SITE_CONTACT = {
  email: 'marwanabdelwahab9@gmail.com',
  phone: '+20 127 400 5584',
  phoneHref: 'tel:+201274005584',
  linkedin: 'https://linkedin.com/in/marwanabdelwahab',
  github: 'https://github.com/mrwan14',
  portfolio: 'https://www.marwantaha.com/',
};

export const NAV_LINKS = [
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
];

export type ExperienceRole = {
  title: string;
  company: string;
  dates: string;
  current?: boolean;
  bullets: string[];
};

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    title: 'Senior Frontend Engineer',
    company: 'Teleoceans',
    dates: 'Apr 2026 – Present',
    current: true,
    bullets: [
      'Build production web and mobile products for clients across SaaS, education, e-commerce and travel, including Loop, Erasmus+ Egypt, Homie and C-Trips.',
      'Develop with Next.js, React, TypeScript and React Native, supported by automated testing.',
      'Own frontend features from concept through production, including testing, debugging and optimisation.',
    ],
  },
  {
    title: 'Freelance Product & Front-End Engineer',
    company: 'Independent',
    dates: 'May 2024 – Apr 2026',
    bullets: [
      'Delivered end-to-end web and full-stack products for startups and clients across marketplaces, SaaS and content platforms.',
      'Built Qwicoo and Peak Salaries solo, from architecture to production.',
      'Designed and implemented scalable architectures with API integrations and state management.',
    ],
  },
  {
    title: 'Front-End Developer',
    company: 'Cdia Software House',
    dates: 'Sept 2023 – May 2024',
    bullets: [
      'Built and maintained scalable React.js and TypeScript applications, collaborating with design and backend teams.',
      'Optimised component rendering and asset loading to improve application performance.',
      'Developed reusable, type-safe components in TypeScript, improving maintainability and developer efficiency.',
    ],
  },
];

export const TECHNICAL_SKILLS: { category: string; items: string[] }[] = [
  {
    category: 'Core',
    items: [
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js (App Router)',
      'React Native (Expo)',
      'HTML5',
      'CSS3',
    ],
  },
  {
    category: 'UI & Styling',
    items: [
      'Tailwind CSS',
      'Material UI',
      'Radix UI',
      'Framer Motion',
      'Design Systems',
      'EN/AR RTL/LTR',
    ],
  },
  {
    category: 'State & Data',
    items: ['TanStack Query', 'Redux', 'Zustand', 'React Hook Form', 'Zod'],
  },
  {
    category: 'Backend & Delivery',
    items: [
      'REST APIs',
      'Supabase',
      'PostgreSQL',
      'Firebase',
      'Strapi',
      'Auth',
      'Git/GitHub',
      'Vercel',
      'Docker',
      'Vitest',
      'Jest',
      'Maestro',
      'AI-Assisted Workflows',
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor's Degree in Software Engineering",
  dates: '2019 – 2023',
  school: 'Faculty of Computers and Artificial Intelligence, Helwan University',
  project: 'Graduation Project: Korek App — Vehicle Management System',
};

export const LANGUAGES = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Advanced' },
];
