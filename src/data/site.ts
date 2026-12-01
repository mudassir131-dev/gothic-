export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'instagram' | 'x' | 'mail';
}

export const SITE = {
  name: 'Mudassir',
  studio: 'Elkhalida Studios',
  role: 'WEBSITE & FULL-STACK DEVELOPER',
  location: 'Kashmir, India',
  tagline:
    'Building fast, modern websites, full-stack products, and refined digital experiences with Elkhalida Studios.',
  footerBio:
    'Designing and engineering premium websites, web apps, and full-stack digital products with clarity and craft.',
  email: 'mud4ssir@gmail.com',
  githubUsername: 'mudassir131-dev',
  githubUrl: 'https://github.com/mudassir131-dev',
  instagramUrl: 'https://instagram.com/mud4sssir7',
  linkedinUrl: 'https://www.linkedin.com/in/mudasir-ahmad7',
  // Set these only when real public URLs/files are ready; empty string hides the button cleanly
  whatsappUrl: '',
  resumeUrl: '',
  coreStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Firebase'] as const,
  navLinks: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Projects', path: '/projects' },
    { label: 'Achievements', path: '/achievements' },
    { label: 'Contact', path: '/contact' },
  ] as const,
  // Only include verified, real profile URLs — never broken placeholder links
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/mudassir131-dev',
      handle: '@mudassir131-dev',
      icon: 'github',
    },
    {
      label: 'Instagram',
      href: 'https://instagram.com/mud4sssir7',
      handle: '@mud4sssir7',
      icon: 'instagram',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mudasir-ahmad7',
      handle: 'mudasir-ahmad7',
      icon: 'linkedin',
    },
    {
      label: 'Email',
      href: 'mailto:mud4ssir@gmail.com',
      handle: 'mud4ssir@gmail.com',
      icon: 'mail',
    },
  ] as SocialLink[],
};
