import kikiTechStore from '@/assets/projects/kiki-tech-store.webp';
import pescando from '@/assets/projects/pescando.webp';

export type ProjectImage = { src: string; width: number; height: number; alt: string };

export type ProjectLinks = {
  demo?: string;
  repo?: string;
  repoServer?: string;
  video?: string;
};

export type Project = {
  /** Also the anchor: #project-<id> */
  id: string;
  title: string;
  kind: 'case-study' | 'featured' | 'other';
  status: 'done' | 'in-progress' | 'placeholder';
  /** One or two sentences: what it is and what it solves */
  summary: string;
  /** The technical parts worth telling */
  highlights?: string[];
  /** What I did, above all in team projects */
  role?: string;
  team?: string;
  context?: string;
  note?: string;
  /** Only for case studies */
  sections?: { title: string; text: string }[];
  tech: string[];
  links: ProjectLinks;
  image?: ProjectImage;
};

export const projectAnchor = (id: string) => `project-${id}`;

export const projects: Project[] = [
  {
    id: 'mymemoriesmedia',
    title: 'Sales and support automation for MyMemoriesMedia',
    kind: 'case-study',
    status: 'done',
    context: 'A photo and video company in the US · Jun 2026 – Present',
    summary: 'Sales and support automations in n8n for a photo and video company in the US.',
    // TODO(kiki): métricas reales del caso de estudio, si las hay. Sumarlas acá como una sección más.
    sections: [
      {
        title: 'The problem',
        text: 'Leads from WhatsApp and calls had to be answered, qualified and scheduled by hand.',
      },
      {
        title: 'What I built',
        text: 'Sales and support automations in n8n Cloud connecting WhatsApp (Meta API), Kommo CRM, a Retell AI voice agent, OpenAI, Google Calendar, Gmail and Cloudinary.',
      },
      {
        title: 'What I found',
        text: 'Auditing the existing workflow, I caught an API key exposed in a config node and two bugs, one of them an empty notes array that silently dropped data.',
      },
      {
        title: 'What I left',
        text: 'An onboarding guide so the next person can understand and maintain the system.',
      },
    ],
    tech: ['n8n Cloud', 'WhatsApp (Meta API)', 'Kommo CRM', 'Retell AI', 'OpenAI', 'Google Calendar', 'Gmail', 'Cloudinary'],
    links: {},
    image: undefined, // TODO(kiki): imagen del caso de estudio (diagrama del flujo o capturas, con datos tapados)
  },
  {
    id: 'kiki-tech-store',
    title: 'Kiki Tech Store',
    kind: 'featured',
    status: 'done',
    summary:
      'E-commerce with Google OAuth 2.0 login, Mercado Pago Checkout Pro payments and MongoDB Atlas. Global state with Context API, no extra libraries.',
    note: 'Front end on Vercel, back end on Railway.',
    tech: ['React', 'TypeScript', 'Tailwind', 'shadcn/ui', 'Node.js', 'Express', 'MongoDB Atlas', 'Mercado Pago SDK'],
    links: {
      demo: 'https://kiki-tech-store.vercel.app/',
      repo: 'https://github.com/razzolinik/kiki-tech-store',
    },
    image: {
      src: kikiTechStore,
      width: 1200,
      height: 730,
      alt: 'Home page of Kiki Tech Store: the headline "tech con personalidad" next to a pink desk setup',
    },
  },
  {
    id: 'pescando',
    title: 'Pescando',
    kind: 'featured',
    status: 'done',
    team: 'Team of 5',
    context: 'Fundación Pescar 2025',
    summary: 'Habit tracker with community features and an AI assistant that helps users organize their habits.',
    highlights: [
      'JWT auth, Google login with Passport, bcrypt, user and admin roles',
      'Image uploads to Cloudinary and emails with Nodemailer',
      'Forms validated with Zod, charts with Recharts',
    ],
    role: 'The original idea and the visual design were mine (designed in Figma with the team). We worked by feature in sprints; I organized the work and split the tasks, built the habits module and added a Pomodoro timer.',
    tech: ['React', 'Vite', 'Tailwind', 'TanStack Query', 'Node.js', 'Express', 'MongoDB', 'Vercel AI SDK'],
    links: {
      repo: 'https://github.com/LautaroZ01/pescando-client',
      repoServer: 'https://github.com/LautaroZ01/pescando-server',
      video: '', // TODO(kiki): link a la publicación de LinkedIn con el video
    },
    image: {
      src: pescando,
      width: 1200,
      height: 564,
      alt: 'Pescando dashboard with the progress of the day, the current streak and the list of habits',
    },
  },
  {
    id: 'hermanos-jota',
    title: 'Mueblería Hermanos Jota',
    kind: 'featured',
    status: 'done',
    team: 'Team project',
    context: 'Full Stack Web Developer course, ITBA',
    summary:
      'Furniture e-commerce with separate frontend and REST API: catalog, product detail, cart and product management.',
    role: 'We worked by feature in sprints. I set up the deploy, built the shopping cart and improved the design.', // TODO(kiki): completar el detalle de mi parte en Hermanos Jota
    note: "The API runs on Render's free plan, so the first request can take about a minute.",
    tech: ['React 19', 'React Router 7', 'Node.js', 'Express 5', 'MongoDB', 'Mongoose'],
    links: {
      demo: 'https://muebleria-hermanos-jota-sigma.vercel.app',
      repo: 'https://github.com/gianellaromero/muebleria-hermanos-jota',
    },
    image: undefined, // TODO(kiki): imagen de preview de Hermanos Jota
  },
  {
    id: 'appointments',
    // TODO(kiki): nombre, repo, demo e imagen del sistema de turnos
    title: 'Multi-business appointment manager',
    kind: 'featured',
    status: 'in-progress',
    summary:
      'Appointment manager for vets, salons and beauty centers: setup by business type, front desk agenda, online booking with deposits, WhatsApp reminders through n8n.',
    tech: ['React', 'TypeScript', 'Java 21', 'Spring Boot', 'PostgreSQL', 'n8n'],
    links: {},
  },
  {
    id: 'tracker-universitario',
    title: 'Tracker universitario',
    kind: 'other',
    status: 'done',
    summary: 'Personal tracker for my degree: prerequisites, deadlines, exams, calendar export to .ics.',
    tech: ['React', 'TypeScript', 'Vite'],
    links: {
      demo: '', // TODO(kiki): demo del tracker (el repo tiene cargado https://tracker-universitario.vercel.app)
      repo: 'https://github.com/razzolinik/tracker-universitario',
    },
  },
  {
    id: 'tu-volkswagen-hoy',
    title: 'Tu Volkswagen hoy',
    kind: 'other',
    status: 'done',
    summary: 'Website for a real sales advisor, with custom domain setup.',
    tech: ['React', 'TypeScript', 'Tailwind', 'shadcn/ui'],
    links: {
      demo: '', // TODO(kiki): https://razzoliniventas.com/ no resuelve (dominio inexistente). Volver a cargarlo cuando ande
      repo: 'https://github.com/razzolinik/razzolini-vw',
    },
  },
  {
    id: 'cometa',
    title: 'Cometa',
    kind: 'other',
    status: 'done',
    team: 'Team of 2',
    summary: 'Stock and booking bot built as a state machine, with as-is and to-be BPMN diagrams.',
    tech: ['Node.js', 'BPMN'],
    links: { repo: 'https://github.com/razzolinik/cometa-automatizacion' },
  },
  {
    id: 'bd2-logistica',
    title: 'BD II Logística',
    kind: 'other',
    status: 'done',
    team: 'Team of 2',
    summary: 'MongoDB Atlas data layer with services, logical deletes and integration tests.',
    tech: ['Node.js', 'Mongoose', 'MongoDB Atlas'],
    links: { repo: 'https://github.com/RealAngelFerTorres/UTN-TPI-BDII-Logistica' },
  },
  {
    id: 'sales-analysis',
    title: 'Sales analysis',
    kind: 'other',
    status: 'done',
    team: 'Team of 3',
    summary: 'Python sales analysis for a small business, on simulated data; I led a team of 3.',
    tech: ['Python'],
    links: { repo: 'https://github.com/razzolinik/PROYECTO-DEV' },
  },
  {
    id: 'duelo-logico',
    title: 'Duelo Lógico',
    kind: 'other',
    status: 'done',
    summary: 'Python and Tkinter game that classifies propositions with truth tables.',
    tech: ['Python', 'Tkinter'],
    links: { repo: 'https://github.com/razzolinik/duelo-logico' },
  },
];

export const caseStudies = projects.filter((project) => project.kind === 'case-study');
export const featuredProjects = projects.filter((project) => project.kind === 'featured');
export const otherProjects = projects.filter((project) => project.kind === 'other');
