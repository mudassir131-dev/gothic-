export interface CertificateItem {
  title: string;
  issuer: string;
  date?: string;
  verificationUrl?: string;
  focus: string;
}

export interface MilestoneItem {
  period: string;
  title: string;
  description: string;
  tags: string[];
}

export interface FeaturedProof {
  title: string;
  category: string;
  highlight: string;
  projectSlug: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    title: 'Modern Frontend & React Architecture',
    issuer: 'Self-Directed Engineering & Production Practice',
    focus: 'Type-safe React, component design systems, accessibility, and Tailwind CSS.',
  },
  {
    title: 'Full-Stack Web & API Engineering',
    issuer: 'Applied Project Track — Elkhalida Studios',
    focus: 'Node.js, Firebase, FastAPI, Laravel, and relational database modeling with MySQL.',
  },
  {
    title: 'Cross-Platform & Native Mobile Foundations',
    issuer: 'Hands-On Product Builds',
    focus: 'Kotlin / Jetpack Compose and Flutter UI architecture for responsive mobile apps.',
  },
];

export const FEATURED_WORK_PROOF: FeaturedProof[] = [
  {
    title: 'Nocturne',
    category: 'Music Experience',
    highlight: 'Focused, distraction-free music player and streaming experience crafted around fluid playback.',
    projectSlug: 'nocturne',
  },
];

export const LEARNING_MILESTONES: MilestoneItem[] = [
  {
    period: '2025 — Present',
    title: 'Scaling Elkhalida Studios & Client-Ready Web Systems',
    description:
      'Focusing on cohesive design systems, performance-first React + TypeScript storefronts, and full-stack product architecture.',
    tags: ['React', 'TypeScript', 'Framer Motion', 'System Design'],
  },
  {
    period: '2024 — 2025',
    title: 'Multi-Platform Product & Pipeline Engineering',
    description:
      'Expanded from web frontends into resilient TypeScript tooling (spoti-Import), music player interfaces (Nocturne), and native/cross-platform mobile builds.',
    tags: ['Node.js', 'Kotlin / Compose', 'Flutter', 'Firebase'],
  },
  {
    period: '2023 — 2024',
    title: 'Full-Stack Foundations & Backend Frameworks',
    description:
      'Built strong fundamentals across REST APIs, relational data modeling, authentication, and backend frameworks including FastAPI, Laravel, and MySQL.',
    tags: ['FastAPI', 'Laravel', 'MySQL', 'Git & GitHub'],
  },
];
