import { projectAnchor } from './projects';

export type Experience = {
  id: string;
  company: string;
  role: string;
  place: string;
  period: string;
  description: string;
  link?: { label: string; href: string };
};

// TODO(kiki): otras experiencias que quieras incluir
export const experience: Experience[] = [
  {
    id: 'mymemoriesmedia',
    company: 'MyMemoriesMedia',
    role: 'Sales and support automation',
    place: 'Remote (US)',
    period: 'Jun 2026 – Present',
    description: 'Sales and support automation with n8n, plus freelance photo and video editing.',
    link: { label: 'Read the case study', href: `#${projectAnchor('mymemoriesmedia')}` },
  },
  {
    id: 'outlier',
    company: 'Outlier',
    role: 'AI Code Evaluator',
    place: 'Remote (US)',
    period: 'Feb 2025 – May 2025',
    description:
      'Reviewed code solutions and prompts from language models against functional requirements, edge cases and performance, and documented findings in English.',
  },
];
