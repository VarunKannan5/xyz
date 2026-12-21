/**
 * Centralized site content.
 * Swap out studio details, case studies, services, team members,
 * and contact links here without touching component code.
 */

export type Discipline = 'All' | 'Web Dev' | 'AR' | 'Games' | 'App Dev';

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<Discipline, 'All'>;
  tags: string[];
  summary: string;
  impactMetric: string;
  image: string;
  imageAlt: string;
  duration: string;
  role: string;
  liveUrl?: string;
  overview: string;
  challenge: string;
  solution: string;
  outcomes: { value: string; label: string }[];
  stack: string[];
}

export interface ServiceItem {
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  timeline: string;
}

export type TeamDepartment = 'All' | 'Design' | 'Engineering' | 'AI';

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  background: string;
  initials: string;
  location: string;
  timezone: string;
  department: Exclude<TeamDepartment, 'All'>;
  experience: string;
  focus: string[];
  email: string;
  linkedin: string;
  github?: string;
}

export interface Milestone {
  year: string;
  title: string;
  detail: string;
}

export interface EngagementModel {
  index: string;
  title: string;
  duration: string;
  description: string;
  bestFor: string;
}

export interface OpenRole {
  title: string;
  department: Exclude<TeamDepartment, 'All'>;
  location: string;
  type: string;
  summary: string;
}

export const SITE = {
  name: 'XYZ',
  wordmarkSuffix: 'Studio',
  tagline: 'Software, Product & Engineering Studio',
  availability: 'Booking Q1 2027 engagements',
  location: 'Chennai, India',
  email: 'hello@xyz.studio',
  bookingUrl: 'https://cal.com',
  phone: '+1 (415) 555-0194',
  responseTime: 'Within 1 business day',
  founded: '2026',
  socials: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
  ],
  hero: {
    eyebrow: 'Independent software & product studio',
    headlineStart: 'We design and engineer',
    headlineItalic: 'durable',
    headlineEnd: 'digital products.',
    description:
      'XYZ partners with founders, product leaders, and engineering teams to turn complex ideas into calm, resilient software—from zero-to-one launches to scalable platforms.',
    primaryCta: 'Start a project',
    secondaryCta: 'View selected work',
    stats: [
      { label: 'Founded', value: '2026' },
      { label: 'Shipped products', value: '48+' },
      { label: 'Client retention', value: '86%' },
      { label: 'Focus', value: 'Web, AR, Games & Apps' },
    ],
  },
  work: {
    label: 'Selected Work',
    title: 'Software built for clarity and longevity.',
    subtitle:
      'A curated selection of products, platforms, and systems shipped alongside ambitious teams.',
  },
  services: {
    label: 'Capabilities',
    title: 'Focused expertise across the product lifecycle.',
    subtitle:
      'Senior designers and staff engineers embedded directly with your team—no handoff friction, no unnecessary layers.',
    items: [
      {
        index: '01',
        title: 'Web Development',
        tagline: 'Fast, resilient web platforms engineered to scale.',
        description:
          'From marketing sites and interactive portfolios to full-stack SaaS dashboards and APIs, we build responsive, accessible React and TypeScript applications built for speed and clarity.',
        deliverables: [
          'React, Next.js & TypeScript web applications',
          'REST/GraphQL APIs, databases & cloud hosting',
          'Performance tuning, SEO & WCAG accessibility',
          'Automated tests, CI/CD & clean handover',
        ],
        timeline: '4–12 weeks',
      },
      {
        index: '02',
        title: 'AR & Spatial Experiences',
        tagline: 'Interactive augmented reality for real-world spaces.',
        description:
          'We design and engineer WebAR, mobile AR, and mixed-reality headset experiences—from 3D product previews and museum guides to spatial training simulations.',
        deliverables: [
          'ARCore, ARKit & WebXR interactive experiences',
          'Real-time 3D scene optimization & shaders',
          'Spatial UI/UX prototyping & interaction testing',
          'Headset deployment (Quest / visionOS)',
        ],
        timeline: '6–14 weeks',
      },
      {
        index: '03',
        title: 'Game Development',
        tagline: 'Tactile, polished games across PC, web, and mobile.',
        description:
          'From playable prototypes and vertical slices to full indie and branded game releases, we combine responsive gameplay feel with clean, maintainable engine architecture.',
        deliverables: [
          'Unity, Unreal Engine & WebGL/Three.js builds',
          'Core gameplay loops, physics & AI behavior',
          'HUD/UI design, audio integration & polish',
          'Multiplayer networking & cross-platform QA',
        ],
        timeline: '8–20 weeks',
      },
      {
        index: '04',
        title: 'App Development',
        tagline: 'Native-feel iOS and Android apps users enjoy daily.',
        description:
          'We ship smooth, offline-capable mobile applications with crisp micro-interactions, real-time sync, and rock-solid release pipelines for the App Store and Play Store.',
        deliverables: [
          'React Native, Flutter & native iOS/Android builds',
          'Offline-first storage, push & real-time sync',
          'Payments, analytics & crash monitoring setup',
          'App Store & Google Play submission support',
        ],
        timeline: '6–16 weeks',
      },
    ] satisfies ServiceItem[],
    process: [
      {
        step: 'Phase 01',
        title: 'Frame & Align',
        text: 'One tight week to clarify goals, technical constraints, success metrics, and the smallest shippable wedge.',
      },
      {
        step: 'Phase 02',
        title: 'Design & Build',
        text: 'Weekly working software in staging. Design and engineering operate in one shared repository from day one.',
      },
      {
        step: 'Phase 03',
        title: 'Launch & Transfer',
        text: 'Production rollout, instrumentation, documentation, and clean handover—or ongoing senior partnership.',
      },
    ],
  },
  about: {
    label: 'About the Studio',
    title: 'Small by design. Senior from start to finish.',
    image: '/images/studio-space.jpg',
    imageAlt: 'Sunlit minimalist software studio with pale oak table and tall architectural windows',
    paragraphs: [
      'Most software teams get bogged down by bloated agencies or endless handoffs between strategy decks, mockups, and disconnected codebases. We built XYZ to work the opposite way.',
      'Every engagement is led directly by the designers and engineers doing the craft. We keep our roster intentionally compact—taking on at most three client partnerships at a time so every product gets deep architectural attention.',
    ],
    principles: [
      {
        title: 'Clarity over novelty',
        detail: 'Quiet, legible interfaces age far better than loud trends. We favor calm structure and unmistakable hierarchy.',
      },
      {
        title: 'Working software early',
        detail: 'Prototypes reveal what slides hide. You interact with live code within the first two weeks of every engagement.',
      },
      {
        title: 'Built to be handed off',
        detail: 'Clean git history, strong typing, documented decisions, and pragmatic architecture—never vendor lock-in.',
      },
    ],
    team: [
      {
        name: 'Hannah Lindstrom',
        role: 'Co-Founder & Design Partner',
        bio: 'Former Principal Designer in fintech and developer tools. Leads product architecture and design systems.',
        background:
          'Over a decade shaping complex B2B tools across global fintech startups. Obsessed with information hierarchy, calm workflows, and design-to-code fidelity.',
        initials: 'HL',
        location: 'Chennai',
        timezone: 'IST (UTC+5:30)',
        department: 'Design',
        experience: '12 yrs',
        focus: ['Product Architecture', 'Design Systems', 'Interaction Design'],
        email: 'hannah@xyz.studio',
        linkedin: 'https://linkedin.com',
      },
      {
        name: 'Arjun Menon',
        role: 'Co-Founder & Engineering Partner',
        bio: 'Distributed systems engineer focused on TypeScript platforms, data pipelines, and reliable cloud delivery.',
        background:
          'Previously led core platform engineering for multi-region payment and analytics systems. Champions pragmatic architecture, strong typing, and fast developer feedback loops.',
        initials: 'AM',
        location: 'Chennai',
        timezone: 'IST (UTC+5:30)',
        department: 'Engineering',
        experience: '11 yrs',
        focus: ['System Architecture', 'TypeScript & APIs', 'Cloud Infrastructure'],
        email: 'arjun@xyz.studio',
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
      },
      {
        name: 'David Okafor',
        role: 'Staff Product Engineer',
        bio: 'Specializes in high-performance React interfaces, real-time collaboration, and web accessibility.',
        background:
          'Spent nine years building collaborative editors, offline-first web apps, and accessible component libraries used by millions of operators worldwide.',
        initials: 'DO',
        location: 'Chennai',
        timezone: 'IST (UTC+5:30)',
        department: 'Engineering',
        experience: '9 yrs',
        focus: ['React Performance', 'Offline-First Sync', 'WCAG Accessibility'],
        email: 'david@xyz.studio',
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
      },
      {
        name: 'Maya Takahashi',
        role: 'Lead Applied AI Engineer',
        bio: 'Designs evaluation-driven LLM workflows, retrieval pipelines, and calm human-in-the-loop product UIs.',
        background:
          'Bridges ML engineering and product craft—building grounded RAG systems, automated evaluation harnesses, and transparent AI interfaces built for regulated industries.',
        initials: 'MT',
        location: 'Chennai',
        timezone: 'IST (UTC+5:30)',
        department: 'AI',
        experience: '8 yrs',
        focus: ['RAG & Retrieval', 'Eval Harnesses', 'Human-in-the-Loop UI'],
        email: 'maya@xyz.studio',
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
      },
    ] satisfies TeamMember[],
    studioHubs: [
      {
        city: 'Chennai — HQ',
        zone: 'IST (UTC+5:30)',
        focus: 'Product strategy, design systems & full-stack engineering',
      },
      {
        city: 'Remote — Global',
        zone: 'Overlap with US & EU',
        focus: 'Async-first delivery with structured daily client collaboration',
      },
      {
        city: 'On-Site Sprints',
        zone: 'By Arrangement',
        focus: 'Kickoff workshops, discovery labs & architecture reviews',
      },
    ],
    openRoles: [
      {
        title: 'Senior Product Designer',
        department: 'Design',
        location: 'Chennai or Remote',
        type: 'Full-time or Contract',
        summary:
          'Partner directly with founders to craft sharp web products, prototypes, and token-driven design systems.',
      },
      {
        title: 'Staff Full-Stack Engineer',
        department: 'Engineering',
        location: 'Chennai or Remote',
        type: 'Full-time',
        summary:
          'Own React/TypeScript frontends and Postgres/Node architectures end-to-end across zero-to-one client builds.',
      },
      {
        title: 'Applied AI Engineer',
        department: 'AI',
        location: 'Chennai or Remote',
        type: 'Contract-to-hire',
        summary:
          'Ship grounded LLM workflows, retrieval pipelines, and rigorous evaluation harnesses inside production software.',
      },
    ] satisfies OpenRole[],
    milestones: [
      {
        year: 'Q1 2026',
        title: 'Founded in Chennai',
        detail:
          'Launched XYZ as an independent studio focused on pairing principal-level design directly with production engineering.',
      },
      {
        year: 'Q2 2026',
        title: 'Core Product & Engineering Practice',
        detail:
          'Assembled our compact senior team in Chennai while capping active partnerships at three client teams at a time.',
      },
      {
        year: 'Q3 2026',
        title: 'Design Systems & Platform Builds',
        detail:
          'Formalized our token-driven UI library and platform modernization work to help teams ship faster with zero handoff friction.',
      },
      {
        year: 'Q4 2026',
        title: 'Applied AI Workflows',
        detail:
          'Expanded into evaluation-backed RAG, structured extraction, and calm human-in-the-loop product interfaces for global clients.',
      },
    ] satisfies Milestone[],
    engagementModels: [
      {
        index: '01',
        title: 'Zero-to-One Sprint',
        duration: '4–8 weeks',
        description:
          'Rapid framing, clickable prototypes, architecture decisions, and an initial production release to get your core wedge into users’ hands.',
        bestFor: 'Seed & Series A founders validating a flagship product.',
      },
      {
        index: '02',
        title: 'Embedded Product Squad',
        duration: '2–6 months',
        description:
          'A compact designer + staff engineer unit operating inside your repo, Slack, and standups to ship major features, rebuilds, or design systems.',
        bestFor: 'Growth teams accelerating a roadmap without hiring delays.',
      },
      {
        index: '03',
        title: 'Advisory & Architecture',
        duration: '2–4 weeks',
        description:
          'Hands-on technical audits, UX tear-downs, AI feasibility scoping, and clear execution plans your internal team can act on immediately.',
        bestFor: 'VPs of Product & CTOs unblocking a critical inflection point.',
      },
    ] satisfies EngagementModel[],
  },
  contact: {
    label: 'Start a Conversation',
    title: 'Tell us what you are building.',
    subtitle:
      'Share a short note about your product, timeline, or technical challenge. We reply directly—no account managers, no scripted discovery calls.',
    engagementTypes: [
      'New Product (0→1)',
      'Platform Rebuild',
      'Design System',
      'Applied AI Feature',
      'Advisory Sprint',
    ],
    budgetRanges: ['$25k – $50k', '$50k – $100k', '$100k – $200k', '$200k+', 'Not sure yet'],
  },
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'meridian-web-platform',
    index: '01',
    title: 'Meridian Web Platform',
    client: 'Meridian Financial',
    year: '2026',
    category: 'Web Dev',
    tags: ['Web Development', 'React', 'Full-Stack'],
    summary:
      'High-speed SaaS web platform for real-time analytics, workflow automation, and team dashboards.',
    impactMetric: '42% faster page workflows',
    image: '/images/work-web.jpg',
    imageAlt: 'Silver laptop displaying clean HTML and CSS web development code on a minimal white desk',
    duration: '12 weeks',
    role: 'Web Design & Full-Stack Engineering',
    liveUrl: 'https://example.com',
    overview:
      'Meridian needed a modern, responsive web application to replace fragmented legacy tools with a unified browser-based workspace built for speed across desktop and mobile.',
    challenge:
      'The old portal suffered from slow initial loads, brittle frontend state, and poor responsiveness—causing operators to fall back to manual spreadsheets.',
    solution:
      'We engineered a clean React 19 + TypeScript frontend paired with a typed API layer, virtualized tables, and sub-second caching for effortless daily operations.',
    outcomes: [
      { value: '42%', label: 'Faster core workflow completion' },
      { value: '99.98%', label: 'Uptime since production launch' },
      { value: '98', label: 'Lighthouse performance score' },
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'prism-ar-showroom',
    index: '02',
    title: 'Prism Spatial AR',
    client: 'Prism Architecture',
    year: '2026',
    category: 'AR',
    tags: ['Augmented Reality', 'WebXR', '3D'],
    summary:
      'Interactive AR & mixed-reality headset showcase letting clients walk through scaled 3D spaces.',
    impactMetric: '3.4× higher buyer engagement',
    image: '/images/work-ar.jpg',
    imageAlt: 'Clean white AR and mixed-reality headset with controller on a minimal studio backdrop',
    duration: '10 weeks',
    role: 'Spatial UX & AR Engineering',
    liveUrl: 'https://example.com',
    overview:
      'Prism wanted prospective buyers to inspect architectural layouts, lighting, and custom finishes at true 1:1 scale before construction began.',
    challenge:
      'Heavy CAD models choked mobile GPUs and headset frame rates, causing motion discomfort and long loading delays during client presentations.',
    solution:
      'We built an optimized PBR asset pipeline with real-time spatial anchors, hand-tracking interactions, and crisp headset & mobile AR modes running smoothly at 90fps.',
    outcomes: [
      { value: '90 fps', label: 'Stable rendering on standalone headsets' },
      { value: '3.4×', label: 'Longer interactive preview sessions' },
      { value: '60%', label: 'Fewer late-stage design revisions' },
    ],
    stack: ['Unity', 'OpenXR', 'ARKit / ARCore', 'WebXR', 'Blender'],
  },
  {
    id: 'apex-arena-game',
    index: '03',
    title: 'Apex Rift Arena',
    client: 'Ironkite Games',
    year: '2026',
    category: 'Games',
    tags: ['Game Development', 'Multiplayer', '3D Engine'],
    summary:
      'Fast-paced competitive arena shooter engineered with low-latency networking and crisp visual clarity.',
    impactMetric: '120 fps competitive target',
    image: '/images/work-games.jpg',
    imageAlt: 'Competitive PC gamer wearing headset at a dark esports gaming setup with glowing display',
    duration: '16 weeks',
    role: 'Gameplay Engineering & UI Systems',
    liveUrl: 'https://example.com',
    overview:
      'Ironkite partnered with XYZ to co-develop core combat loops, match HUD interfaces, and cross-region matchmaking stability ahead of public beta.',
    challenge:
      'Frame spikes during intense multi-player encounters and cluttered HUD telemetry made fast reactions frustrating during playtests.',
    solution:
      'We refactored key simulation hotspots, rebuilt a minimalist high-contrast tactical HUD, and tuned client-side prediction for silky input response.',
    outcomes: [
      { value: '120 fps', label: 'Consistent mid-range PC frame rate' },
      { value: '<35 ms', label: 'Median regional matchmaking latency' },
      { value: '50k+', label: 'Beta players onboarded week one' },
    ],
    stack: ['Unreal Engine 5', 'C++', 'Unity', 'WebGL', 'PlayFab'],
  },
  {
    id: 'pulse-mobile-app',
    index: '04',
    title: 'Pulse Mobile Suite',
    client: 'Pulse Health',
    year: '2026',
    category: 'App Dev',
    tags: ['App Development', 'iOS & Android', 'Offline-First'],
    summary:
      'Cross-platform iOS and Android companion app crafted for effortless daily tracking and instant sync.',
    impactMetric: '4.9★ app store rating',
    image: '/images/work-app.jpg',
    imageAlt: 'Close-up of a sleek smartphone displaying colorful modern mobile app icons',
    duration: '12 weeks',
    role: 'Mobile Design & Engineering',
    liveUrl: 'https://example.com',
    overview:
      'Pulse needed a reliable, lightweight mobile app across iOS and Android with smooth gesture navigation, smart notifications, and seamless background syncing.',
    challenge:
      'Their legacy hybrid app felt sluggish, dropped state offline, and generated high uninstall rates during the first week of onboarding.',
    solution:
      'We built a native-feel React Native application with local-first caching, tactile haptics, streamlined 3-step onboarding, and automated release pipelines.',
    outcomes: [
      { value: '4.9★', label: 'Average rating across iOS & Android' },
      { value: '2.2×', label: 'Increase in 30-day active retention' },
      { value: '0.1%', label: 'Crash-free session error rate' },
    ],
    stack: ['React Native', 'TypeScript', 'Expo', 'Firebase', 'Swift / Kotlin'],
  },
];

export const DISCIPLINES: Discipline[] = [
  'All',
  'Web Dev',
  'AR',
  'Games',
  'App Dev',
];
