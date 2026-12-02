export type Education = {
  id: string;
  title: string;
  institution: string;
  status?: 'Current' | 'Incomplete';
  description?: string;
  facts?: string[];
  progress?: { passed: number; total: number; gpa?: string };
};

export const education: Education[] = [
  {
    id: 'utn',
    title: "Associate's Degree in Computer Programming",
    institution: 'UTN — Facultad Regional Mendoza (FRM)',
    status: 'Current',
    progress: { passed: 12, total: 17, gpa: '9.20 / 10' }, // TODO(kiki): confirmar el promedio exacto
  },
  {
    id: 'pescar',
    title: 'Fullstack Web Development',
    institution: 'Educación IT',
    description:
      "Scholarship from Fundación Pescar with support from L'Oréal Fund for Women, Fundación Karuna & JP Morgan.",
    facts: ['+220h technical skills', '+80h soft skills'],
  },
  {
    id: 'unse',
    title: "Associate's Degree in Computer Programming",
    institution: 'Universidad Nacional de Santiago del Estero',
    status: 'Incomplete',
    description:
      'Computer science fundamentals, algorithms and software development. Completed 13 out of 21 subjects.',
  },
];

export const studyingNow = ['Cybersecurity', 'Spring Boot', 'Amazon Web Services'];
