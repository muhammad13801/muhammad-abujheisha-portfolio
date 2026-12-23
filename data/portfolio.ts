/**
 * EDIT THIS FILE to add or update portfolio content.
 * Keep project images in /public/images and reference them as /images/filename.webp.
 */
export const profile = {
  name: 'Muhammad Rawhi AbuJheisha',
  shortName: 'Muhammad AbuJheisha',
  role: 'Full-Stack Mobile & Web Developer',
  location: 'Palestine',
  email: 'muhammad13801@gmail.com',
  phone: '+970 568 619 642',
  summary: 'I turn ideas into complete digital products — from thoughtful interfaces and reliable APIs to databases, integrations, and deployment.',
  linkedin: 'https://www.linkedin.com/in/muhammad-abujheisha-823356372/',
  github: 'https://github.com/muhammad13801',
  cv: '/Muhammad_AbuJheisha_Resume.pdf',
};

export const skills = [
  { category: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'Java', 'SQL'] },
  { category: 'Mobile & Frontend', items: ['React Native', 'Expo', 'React Navigation', 'HTML', 'CSS'] },
  { category: 'Backend & APIs', items: ['Node.js', 'Express.js', 'ASP.NET Core', 'REST API design'] },
  { category: 'Data & Cloud', items: ['PostgreSQL', 'MySQL', 'Supabase', 'Vercel'] },
  { category: 'Integrations & Quality', items: ['Stripe', 'Google Maps API', 'Leaflet', 'OpenStreetMap', 'Postman', 'Manual/UI testing'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
];

export const projects = [
  {
    slug: 'hmoola',
    name: 'Hmoola',
    eyebrow: 'Full-stack mobile platform · Team project',
    description: 'A bilingual transport and land-rental platform connecting customers, truck owners, and land owners through listings, requests, matching, and approval workflows.',
    contribution: 'Mobile app development and REST API integration, authentication, listings, request workflows, and location selection.',
    stack: ['React Native', 'Expo Router', 'TypeScript', 'ASP.NET Core', 'JWT', 'Leaflet', 'OpenStreetMap'],
    repository: 'https://github.com/HMOOLA-Team/mobile',
    image: '/images/hmoola-preview.svg',
    status: 'In development',
    featured: true,
  },
  {
    slug: 'vegahall',
    name: 'VegaHall',
    eyebrow: 'Full-stack mobile application · Graduation project',
    description: 'An event hall booking platform connecting customers and hall owners, with customer, owner, and admin experiences plus integrated payments and notifications.',
    contribution: 'Designed, built, and deployed the application end-to-end, including admin tooling, payment flow, media uploads, and backend reliability fixes.',
    stack: ['React Native', 'Expo', 'Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Supabase', 'Stripe', 'Vercel'],
    repository: 'https://github.com/muhammad13801/VegaHall',
    live: 'https://vega-hall.vercel.app',
    image: '/images/vegahall-preview.svg',
    status: 'Deployed',
    featured: true,
  },
  {
    slug: 'scientific-calculator',
    name: 'Scientific Calculator',
    eyebrow: 'Mobile application',
    description: 'A React Native calculator with scientific operations, persistent calculation history, and a live JOD/ILS currency converter.',
    contribution: 'Built the mobile experience, local history persistence, and exchange-rate API integration.',
    stack: ['React Native', 'Expo', 'AsyncStorage', 'REST API'],
    repository: 'https://github.com/muhammad13801/CalculatorApp',
    image: '/images/calculator-preview.svg',
    status: 'Completed',
    featured: false,
  },
  {
    slug: 'electronics-storefront',
    name: 'E-Commerce Storefront UI',
    eyebrow: 'Frontend design',
    description: 'A responsive storefront interface for an electronics shop, focused on clear product presentation and a clean shopping layout.',
    contribution: 'Designed and implemented the responsive interface.',
    stack: ['HTML', 'CSS'],
    repository: 'https://github.com/muhammad13801/The-911-Electro',
    image: '/images/storefront-preview.svg',
    status: 'Completed',
    featured: false,
  },
];

export const experience = [
  { role: 'Software Quality Assurance Intern', company: 'Arab Code Academy · Remote', period: 'Sep 2025 – Dec 2025', details: ['Performed manual UI testing across web applications.', 'Documented bugs and usability issues and tracked defects through a bug-reporting platform.', 'Gained practical experience with structured test execution and software quality workflows.'] },
  { role: 'Additional Experience', company: 'Retail, hospitality & manufacturing', period: '2017 – 2025', details: ['Worked across retail, kitchen, factory, and freelance building-assistant roles, developing reliability, adaptability, and a strong work ethic.'] },
];

export const educationAndCertificates = [
  { name: 'Problem Solving (Intermediate)', issuer: 'Gaza Sky Geeks', period: 'Aug 2025 – Nov 2025', detail: '60-hour training in algorithms, logical thinking, and efficient approaches to programming challenges.' },
];

export const languages = ['Arabic — Native', 'English — Professional working proficiency'];
