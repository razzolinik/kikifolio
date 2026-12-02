import { projectAnchor } from './projects';

export type Capability = {
  id: string;
  title: string;
  includes: string[];
  proof: { label: string; href: string }[];
};

const proof = (label: string, projectId: string) => ({ label, href: `#${projectAnchor(projectId)}` });

export const capabilities: Capability[] = [
  {
    id: 'full-stack',
    title: 'Full-stack development',
    includes: ['React', 'TypeScript', 'Node.js', 'Express', 'Java', 'REST APIs'],
    proof: [
      proof('Kiki Tech Store', 'kiki-tech-store'),
      proof('Pescando', 'pescando'),
      proof('Hermanos Jota', 'hermanos-jota'),
    ],
  },
  {
    id: 'automation',
    title: 'Automation',
    includes: ['n8n', 'webhooks', 'Meta / WhatsApp API', 'Kommo', 'Retell AI', 'OpenAI'],
    proof: [proof('Automation case study', 'mymemoriesmedia')],
  },
  {
    id: 'security-qa',
    title: 'Security & QA',
    includes: [
      'Workflow audits',
      'manual QA (xAcademy)',
      'GRC (IBM)',
      'Cisco Intro to Cybersecurity (in progress)',
    ],
    proof: [proof('The exposed API key I caught', 'mymemoriesmedia')],
  },
  {
    id: 'analysis',
    title: 'Analysis',
    includes: ['Process mapping with BPMN', 'requirements', 'data analysis in Python'],
    proof: [proof('Cometa', 'cometa'), proof('Sales analysis', 'sales-analysis')],
  },
  {
    id: 'deploy',
    title: 'Deploy & infrastructure',
    includes: ['Custom domains and DNS', 'Vercel', 'Netlify', 'Render', 'Railway', 'environment variables'],
    proof: [proof('Tu Volkswagen hoy', 'tu-volkswagen-hoy'), proof('Kiki Tech Store', 'kiki-tech-store')],
  },
  {
    id: 'architecture',
    title: 'Architecture',
    includes: ['MVC', 'layered services', 'state machines'], // TODO(kiki): lista final de patrones de diseño (solo los que puedas explicar con un ejemplo propio)
    proof: [
      proof('Kiki Tech Store', 'kiki-tech-store'),
      proof('BD II', 'bd2-logistica'),
      proof('Cometa', 'cometa'),
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    includes: ['MongoDB', 'MySQL', 'PostgreSQL'], // TODO(kiki): decidir si PostgreSQL queda antes de tener un proyecto que lo use
    proof: [proof('Kiki Tech Store', 'kiki-tech-store'), proof('BD II', 'bd2-logistica')],
  },
];
