export type Education = {
  id: string;
  year: string;
  title: string;
  institution: string;
  line?: string;
  progress?: { passed: number; total: number; gpa?: string };
};

export const education: Education[] = [
  {
    id: 'utn',
    year: '2026, now',
    title: 'Programming degree',
    institution: 'UTN, Facultad Regional Mendoza',
    progress: { passed: 12, total: 17, gpa: '9.20 / 10' }, // TODO(kiki): confirmar el promedio exacto
  },
  {
    id: 'pescar',
    year: '2025',
    title: 'Fullstack Web Development',
    institution: 'Educación IT, with a Fundación Pescar scholarship',
    line: "Backed by L'Oréal Fund for Women, Fundación Karuna and JP Morgan. Over 220 hours of code and 80 of soft skills.",
  },
  {
    id: 'unse',
    year: '2022 to 2025',
    title: 'Programming degree, first round',
    institution: 'Universidad Nacional de Santiago del Estero',
    line: '13 of 21 subjects, then I moved to UTN.',
  },
];

export const studyingNow = ['Cybersecurity', 'Spring Boot', 'AWS'];
