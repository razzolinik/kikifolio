import cvFile from '@/assets/cv_RazzoliniKhiara_H.pdf';

export const site = {
  name: 'Khiara Razzolini',
  url: 'https://kikifolio.netlify.app',
  email: 'khiararazzolini@gmail.com',
  github: 'https://github.com/razzolinik',
  linkedin: 'https://www.linkedin.com/in/razzolinik/',
  whatsapp: 'https://wa.me/5493855102923',
  phone: '+54 9 385 510-2923',
  location: 'Santiago del Estero, Argentina',
};

/**
 * Props for every "Download CV" link, so the file and its name live in one place.
 * TODO(kiki): replace src/assets/cv_RazzoliniKhiara_H.pdf with the new CV.
 */
export const cvLinkProps = {
  href: cvFile,
  download: 'cv_RazzoliniKhiara_H.pdf',
};
