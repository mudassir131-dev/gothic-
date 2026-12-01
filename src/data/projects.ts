export type ProjectCategory = 'Web' | 'Full-Stack' | 'Mobile' | 'Experiments';

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  categories: ProjectCategory[];
  role: string;
  status: string;
  year: string;
  techStack: string[];
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  visualTheme:
    | 'valley-luxe'
    | 'nocturne'
    | 'nocturne-web'
    | 'spoti-import'
    | 'tripozen'
    | 'boud-afsar'
    | 'cyberguard-pro'
    | 'the-sky-ace';
  altText: string;
  caseStudy: {
    overview: string;
    problem: string;
    myRole: string;
    keyFeatures: string[];
    designDecisions: string[];
    challengesFaced: string[];
    improvements: string[];
    resultOrStatus: string;
  };
}

export const PROJECT_FILTERS: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Web',
  'Full-Stack',
  'Mobile',
  'Experiments',
] as const;

export const PROJECTS: Project[] = [
  {
    slug: 'the-sky-ace',
    title: 'The Sky Ace',
    subtitle: 'Immersive Scroll-Driven 3D Biplane Experience',
    summary:
      'An immersive scroll-driven 3D WebGL showcase of a 1917 vintage biplane built with Three.js, GSAP ScrollTrigger, studio lighting, and technical airframe specifications.',
    categories: ['Web', 'Experiments'],
    role: 'Creative Frontend & 3D Web Developer',
    status: 'Live on Vercel',
    year: '2025',
    techStack: ['Three.js', 'GSAP', 'JavaScript', 'WebGL'],
    featured: true,
    liveUrl: 'https://the-sky-ace.vercel.app/',
    githubUrl: 'https://github.com/mudassir131-dev/the-sky-ace',
    visualTheme: 'the-sky-ace',
    altText: 'The Sky Ace Neo-Brutalist 3D biplane WebGL experience preview',
    caseStudy: {
      overview:
        'The Sky Ace is a scroll-driven interactive 3D web experience showcasing a 1917 biplane GLB model with WebGL studio rendering, GSAP ScrollTrigger choreography, and technical aviation specs.',
      problem:
        'Most 3D web showcases feel either static or overly heavy, losing smooth scroll storytelling across desktop and mobile devices.',
      myRole:
        'Built the Three.js scene, GLB model integration, GSAP ScrollTrigger camera choreography, and editorial Syne + Plus Jakarta Sans layout.',
      keyFeatures: [
        'Scroll-synchronized 3D camera movement around a 1917 biplane GLB model.',
        'Studio WebGL lighting and clean technical airframe specification panels.',
        'Lightweight vanilla HTML, CSS, and JavaScript architecture deployed on Vercel.',
      ],
      designDecisions: [
        'Paired bold display typography with smooth GSAP scroll timelines so every section highlights a distinct angle of the aircraft.',
      ],
      challengesFaced: [
        'Keeping 3D model loading and scroll-linked camera interpolation silky smooth without frame drops.',
      ],
      improvements: [
        'Optimized GLB rendering and scroll triggers for crisp pacing across viewport sizes.',
      ],
      resultOrStatus: 'Live at the-sky-ace.vercel.app and open-sourced on GitHub.',
    },
  },
  {
    slug: 'cyberguard-pro',
    title: 'CyberGuard Pro',
    subtitle: 'AI-Powered Cybersecurity Intelligence Platform',
    summary:
      'An AI-powered cybersecurity intelligence platform built with Next.js, TypeScript, and Tailwind CSS for phishing detection, spam intelligence, breach monitoring, and malware analysis.',
    categories: ['Web', 'Full-Stack'],
    role: 'Full-Stack Developer',
    status: 'Live on Netlify',
    year: '2025',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    featured: true,
    liveUrl: 'https://cyberguardprobydemonslxyer.netlify.app/',
    githubUrl: 'https://github.com/mudassir131-dev/cyberguard-pro',
    visualTheme: 'cyberguard-pro',
    altText: 'CyberGuard Pro AI cybersecurity intelligence dashboard preview',
    caseStudy: {
      overview:
        'CyberGuard Pro is an AI-powered cybersecurity intelligence platform built with Next.js 14, TypeScript, and Tailwind CSS, uniting phishing detection, spam analysis, breach monitoring, and malware scanning in one clean interface.',
      problem:
        'Checking URLs, suspicious emails, and potential data breaches typically requires juggling multiple fragmented security tools with outdated interfaces.',
      myRole:
        'Designed and engineered the Next.js + TypeScript frontend, scanner modules, API integrations, and responsive security dashboard.',
      keyFeatures: [
        'Phishing URL and spam intelligence scanning with clear threat risk indicators.',
        'Breach monitoring and malware analysis workflows powered by security APIs.',
        'Responsive dark cybersecurity dashboard engineered with Next.js 14 and Tailwind CSS.',
      ],
      designDecisions: [
        'Paired a high-contrast dark security console aesthetic with crisp neon-emerald status cues so scan verdicts are immediately readable.',
      ],
      challengesFaced: [
        'Structuring multiple asynchronous scanner endpoints cleanly with consistent error handling and loading feedback.',
      ],
      improvements: [
        'Modularized individual security scanners and standardized TypeScript response types across all API routes.',
      ],
      resultOrStatus: 'Live on Netlify and open-sourced on GitHub.',
    },
  },
  {
    slug: 'boud-afsar',
    title: 'Boud Afsar',
    subtitle: 'Neo-Brutalist Kashmiri Arcade Web Game',
    summary:
      'A fast-paced, Neo-Brutalist Kashmiri arcade mosquito-hunting web game built with vanilla HTML5 Canvas, CSS, Web Audio API, and drag-to-aim blaster mechanics.',
    categories: ['Web', 'Experiments'],
    role: 'Game Design & Frontend Engineering',
    status: 'Live on Vercel',
    year: '2025',
    techStack: ['JavaScript', 'HTML5 Canvas', 'CSS', 'Web Audio API'],
    featured: true,
    liveUrl: 'https://boudafsargame.vercel.app',
    githubUrl: 'https://github.com/mudassir131-dev/boud-afsar',
    visualTheme: 'boud-afsar',
    altText: 'Boud Afsar Neo-Brutalist Kashmiri arcade web game preview',
    caseStudy: {
      overview:
        'Boud Afsar is a fast-paced, Neo-Brutalist Kashmiri arcade mosquito-hunting web game built with zero build dependencies using vanilla HTML5 Canvas, CSS, Web Audio API, and optimized WebP sprites.',
      problem:
        'Browser arcade games often rely on heavy frameworks and bloated bundles that feel sluggish on mobile touchscreens.',
      myRole:
        'Designed and engineered the Canvas game loop, drag-to-aim physics, custom Web Audio engine, and Neo-Brutalist HUD.',
      keyFeatures: [
        'Drag-to-aim and release-to-shoot blaster controls with a high-contrast dashed aim trajectory for both mobile and desktop.',
        'Bold Neo-Brutalist HUD, Start/Pause overlays, and illustrated Kashmiri street backdrop.',
        'Custom Web Audio engine with synchronized blast SFX, leading-silence trimming, and dynamic mosquito flight audio.',
      ],
      designDecisions: [
        'Built as a pure static web app with zero build dependencies for instant loading and effortless deployment on Vercel.',
      ],
      challengesFaced: [
        'Synchronizing audio playback and smooth 60fps Canvas rendering consistently across mobile and desktop browsers.',
      ],
      improvements: [
        'Added automatic leading-silence trimming on custom audio clips and WebP sprite optimization.',
      ],
      resultOrStatus: 'Live at boudafsargame.vercel.app and open-sourced on GitHub.',
    },
  },
  {
    slug: 'nocturne',
    title: 'Nocturne',
    subtitle: 'Music Streaming & Listening Experience',
    summary:
      'A focused, distraction-free music player and streaming experience crafted around fluid playback controls, queue clarity, and dark-room listening comfort.',
    categories: ['Mobile', 'Full-Stack'],
    role: 'Product Design & Engineering',
    status: 'In Active Development',
    year: '2025',
    techStack: ['Kotlin / Compose', 'TypeScript', 'Node.js', 'Firebase'],
    featured: true,
    githubUrl: 'https://github.com/mudassir131-dev',
    visualTheme: 'nocturne',
    altText:
      'Nocturne music streaming player preview showing album art focus, playback controls, and queue layout',
    caseStudy: {
      overview:
        'Nocturne is a dedicated music streaming and player experience focused on speed, clean playback ergonomics, and putting album artwork and listening queues first.',
      problem:
        'Modern music apps often bury core playback and library controls under algorithmic feeds, banners, and sluggish navigation.',
      myRole:
        'Designed the listening interface, playback state model, and cross-device architecture pairing native mobile ergonomics with a clean backend layer.',
      keyFeatures: [
        'Immediate now-playing experience with tactile transport controls and clean progress scrubbing.',
        'Library organization by playlists, albums, and recent sessions without visual noise.',
        'Consistent playback state architecture designed to synchronize cleanly across clients.',
      ],
      designDecisions: [
        'Prioritized thumb-reachable controls and high-legibility typography for effortless one-handed listening.',
        'Separated playback state management from UI presentation so the interface remains responsive during track transitions.',
      ],
      challengesFaced: [
        'Handling smooth state transitions between track loading, buffering, and queue reordering without jank.',
        'Keeping the visual hierarchy minimal while still surfacing essential playback actions.',
      ],
      improvements: [
        'Simplified the queue drawer and reduced nested screens so listeners reach tracks in fewer taps.',
      ],
      resultOrStatus: 'Ongoing flagship music player and streaming product build.',
    },
  },
];
