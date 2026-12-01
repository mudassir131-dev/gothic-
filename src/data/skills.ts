export interface SkillItem {
  name: string;
  note: string;
}

export interface SkillGroup {
  category: 'Frontend' | 'Backend' | 'Mobile' | 'Tools';
  description: string;
  items: SkillItem[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    description: 'Component architecture, type-safe UI, and purposeful motion.',
    items: [
      { name: 'React', note: 'Component-driven SPAs' },
      { name: 'Next.js', note: 'SSR & full-stack React' },
      { name: 'TypeScript', note: 'Strict end-to-end typing' },
      { name: 'JavaScript', note: 'Modern ES2022+' },
      { name: 'Tailwind CSS', note: 'Design systems & layouts' },
      { name: 'Framer Motion', note: 'Fluid UI transitions' },
    ],
  },
  {
    category: 'Backend',
    description: 'APIs, data modeling, authentication, and server architecture.',
    items: [
      { name: 'Node.js', note: 'APIs & CLI engines' },
      { name: 'Firebase', note: 'Auth, Firestore & hosting' },
      { name: 'FastAPI', note: 'Async Python services' },
      { name: 'Laravel', note: 'Structured PHP backends' },
      { name: 'MySQL', note: 'Relational data design' },
    ],
  },
  {
    category: 'Mobile',
    description: 'Cross-platform and native Android product interfaces.',
    items: [
      { name: 'Kotlin / Compose', note: 'Native Android UI' },
      { name: 'Flutter', note: 'Cross-platform mobile apps' },
    ],
  },
  {
    category: 'Tools',
    description: 'Version control, collaboration, and production deployments.',
    items: [
      { name: 'Git', note: 'Branching & release flows' },
      { name: 'GitHub', note: 'Open-source & CI workflows' },
      { name: 'Vercel', note: 'Edge & preview deployments' },
    ],
  },
];
