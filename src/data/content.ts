/**
 * All CV content lives here so the 3D monitor OS and the mobile fallback share one source.
 * Empty strings mean "not provided yet" and are hidden by the UI.
 * The referee's contact details are intentionally NOT included (public site).
 */

export interface Profile {
  name: string
  title: string
  phone: string
  email: string
  github: string
  cvUrl: string
  summary: string
}

export interface EducationItem {
  period: string
  institution: string
  qualification: string
  details: string[]
}

export interface SkillGroup {
  label: string
  items: string[]
}

export interface Project {
  name: string
  tagline: string
  context: string
  url: string
  bullets: string[]
  tech: string[]
}

export interface ExperienceItem {
  company: string
  role: string
  period: string
  url: string
  bullets: string[]
}

export interface Certification {
  issuer: string
  name: string
}

export const profile: Profile = {
  name: 'Reinhardt Lubbe',
  title: 'Software Engineer',
  phone: '0721882218',
  email: 'reinhardt.lubbe@gmail.com',
  github: '', // TODO: add GitHub profile URL
  cvUrl: '', // TODO: optional, e.g. '/Reinhardt-Lubbe-CV.pdf' in /public
  summary:
    'Motivated BSc Information Technology (Software Engineering) student with hands-on experience in software development, relational database design, SQL and backend systems. Experienced in developing data-driven applications, implementing database schemas and migrations, and building data processing and analytics solutions. Practical industry exposure through Swordfish Software, complemented by academic projects involving mobile application development, data normalisation and budget forecasting. Passionate about solving real-world problems through efficient, scalable and reliable software solutions.',
}

export const education: EducationItem[] = [
  {
    period: '2023 – 2026',
    institution: 'Eduvos',
    qualification: 'Bachelor of Science in Information Technology',
    details: [
      'Software Engineering',
      'Database Systems',
      'Web Development',
      'Network Security',
      'Mobile Application Development',
      'Systems Analysis and Design',
    ],
  },
  {
    period: '2017 – 2021',
    institution: 'Die Hoërskool Menlopark',
    qualification: 'Matriculated with 3 distinctions',
    details: [],
  },
]

export const skills: SkillGroup[] = [
  { label: 'Programming languages', items: ['Python', 'JavaScript', 'PHP', 'HTML5', 'CSS3'] },
  { label: 'Databases', items: ['PostgreSQL', 'MySQL', 'SQLite'] },
  { label: 'Frameworks & technologies', items: ['React Native', 'Expo', 'REST APIs'] },
  {
    label: 'Software & tools',
    items: ['GitHub', 'Git', 'Visual Studio Code', 'IntelliJ', 'Android Studio'],
  },
]

export const projects: Project[] = [
  {
    name: 'PIM Analytics',
    tagline: 'Data Analytics and Budget Forecasting Application',
    context: 'Final-year group project · Eduvos · 2026',
    url: '', // TODO: GitHub repository link
    bullets: [
      'Mobile-first analytics app for Planit Media that standardises advertising data from multiple platforms, generates campaign performance dashboards and supports data-driven budget forecasting.',
      'Designed and implemented the SQLite relational database schema and versioned database migrations.',
      'Developed backend services supporting data ingestion, validation, normalisation and storage.',
      'Implemented data processing logic to identify duplicates, manage invalid records and maintain data integrity.',
      'Contributed to SQL-based data aggregation and analytics functionality supporting KPI dashboards and budget forecasting.',
      'Collaborated with a three-member development team to integrate backend services with the mobile application.',
    ],
    tech: ['TypeScript', 'React Native', 'Expo', 'SQLite', 'SQL'],
  },
  {
    name: 'FluxConnect',
    tagline: 'Customer-to-Customer Marketplace',
    context: 'Software development project',
    url: '',
    bullets: [
      'Designed and developed a database-driven web application enabling users to buy and sell products directly through an online marketplace.',
      'Implemented user account management, product listings and search functionality.',
      'Developed shopping cart and order management features.',
      'Integrated relational database functionality to manage application data.',
      'Built a responsive user interface for an accessible shopping experience.',
    ],
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
  },
]

export const experience: ExperienceItem[] = [
  {
    company: 'Swordfish Software',
    role: 'Software Development and Business Systems Exposure',
    period: '2023 – Present',
    url: '', // TODO: results link
    bullets: [
      'Gained practical exposure to enterprise software development and business systems within a company providing technology solutions to the financial services and collections industries.',
      'Observed enterprise software development workflows, including system implementation, testing and client solution delivery.',
      'Gained insight into the software development lifecycle, requirements analysis and the operation of large-scale business applications.',
      'Worked alongside technical and business teams to understand how software solutions address operational challenges.',
      'Developed an understanding of enterprise applications, data management and software integration in a commercial environment.',
    ],
  },
]

export const certifications: Certification[] = [
  { issuer: 'Udemy', name: 'Python Zero to Hero' },
  { issuer: 'LearnFast', name: 'Assessor Certification' },
  { issuer: 'Eduvos', name: 'Top Achiever Certificate' },
]

export const referencesNote = 'References available on request.'
