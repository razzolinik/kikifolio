import { projectAnchor } from './projects';

export type Experience = {
  id: string;
  company: string;
  role: string;
  place: string;
  period: string;
  line: string;
  link?: { label: string; href: string };
};

// TODO(kiki): otras experiencias que quieras incluir
export const experience: Experience[] = [
  {
    id: 'mymemoriesmedia',
    company: 'MyMemoriesMedia',
    role: 'Automation, photo and video',
    place: 'Remote, US',
    period: 'Jun 2026, now',
    line: 'Sales and support flows in n8n, plus freelance photo and video editing.',
    link: { label: 'Read the case', href: `#${projectAnchor('mymemoriesmedia')}` },
  },
  {
    id: 'outlier',
    company: 'Outlier',
    role: 'AI Code Evaluator',
    place: 'Remote, US',
    period: 'Feb to May 2025',
    line: 'Checked AI-written code against requirements, edge cases and performance, and wrote up the findings in English.',
  },
];
