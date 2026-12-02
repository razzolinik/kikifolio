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
  /** What I did, above all in team projects */
  role?: string;
  team?: string;
  context?: string;
  note?: string;
  /** Only for case studies */
  finding?: string;
  sections?: { title: string; text: string }[];
  tech: string[];
  links: ProjectLinks;
  image?: ProjectImage;
};

export const projectAnchor = (id: string) => `project-${id}`;

export const projects: Project[] = [
  {
    id: 'mymemoriesmedia',
    title: 'An automation, and the key I found along the way',
    kind: 'case-study',
    status: 'done',
    context: 'Sales and support for MyMemoriesMedia, a photo and video company in the US.',
    summary: 'Sales and support automations in n8n for a photo and video company in the US.',
    finding: 'An API key, exposed in a config node.',
    // TODO(kiki): métricas reales del caso de estudio, si las hay. Sumarlas acá como una sección más.
    sections: [
      {
        title: 'The problem',
        text: 'Leads from WhatsApp and calls were answered, qualified and scheduled by hand.',
      },
      {
        title: 'What I built',
        text: 'n8n flows that connect WhatsApp, the CRM, a voice agent and the calendar.',
      },
      {
        title: 'What I found',
        text: 'Besides the key, two bugs. One was an empty notes array that silently dropped data.',
      },
      {
        title: 'What I left',
        text: 'An onboarding guide, so the next person can maintain it without guessing.',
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
    summary: 'Online store for a made-up tech brand. It covers the whole trip, from Google login to Mercado Pago checkout.',
    role: 'Design and full-stack development.',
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
    summary: 'Habit tracker with a community and an AI assistant, for people who start on Monday and forget by Thursday.',
    role: 'The idea and the visual design. I organized the work, built the habits module and added a Pomodoro timer.',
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
    summary: 'Furniture store with its own REST API, from the catalog to product management.',
    role: 'Deploy, shopping cart and design improvements.', // TODO(kiki): completar el detalle de mi parte en Hermanos Jota
    note: "The API naps on Render's free plan. First load can take a minute.",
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
    summary: 'Bookings for vets, salons and beauty centers, with deposits and WhatsApp reminders.',
    tech: ['React', 'TypeScript', 'Java 21', 'Spring Boot', 'PostgreSQL', 'n8n'],
    links: {},
  },
  {
    id: 'tracker-universitario',
    title: 'Tracker universitario',
    kind: 'other',
    status: 'done',
    summary: 'Prerequisites, deadlines and exams of my degree, exported to my calendar.',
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
    summary: 'One of my first: a site for a real sales advisor. The domain has since retired.',
    tech: ['React', 'TypeScript', 'Tailwind', 'shadcn/ui'],
    links: { repo: 'https://github.com/razzolinik/razzolini-vw' },
  },
  {
    id: 'cometa',
    title: 'Cometa',
    kind: 'other',
    status: 'done',
    team: 'Team of 2',
    summary: 'Stock and booking bot built as a state machine, with BPMN diagrams.',
    tech: ['Node.js', 'BPMN'],
    links: { repo: 'https://github.com/razzolinik/cometa-automatizacion' },
  },
  {
    id: 'bd2-logistica',
    title: 'BD II Logística',
    kind: 'other',
    status: 'done',
    team: 'Team of 2',
    summary: 'Data layer with services, logical deletes and integration tests.',
    tech: ['Node.js', 'Mongoose', 'MongoDB Atlas'],
    links: { repo: 'https://github.com/RealAngelFerTorres/UTN-TPI-BDII-Logistica' },
  },
  {
    id: 'sales-analysis',
    title: 'Sales analysis',
    kind: 'other',
    status: 'done',
    summary: 'Sales of a small business, on simulated data. I led a team of 3.',
    tech: ['Python'],
    links: { repo: 'https://github.com/razzolinik/PROYECTO-DEV' },
  },
  {
    id: 'duelo-logico',
    title: 'Duelo Lógico',
    kind: 'other',
    status: 'done',
    summary: 'A game that classifies propositions with truth tables. Logic, but fun.',
    tech: ['Python', 'Tkinter'],
    links: { repo: 'https://github.com/razzolinik/duelo-logico' },
  },
];

export const caseStudies = projects.filter((project) => project.kind === 'case-study');
export const featuredProjects = projects.filter((project) => project.kind === 'featured' && project.status === 'done');
export const upcomingProjects = projects.filter((project) => project.kind === 'featured' && project.status !== 'done');
export const otherProjects = projects.filter((project) => project.kind === 'other');
