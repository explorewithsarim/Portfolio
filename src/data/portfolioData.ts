export type SkillIconId =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'react'
  | 'typescript'
  | 'bootstrap'
  | 'mui'
  | 'tailwind'
  | 'nodejs'
  | 'express'
  | 'auth'
  | 'mongodb'
  | 'restapi'
  | 'git'
  | 'github'
  | 'vscode'
  | 'postman'
  | 'seo'
  | 'marketing'
  | 'social'
  | 'business'
  | 'saas'
  | 'nextjs'
  | 'reactnative'
  | 'expo'
  | 'sql';

export interface SkillItem {
  name: string;
  icon: SkillIconId;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export type ProjectCategory = 'All' | 'SaaS Platforms' | 'Management Systems' | 'Web Applications';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Web Development Project';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: ProjectStatus;
  summary: string;
  businessProblem: string;
  features: string[];
  techStack: string[];
  // Only populate with real, verified URLs — never invent URLs
  demoUrl?: string;
  repoUrl?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName: 'globe' | 'layers' | 'building' | 'layout-dashboard' | 'shopping-bag' | 'trending-up';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface CredentialItem {
  id: string;
  type: 'Education' | 'Training';
  title: string;
  institution: string;
  period: string;
  status: string;
  highlights: string[];
  // Add an actual image path inside /public only when a real certificate file exists
  certificateImage?: string;
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const;

export const heroTitles = [
  'Full-Stack Developer & SaaS Builder',
  'MERN Stack Developer',
  'SaaS Application Developer',
  'Frontend Developer',
];

export const aboutContent = {
  heading: 'Turning Ideas Into Real-World Solutions.',
  paragraphs: [
    "I'm Muhammad Sarim, a Computer Science undergraduate and full-stack web developer from Karachi, Pakistan. I specialize in building responsive web applications using modern JavaScript technologies.",
    'My journey started with learning web development and gradually moved towards developing complete business management systems and SaaS applications.',
    'I enjoy understanding real business problems and transforming them into practical digital solutions.',
    'My goal is to become a skilled software developer while building products that create real value for businesses.',
  ],
  highlights: [
    {
      label: 'Education',
      value: 'BS Computer Science (2nd Sem) — Virtual University of Pakistan • ICS (2025)',
    },
    {
      label: 'Professional Training',
      value: 'Modern Web & App Development (SMIT) • Digital Marketing (DigiSkills)',
    },
    {
      label: 'Core Focus',
      value: 'MERN Stack Web Apps, Multi-Tenant SaaS & Business Management Systems',
    },
    {
      label: 'Mindset',
      value: 'Problem-first engineering, clean architecture & continuous learning',
    },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive interfaces, component systems, and clean user flows.',
    items: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React.js', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Material UI', icon: 'mui' },
      { name: 'Bootstrap', icon: 'bootstrap' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Server logic, role-based access, and maintainable application architecture.',
    items: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'Authentication & Authorization', icon: 'auth' },
    ],
  },
  {
    id: 'database-apis',
    title: 'Database & APIs',
    subtitle: 'Structured data modeling and reliable RESTful communication.',
    items: [
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'REST APIs', icon: 'restapi' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Version control, API testing, and everyday development workflow.',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Postman', icon: 'postman' },
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & SEO',
    subtitle: 'Aligning technical builds with business growth and discoverability.',
    items: [
      { name: 'SEO Fundamentals', icon: 'seo' },
      { name: 'Digital Marketing', icon: 'marketing' },
      { name: 'Social Media Marketing', icon: 'social' },
      { name: 'Business Website Development', icon: 'business' },
      { name: 'SaaS Product Development', icon: 'saas' },
    ],
  },
];

export const currentlyExploringSkills: SkillItem[] = [
  { name: 'Next.js', icon: 'nextjs' },
  { name: 'React Native', icon: 'reactnative' },
  { name: 'Expo', icon: 'expo' },
  { name: 'SQL', icon: 'sql' },
];

export const projectCategories: ProjectCategory[] = [
  'All',
  'SaaS Platforms',
  'Management Systems',
  'Web Applications',
];

export const projectsData: ProjectItem[] = [
  {
    id: 'hall-booking-saas',
    title: 'Hall Booking Management SaaS',
    category: 'SaaS Platforms',
    status: 'In Progress',
    summary:
      'A multi-tenant banquet hall and marriage lawn management platform designed for Pakistani businesses.',
    businessProblem:
      'Banquet halls often struggle with manual booking registers, accidental double-bookings, fragmented advance tracking, and unclear per-event expense visibility.',
    features: [
      'Multi-tenant architecture',
      'Hall and booking management',
      'Booking calendar',
      'Double-booking prevention',
      'Advance payment tracking',
      'Expense management',
      'Customer records',
      'Financial reporting',
      'PDF/CSV reports',
      'Role-based dashboards',
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    id: 'chai-hotel-saas',
    title: 'Chai Hotel Management SaaS',
    category: 'SaaS Platforms',
    status: 'In Progress',
    summary:
      'A business management solution designed for chai hotels and dhabas in Pakistan.',
    businessProblem:
      'High-frequency tea spots and dhabas need fast order entry, reliable shift handovers, daily expense logs, and accurate tracking of customer udhaar (credit) balances.',
    features: [
      'Quick sales management',
      'Cash and digital payments',
      'Udhaar/customer ledger',
      'Partial payment tracking',
      'Shift management',
      'Daily expenses',
      'Revenue and expense reports',
      'PDF reports',
    ],
    techStack: ['MERN Stack', 'Material UI', 'REST APIs'],
  },
  {
    id: 'school-finance-saas',
    title: 'School Finance Management SaaS',
    category: 'SaaS Platforms',
    status: 'In Progress',
    summary:
      'A financial management platform designed to help schools manage their daily collections and operational expenses.',
    businessProblem:
      'Private schools need a unified ledger connecting student fee receipts, teacher payroll, and daily operational costs for transparent profit and loss reporting.',
    features: [
      'Fee collection',
      'Student payment records',
      'Teacher salary management',
      'Expense tracking',
      'Daily and monthly reports',
      'Profit and loss tracking',
      'Multi-school SaaS architecture',
    ],
    techStack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
  },
  {
    id: 'isp-management-system',
    title: 'ISP Management System',
    category: 'Management Systems',
    status: 'Completed',
    summary:
      'A full-stack ISP management system designed for internet service providers and cable operators.',
    businessProblem:
      'Local ISPs and cable operators manage recurring monthly subscriber dues across varying internet packages and require clear tracking of collections vs. network expenses.',
    features: [
      'Customer management',
      'Internet package management',
      'Monthly dues',
      'Payment tracking',
      'Revenue and expense monitoring',
      'Business financial overview',
    ],
    techStack: ['MERN Stack'],
  },
  {
    id: 'ecommerce-web-app',
    title: 'E-Commerce Web Application',
    category: 'Web Applications',
    status: 'Web Development Project',
    summary:
      'A full-stack e-commerce application developed as a web development project.',
    businessProblem:
      'Demonstrates an end-to-end online storefront with structured product browsing, secure user sessions, and administrative inventory & order controls.',
    features: [
      'Product management',
      'User authentication',
      'Admin dashboard',
      'Shopping experience',
      'Order management',
      'Product categories',
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Material UI'],
  },
];

export const servicesData: ServiceItem[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    description: 'Responsive business websites and conversion-focused landing pages.',
    deliverables: ['Responsive layouts', 'Clean modern UI', 'Fast page loading'],
    iconName: 'globe',
  },
  {
    id: 'full-stack-development',
    title: 'Full-Stack Development',
    description: 'Complete frontend and backend web applications built with the MERN stack.',
    deliverables: ['RESTful APIs', 'MongoDB data modeling', 'Role-based authentication'],
    iconName: 'layers',
  },
  {
    id: 'saas-development',
    title: 'SaaS Development',
    description: 'Business management systems and multi-tenant SaaS solutions tailored to workflows.',
    deliverables: ['Multi-tenant isolation', 'Reporting & exports', 'Operational workflows'],
    iconName: 'building',
  },
  {
    id: 'admin-dashboards',
    title: 'Admin Dashboards',
    description: 'Custom dashboards, financial tracking views, and internal management systems.',
    deliverables: ['Structured data tables', 'Financial summaries', 'PDF / CSV reporting'],
    iconName: 'layout-dashboard',
  },
  {
    id: 'ecommerce-development',
    title: 'E-commerce Development',
    description: 'Online stores with structured catalogs, cart flows, and order management.',
    deliverables: ['Product & category CRUD', 'Order lifecycle tracking', 'Admin controls'],
    iconName: 'shopping-bag',
  },
  {
    id: 'seo-digital-marketing',
    title: 'SEO & Digital Marketing',
    description: 'Foundational SEO optimization and practical digital presence improvement.',
    deliverables: ['On-page SEO structure', 'Metadata & semantics', 'Growth alignment'],
    iconName: 'trending-up',
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Understand',
    description: 'Understand the business, goals, and requirements.',
  },
  {
    step: '02',
    title: 'Plan',
    description: 'Choose the right technology and architecture.',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Build responsive, functional, and scalable solutions.',
  },
  {
    step: '04',
    title: 'Deliver',
    description: 'Test, deploy, and provide ongoing improvements.',
  },
];

export const credentialsData: CredentialItem[] = [
  {
    id: 'smit',
    type: 'Training',
    title: 'Modern Web and App Development',
    institution: 'Saylani Mass IT Training (SMIT)',
    period: 'Professional Training',
    status: 'Completed / Core Track',
    highlights: [
      'Hands-on training in modern frontend and full-stack JavaScript development',
      'Built practical web applications using React, Node.js, Express.js, and MongoDB',
    ],
  },
  {
    id: 'digiskills',
    type: 'Training',
    title: 'Digital Marketing',
    institution: 'DigiSkills Training Program',
    period: 'Professional Training',
    status: 'Certified Track',
    highlights: [
      'Fundamentals of digital marketing, SEO, and online audience positioning',
      'Applies business & marketing context directly when building client websites and SaaS',
    ],
  },
  {
    id: 'vu-bscs',
    type: 'Education',
    title: 'BS Computer Science',
    institution: 'Virtual University of Pakistan',
    period: 'Currently Pursuing (2nd Semester)',
    status: 'In Progress',
    highlights: [
      'Undergraduate computer science curriculum focused on core CS foundations',
      'Balancing formal university studies alongside real-world full-stack development',
    ],
  },
  {
    id: 'ics',
    type: 'Education',
    title: 'Intermediate in Computer Science (ICS)',
    institution: 'Higher Secondary Education',
    period: 'Completed in 2025',
    status: 'Completed',
    highlights: [
      'Completed intermediate studies with a Computer Science foundation in 2025',
      'Established early programming logic and analytical problem-solving fundamentals',
    ],
  },
];
