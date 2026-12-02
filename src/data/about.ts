export const aboutBlocks = [
  {
    title: 'I think like an editor.',
    text: "I'm a freelance photo and video editor. That means caring about cuts nobody notices, because everybody notices the bad ones. I build interfaces the same way.",
  },
  {
    title: 'Code kept getting bigger.',
    text: "It started with a programming degree at UNSE. Then came front end, back end, QA, security and automation. A Fundación Pescar scholarship, backed by L'Oréal Fund for Women, Fundación Karuna and JP Morgan, opened a big door. Other people collect stickers, I collect courses.",
  },
  {
    title: 'Now both worlds share a desk.',
    text: 'I edit and I automate for MyMemoriesMedia, a photo and video company in the US, while I finish my degree at UTN.',
  },
];

export const aboutClosing = "I'm looking for my first junior role, remote.";

export const milestones = [
  { year: '2022', label: 'UNSE, first lines of code at university' },
  { year: '2025', label: 'Outlier, reviewing code written by AI' },
  { year: '2025', label: 'Fundación Pescar scholarship' },
  { year: '2026', label: 'UTN, Programming degree' },
  { year: '2026', label: 'MyMemoriesMedia, automations with n8n' },
];

/** Every soft skill needs evidence that is somewhere else on this site. */
export const workStyle: { title: string; text: string; link?: { label: string; href: string } }[] = [
  {
    title: 'I lead',
    text: 'A team of 3 on a sales analysis. A team of 5 on Pescando, where I split the work into sprints. On Hermanos Jota I set up the deploy and built the cart.',
    link: { label: 'Pescando', href: '#project-pescando' },
  },
  {
    title: 'I look twice',
    text: 'I audited an existing workflow at MyMemoriesMedia and found an exposed API key and two bugs.',
    link: { label: 'The case', href: '#project-mymemoriesmedia' },
  },
  {
    title: 'I explain',
    text: 'I freelance for clients in the US, in English. I also left an onboarding guide, so the next person can maintain the system without me.',
    link: { label: 'Experience', href: '#experience' },
  },
  {
    title: 'I keep learning',
    text: 'Scholarships, seven certifications, and three more things open right now: Cisco cybersecurity, Spring Boot and AWS.',
    link: { label: 'The list', href: '#certifications' },
  },
];
