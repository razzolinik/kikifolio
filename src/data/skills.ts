import { projectAnchor } from './projects';

export type SkillGroup = {
  title: string;
  items: string[];
  seenIn: { label: string; href: string };
};

const seenIn = (label: string, projectId: string) => ({ label, href: `#${projectAnchor(projectId)}` });

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    items: ['React', 'TypeScript', 'Vite', 'Tailwind', 'TanStack Query'],
    seenIn: seenIn('Kiki Tech Store', 'kiki-tech-store'),
  },
  {
    title: 'Backend',
    // TODO(kiki): lista final de patrones de diseño (solo los que puedas explicar con un ejemplo propio)
    items: ['Node.js', 'Express', 'Java', 'REST APIs', 'MVC', 'State machines'],
    seenIn: seenIn('Pescando', 'pescando'),
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'MySQL', 'PostgreSQL'], // TODO(kiki): decidir si PostgreSQL queda antes de tener un proyecto que lo use
    seenIn: seenIn('BD II Logística', 'bd2-logistica'),
  },
  {
    title: 'Automation',
    items: ['n8n', 'Webhooks', 'WhatsApp API', 'Kommo', 'Retell AI', 'OpenAI'],
    seenIn: seenIn('the n8n case', 'mymemoriesmedia'),
  },
  {
    title: 'Security & QA',
    items: ['Workflow audits', 'Manual QA', 'GRC'],
    seenIn: seenIn('the exposed key', 'mymemoriesmedia'),
  },
  {
    title: 'Analysis',
    items: ['BPMN', 'Requirements', 'Python'],
    seenIn: seenIn('Cometa', 'cometa'),
  },
  {
    title: 'Deploy',
    items: ['Vercel', 'Netlify', 'Render', 'Railway', 'Domains and DNS'],
    seenIn: seenIn('Hermanos Jota', 'hermanos-jota'),
  },
];
