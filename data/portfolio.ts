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
  summary: 'Full-stack mobile and web developer focused on React Native, Node.js, TypeScript, PostgreSQL, APIs, integrations, and quality-minded delivery.',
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
    description: 'An Arabic/English transport and land-rental platform with unified customer, truck-owner, and land-owner accounts, listings, image uploads, request matching, rental workflows, and admin approvals.',
    contribution: 'Developed the React Native app, integrated REST APIs and JWT sessions, implemented email OTP authentication, and built location selection with Leaflet and OpenStreetMap.',
    stack: ['React Native', 'Expo Router', 'TypeScript', 'ASP.NET Core', 'JWT', 'Leaflet', 'OpenStreetMap'],
    image: '/logos/hmoola-logo.png',
    status: 'In development',
    featured: true,
  },
  {
    slug: 'vegahall',
    name: 'VegaHall',
    eyebrow: 'Full-stack mobile application · Graduation project',
    description: 'An Arabic-language hall booking platform built end-to-end with customer, owner, and admin experiences, Stripe payments, media uploads, and cloud hosting.',
    contribution: 'Built the admin hall-approval panel with grouped media, license verification, amenities, and Google Maps coordinates; made payment and media submission atomic and fixed backend and API integration defects.',
    stack: ['React Native', 'Expo', 'Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Supabase', 'Stripe', 'Vercel'],
    repository: 'https://github.com/muhammad13801/VegaHall',
    live: 'https://vega-hall.vercel.app',
    demo: 'https://drive.google.com/file/d/1D44vOe_1T_VRmG0FXxmWFFYLDuAVgT1_/view',
    image: '/logos/vegaHall-logo.png',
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
    demo: 'https://www.youtube.com/watch?v=1G2KpvWAAtY',
    image: undefined,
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
    live: 'https://muhammad13801.github.io/The-911-Electro/',
    demo: 'https://www.youtube.com/watch?v=916kscZG_J4',
    image: '/logos/store-logo.jpg',
    status: 'Completed',
    featured: false,
  },
  {
    slug: 'database-management-system',
    name: 'Database Management System',
    eyebrow: 'Database development',
    description: 'A MySQL-based records system using structured queries and optimized data retrieval, alongside the PostgreSQL data layer used by VegaHall.',
    contribution: 'Built the records system and implemented the PostgreSQL layer for the hall booking platform.',
    stack: ['MySQL', 'PostgreSQL', 'SQL'],
    image: undefined,
    status: 'Completed',
    featured: false,
  },
  {
    slug: 'data-analysis-algorithmic-problem-solving',
    name: 'Data Analysis & Algorithmic Problem Solving',
    eyebrow: 'Data analysis · Spark Academy',
    description: 'Ongoing practice combining Python data analysis with algorithmic problem solving and data structures.',
    contribution: 'Analyzed datasets with Pandas and Matplotlib and solved 100+ C++ problems focused on data structures and efficiency.',
    stack: ['Python', 'Pandas', 'Matplotlib', 'C++', 'Algorithms'],
    image: undefined,
    status: 'Ongoing',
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
