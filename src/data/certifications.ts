import met from '@/assets/certificates/met.webp';
import usalPescar from '@/assets/certificates/usal-pescar.webp';
import uiDesign from '@/assets/certificates/ui-design.webp';
import ibmAi from '@/assets/certificates/ibm-ai.webp';

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  status: 'completed' | 'in-progress';
  year?: string;
  line?: string;
  image?: { src: string; width: number; height: number; alt: string };
};

export const certifications: Certification[] = [
  {
    id: 'english-c1',
    title: 'English C1',
    issuer: 'MET, Michigan Language Assessment',
    status: 'completed',
    year: '2022',
    line: 'I read, write, understand and speak it comfortably.',
    image: { src: met, width: 850, height: 1100, alt: 'MET certificate of achievement: C1 level in English' },
  },
  {
    id: 'itba-full-stack',
    title: 'Full Stack Web Developer',
    issuer: 'ITBA, Santander Open Academy scholarship',
    status: 'completed',
    year: undefined, // TODO(kiki): año del certificado de ITBA
    image: undefined, // TODO(kiki): imagen del certificado de ITBA
  },
  {
    id: 'xacademy-qa',
    title: 'QA Manual',
    issuer: 'xAcademy',
    status: 'completed',
    year: undefined, // TODO(kiki): año del certificado de xAcademy
    image: undefined, // TODO(kiki): imagen del certificado de xAcademy
  },
  {
    id: 'ibm-grc',
    title: 'Governance, Risk and Compliance',
    issuer: 'IBM',
    status: 'completed',
    year: undefined, // TODO(kiki): año del certificado de IBM GRC
    image: undefined, // TODO(kiki): imagen del certificado de IBM GRC
  },
  {
    id: 'pescar-full-stack',
    title: 'Fullstack Web Development',
    issuer: 'Fundación Pescar and Educación IT',
    status: 'completed',
    year: '2025',
    image: {
      src: usalPescar,
      width: 1000,
      height: 708,
      alt: 'Certificate of the USAL and Fundación Pescar 2025 training program, 324 hours',
    },
  },
  {
    id: 'ui-design',
    title: 'User Interface Design',
    issuer: 'Secretaría de Innovación, Ciencia y Tecnología',
    status: 'completed',
    year: '2025',
    image: { src: uiDesign, width: 1000, height: 706, alt: 'User interface design certificate, 25 hours, November 2025' },
  },
  {
    id: 'ibm-ai',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    status: 'completed',
    year: '2025',
    image: { src: ibmAi, width: 1000, height: 773, alt: 'IBM SkillsBuild certificate in Artificial Intelligence Fundamentals' },
  },
  {
    id: 'cisco-cybersecurity',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    status: 'in-progress',
  },
];
