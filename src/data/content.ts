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
  /** Profile photo in /public. Falls back to initials if the file is missing. */
  photoUrl: string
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

/** Diagram components available to project sections (see src/os/diagrams). */
export type DiagramId = 'pim-flow' | 'pim-architecture'

export interface ProjectSection {
  title: string
  /** Optional diagram shown above the items. */
  diagram?: DiagramId
  items: string[]
}

export interface Project {
  name: string
  tagline: string
  context: string
  /** Source repository. */
  url: string
  /** Live site, if the project is deployed. */
  liveUrl?: string
  /** One-paragraph overview. */
  summary?: string
  /** Short facts shown as tiles, e.g. { value: '19', label: 'SQLite tables' }. */
  stats?: { value: string; label: string }[]
  /** Always-visible key points. */
  bullets: string[]
  /** Longer detail, shown when the card is expanded. */
  sections?: ProjectSection[]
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
  /** Certificate scan in /public/certificates. The viewer shows a placeholder if it is missing. */
  image: string
  /** Full title and date as printed on the certificate, shown in the viewer. */
  detail?: string
}

export const profile: Profile = {
  name: 'Reinhardt Lubbe',
  title: 'Software Engineer',
  phone: '0721882218',
  email: 'reinhardt.lubbe@gmail.com',
  github: 'https://github.com/reinhardtlubbe',
  cvUrl: '/Reinhardt-Lubbe-CV.pdf', // public/ copy WITHOUT the references section
  photoUrl: '/profile.png',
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
  {
    label: 'Programming languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'PHP', 'HTML5', 'CSS3'],
  },
  { label: 'Databases', items: ['PostgreSQL', 'Supabase', 'MySQL', 'SQLite'] },
  {
    label: 'Frameworks & libraries',
    items: [
      'React',
      'Next.js',
      'React Native',
      'Expo',
      'Tailwind CSS',
      'Three.js',
      'React Three Fiber',
      'GSAP',
      'Zod',
      'REST APIs',
    ],
  },
  {
    label: 'APIs & integrations',
    items: ['Paystack payments', 'Google Calendar API', 'Resend email', 'OAuth 2.0', 'Webhooks'],
  },
  {
    label: 'Data & backend',
    items: [
      'Relational schema design',
      'Row-level security',
      'Versioned migrations',
      'Data validation & normalisation',
      'Transactions & data integrity',
      'Role-based access control',
    ],
  },
  { label: 'Testing', items: ['Jest', 'ts-jest'] },
  {
    label: 'Software & tools',
    items: ['Git', 'GitHub', 'Vite', 'Vercel', 'Visual Studio Code', 'IntelliJ', 'Android Studio'],
  },
]

export const projects: Project[] = [
  {
    name: 'PIM Analytics',
    tagline: 'Offline-first data ingestion, analytics and budget forecasting for paid media',
    context: 'Final-year group project · Eduvos · 2026 · built for PlanIt Media',
    url: 'https://github.com/reinhardtlubbe/pim-analytics',
    summary:
      'A React Native app that turns CSV and Excel exports from advertising platforms (Meta and TikTok) into one consistent local dataset. Users inspect a file, confirm its column mapping, validate and process the rows, review exceptions, analyse campaign performance and model future budget allocations, all on the device with no application server.',
    stats: [
      { value: '19', label: 'SQLite tables' },
      { value: '76/76', label: 'tests passing' },
      { value: '0', label: 'backend servers' },
      { value: '3', label: 'person team' },
    ],
    bullets: [
      'Owned the database and backend/data-processing areas in a three-person team.',
      'Designed the relational SQLite schema (constraints, indexes, triggers) and its versioned migration path.',
      'Built the ingestion → validation → normalisation → persistence pipeline, with duplicate detection and quarantine.',
      'Laid the SQL reporting and data-access foundations used by the analytics and forecasting features.',
    ],
    sections: [
      {
        title: 'My contribution',
        items: [
          'Designed and implemented the relational SQLite schema, constraints, indexes and versioned migrations.',
          'Built database initialisation, reference-data seeding, serialised transactions and interrupted-run recovery.',
          'Developed service-layer workflows for ingestion, validation, normalisation, persistence, duplicate detection and quarantine.',
          'Supported mapping confirmations, processing history, auditability and SQL-backed reporting.',
          'Implemented the data-access and processing foundations used by analytics and forecasting.',
        ],
      },
      {
        title: 'Application flow',
        diagram: 'pim-flow',
        items: [],
      },
      {
        title: 'Data pipeline',
        items: [
          'Imports .csv and .xlsx files up to 25 MB, checking file type, signature and size, and rejecting repeat uploads by SHA-256 hash.',
          'Detects the header row, blank and summary rows, and whether the export comes from Meta, TikTok or Google Ads.',
          'Suggests column mappings to a single standard media-record model; approved mappings are stored as immutable confirmations so every run is reproducible.',
          'Processes rows in chunks of 500: parses dates and metrics, standardises platforms and placements, classifies objectives and converts spend to ZAR with dated exchange rates.',
          'Quarantines invalid rows and exact duplicates (SHA-256 fingerprints) with their original values and reasons; flags likely business-key duplicates for review.',
          'Persists records, issues, totals and audit events in one SQLite transaction (mutex-serialised, BEGIN IMMEDIATE, savepoints); reprocessing supersedes older runs and interrupted runs are recovered on startup.',
        ],
      },
      {
        title: 'Analytics & forecasting',
        items: [
          'Filterable results by supplier, client, account, platform, campaign type, month or run, with CSV/XLSX export.',
          'Historical CPC, CPM, CTR and conversion-rate metrics from 3-, 6- or 12-month baselines.',
          'Seasonal CPC adjustment with 12+ months of history, and variability bands around estimates.',
          'Log-log spend-to-click model for diminishing returns, an efficiency-weighted recommended budget split, and manual allocations that must total 100%.',
        ],
      },
      {
        title: 'System architecture',
        diagram: 'pim-architecture',
        items: [
          'Layered and fully local: screens call services through navigation and state; services own all ingestion, processing, reporting and forecasting logic; there is no remote API.',
        ],
      },
      {
        title: 'Database & security',
        items: [
          '19 tables covering reference data, identity and access, ingestion and mapping, processing and quality, and forecasting.',
          'Foreign keys, check and unique constraints, partial unique indexes and triggers enforce rules such as one active run per file.',
          'PBKDF2-HMAC-SHA-256 password hashing, hashed random session tokens with 7-day expiry, and SecureStore token storage.',
          'Administrator, Analyst and Viewer roles; parameterised SQL throughout the service layer.',
        ],
      },
    ],
    tech: [
      'TypeScript',
      'SQL',
      'React Native',
      'React',
      'Expo',
      'SQLite',
      'React Navigation',
      'Papa Parse',
      'SheetJS',
      'Jest',
    ],
  },
  {
    name: 'Elegance by Yvonne',
    tagline: 'Booking and payments website for a nail studio in Lynnwood, Pretoria',
    context: 'Full-stack web project · 2026',
    // The repository is private, so only the live site is linked.
    url: '',
    liveUrl: 'https://elegance-by-yvonne.vercel.app',
    summary:
      'A booking website built for a real nail studio. Clients browse the gallery and price list, pick services and a time from live availability, and pay a deposit online; the owner runs everything from an admin dashboard, with payments, refunds, calendar sync and emails handled automatically.',
    stats: [
      { value: '11', label: 'Postgres tables' },
      { value: '4', label: 'third-party integrations' },
      { value: '50%', label: 'deposit paid online' },
      { value: '24h', label: 'automatic refund window' },
    ],
    bullets: [
      'Built a full-stack Next.js 16 (App Router) site on Supabase Postgres, Auth and Storage, with row-level security policies on the data.',
      'Designed a booking wizard with per-nail service quantities and live availability from working hours, time off, existing bookings and the owner’s Google Calendar.',
      'Integrated Paystack for 50% deposits, webhook-confirmed payments, online balance payments and policy-based automatic refunds.',
      'Built an admin dashboard for bookings, hours, time off, booking rules, services and prices, gallery uploads and site content.',
    ],
    sections: [
      {
        title: 'Booking & availability',
        items: [
          'Available slots = working hours − time off − existing bookings − busy times in her Google Calendar, with no same-day bookings and a buffer after each client.',
          'Guests or signed-in clients can book; a slot is held for 30 minutes while the deposit is paid.',
          'Clients manage bookings from their account or a secure emailed link: add to calendar (.ics), reschedule, cancel, or pay the balance.',
        ],
      },
      {
        title: 'Payments & cancellation policy',
        items: [
          'The configurable deposit (default 50%) is paid online through Paystack; payments are confirmed by webhook.',
          'Cancelling or rescheduling more than 24 hours ahead refunds the deposit automatically; later cancellations keep it, matching the studio’s policy.',
          'If the studio cancels, everything paid online is refunded; any outstanding balance triggers an emailed payment link.',
        ],
      },
      {
        title: 'Admin dashboard',
        items: [
          'Complete bookings with a final total, record in-person payments, and mark no-shows or cancel and refund.',
          'Manage working hours, time off, booking rules, the Google Calendar connection, services and prices, gallery images and site content.',
        ],
      },
      {
        title: 'Platform & integrations',
        items: [
          'Supabase Postgres schema with 11 tables, row-level security policies, versioned migrations and seed data from the studio’s price list.',
          'Google Calendar via OAuth (free/busy and events), Resend for branded confirmation, reminder, cancellation and refund emails.',
          'Deployed on Vercel with a daily cron job for reminder emails; Zod validates inputs on the server.',
        ],
      },
    ],
    tech: [
      'TypeScript',
      'Next.js',
      'React',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Paystack',
      'Google Calendar API',
      'Resend',
      'Zod',
      'Vercel',
    ],
  },
  {
    name: 'Interactive 3D Desk Portfolio',
    tagline: 'This website: a 3D desk scene with a working desktop OS on its monitor',
    context: 'Personal project · 2026',
    url: 'https://github.com/reinhardtlubbe/3d-desk-portfolio',
    liveUrl: 'https://3d-desk-portfolio.vercel.app',
    summary:
      'An interactive portfolio rendered in the browser. Visitors look around a softly lit desk built entirely from code (no 3D models), sit down at the monitor, and browse this CV in a macOS-style desktop that runs as live React on the screen.',
    bullets: [
      'Built the scene with Three.js through React Three Fiber: limited orbit, bloom post-processing, and a lamp that cross-fades the room between two lighting moods.',
      'Animated a GSAP camera transition to a seated view that sizes the screen to any window shape.',
      'Rendered the desktop as real, interactive React on the 3D monitor, with draggable, minimisable windows and a dock.',
      'Lazy-loaded the 3D engine so the first paint needs under 90 kB of JavaScript, with a 2D fallback for phones and touch devices.',
      'Added keyboard navigation, reduced-motion support and SEO metadata; deployed on Vercel with automatic deploys from GitHub.',
    ],
    tech: ['TypeScript', 'React', 'Three.js', 'React Three Fiber', 'GSAP', 'Vite', 'Vercel'],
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

/** Drop the scans into public/certificates/ using exactly these filenames. */
export const certifications: Certification[] = [
  {
    issuer: 'Udemy',
    name: 'Python Zero to Hero',
    image: '/certificates/python-zero-to-hero.png',
    detail: 'The Complete Python Bootcamp From Zero to Hero in Python · 22 hours · August 2024',
  },
  {
    issuer: 'LearnFast',
    name: 'Assessor Certification',
    image: '/certificates/assessor-certification.png',
    detail: 'OD-ETDP Assessor · October 2024',
  },
  {
    issuer: 'Eduvos',
    name: 'Top Achiever Certificate',
    image: '/certificates/top-achiever.png',
    detail: 'Top Achiever Award, Block 3 · November 2026',
  },
]

export const referencesNote = 'References available on request.'

/** 3D models used in the scene. All CC BY 4.0, which requires this visible attribution. */
export interface ModelCredit {
  title: string
  author: string
  authorUrl: string
  source: string
}

export const MODEL_LICENSE = { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' }

export const modelCredits: ModelCredit[] = [
  {
    title: 'Headphones',
    author: 'j',
    authorUrl: 'https://sketchfab.com/gmanfromhl2',
    source: 'https://sketchfab.com/3d-models/headphones-77cf27e3b72540929ad02cc44f4f806b',
  },
  {
    title: 'Magic Trackpad 2',
    author: 'EwanLejkowski',
    authorUrl: 'https://sketchfab.com/EwanLejkowski',
    source: 'https://sketchfab.com/3d-models/magic-trackpad-2-2757ac3ae4614f2cb9f4ff255c72a807',
  },
  {
    title: 'Assignment 8: Plant',
    author: 'Teague McGinn',
    authorUrl: 'https://sketchfab.com/mcginn3',
    source: 'https://sketchfab.com/3d-models/assignment-8-plant-4e4e9400cb95484e874daf37fa1a3f18',
  },
  {
    title: 'ps5 controller',
    author: 'Fred Drabble',
    authorUrl: 'https://sketchfab.com/FredDrabble',
    source: 'https://sketchfab.com/3d-models/ps5-controller-f75caead1dc1474195eb32a7f4c71117',
  },
  {
    title: 'Wristwatch',
    author: 'SamRi',
    authorUrl: 'https://sketchfab.com/Samiri',
    source: 'https://sketchfab.com/3d-models/wristwatch-b2cebe689c7b4010b6f87c3ad3ceb1a5',
  },
]
