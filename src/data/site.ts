/**
 * Centralized site content.
 * Swap out studio details, case studies, services, team members,
 * and contact links here without touching component code.
 */

export type Discipline = 'All' | 'Product' | 'Engineering' | 'Design Systems' | 'AI Tools';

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

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  location: string;
}

export const SITE = {
  name: 'Kestrel',
  wordmarkSuffix: 'Studio',
  tagline: 'Software, Product & Engineering Studio',
  availability: 'Booking Q1 2027 engagements',
  location: 'San Francisco & Bengaluru',
  email: 'hello@kestrel.studio',
  bookingUrl: 'https://cal.com',
  phone: '+1 (415) 555-0194',
  responseTime: 'Within 1 business day',
  founded: '2019',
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
      'Kestrel partners with founders, product leaders, and engineering teams to turn complex ideas into calm, resilient software—from zero-to-one launches to scalable platforms.',
    primaryCta: 'Start a project',
    secondaryCta: 'View selected work',
    stats: [
      { label: 'Founded', value: '2019' },
      { label: 'Shipped products', value: '48+' },
      { label: 'Client retention', value: '86%' },
      { label: 'Focus', value: 'Web, Product & AI' },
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
        title: 'Product Strategy & UX',
        tagline: 'Turn ambiguity into crisp product direction.',
        description:
          'We run rapid discovery sprints, map critical user journeys, prototype high-leverage workflows, and validate assumptions before heavy engineering begins.',
        deliverables: [
          'Product framing & technical architecture review',
          'Information architecture & core flow mapping',
          'Interactive high-fidelity prototypes',
          'User testing & prioritization roadmap',
        ],
        timeline: '2–4 weeks',
      },
      {
        index: '02',
        title: 'Full-Stack Engineering',
        tagline: 'Production software architected to endure.',
        description:
          'From TypeScript web applications and real-time dashboards to distributed APIs and data pipelines, we write maintainable code your internal team will enjoy owning.',
        deliverables: [
          'React, Next.js & TypeScript frontends',
          'API design, Postgres & cloud infrastructure',
          'Automated test suites & CI/CD pipelines',
          'Performance tuning & security hardening',
        ],
        timeline: '6–16 weeks',
      },
      {
        index: '03',
        title: 'Design Systems',
        tagline: 'Shared foundations that help teams ship faster.',
        description:
          'We build token-driven UI libraries and accessible React component kits that align design and engineering across multiple product surfaces.',
        deliverables: [
          'Design tokens, typography & spacing architecture',
          'Accessible, documented React component library',
          'Figma & code parity governance',
          'Team onboarding & migration support',
        ],
        timeline: '4–8 weeks',
      },
      {
        index: '04',
        title: 'Applied AI Workflows',
        tagline: 'Practical intelligence woven into real products.',
        description:
          'We move past demos to integrate evaluation-backed LLM pipelines, semantic search, document extraction, and human-in-the-loop copilots directly into your software.',
        deliverables: [
          'Use-case scoping & latency/cost modeling',
          'RAG pipelines & structured extraction APIs',
          'Automated eval harnesses & guardrails',
          'Streaming, transparent user interfaces',
        ],
        timeline: '4–10 weeks',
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
      'Most software teams get bogged down by bloated agencies or endless handoffs between strategy decks, mockups, and disconnected codebases. We built Kestrel to work the opposite way.',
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
        initials: 'HL',
        location: 'San Francisco',
      },
      {
        name: 'Arjun Menon',
        role: 'Co-Founder & Engineering Partner',
        bio: 'Distributed systems engineer focused on TypeScript platforms, data pipelines, and reliable cloud delivery.',
        initials: 'AM',
        location: 'Bengaluru',
      },
      {
        name: 'David Okafor',
        role: 'Staff Product Engineer',
        bio: 'Specializes in high-performance React interfaces, real-time collaboration, and web accessibility.',
        initials: 'DO',
        location: 'London',
      },
      {
        name: 'Maya Takahashi',
        role: 'Lead Applied AI Engineer',
        bio: 'Designs evaluation-driven LLM workflows, retrieval pipelines, and calm human-in-the-loop product UIs.',
        initials: 'MT',
        location: 'San Francisco',
      },
    ] satisfies TeamMember[],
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
    id: 'meridian-treasury',
    index: '01',
    title: 'Meridian Treasury',
    client: 'Meridian Financial',
    year: '2026',
    category: 'Product',
    tags: ['Fintech', 'Web Platform', 'Data Visualization'],
    summary:
      'Re-architected cash-flow forecasting and multi-currency approvals for mid-market finance teams.',
    impactMetric: '42% faster month-end close',
    image: '/images/work-meridian.jpg',
    imageAlt: 'Silver laptop on pale limestone showing minimalist monochrome financial analytics interface',
    duration: '14 weeks',
    role: 'Product Design & Full-Stack Engineering',
    liveUrl: 'https://example.com',
    overview:
      'Meridian Financial needed to replace a fragmented spreadsheet-and-bank-portal workflow with a single calm operating surface for CFOs managing accounts across 18 currencies.',
    challenge:
      'Finance teams spent 12+ hours weekly reconciling FX positions and chasing manual wire approvals. The legacy web app suffered from sluggish table rendering and inconsistent state across views.',
    solution:
      'We redesigned the core liquidity ledger around progressive disclosure, built a virtualized grid capable of handling 50k+ transactions seamlessly, and introduced deterministic scenario modeling with keyboard-first approval flows.',
    outcomes: [
      { value: '42%', label: 'Reduction in month-end close time' },
      { value: '$1.8B', label: 'Monthly volume managed on platform' },
      { value: '99.98%', label: 'Uptime since global rollout' },
    ],
    stack: ['React 19', 'TypeScript', 'PostgreSQL', 'Node.js', 'Tailwind CSS'],
  },
  {
    id: 'northstar-ops',
    index: '02',
    title: 'Northstar Research OS',
    client: 'Northstar Labs',
    year: '2025',
    category: 'AI Tools',
    tags: ['Applied AI', 'Search & RAG', 'Workflow'],
    summary:
      'Citation-grounded research workspace transforming unstructured clinical PDFs into auditable briefs.',
    impactMetric: '6× faster evidence synthesis',
    image: '/images/work-northstar.jpg',
    imageAlt: 'Frameless tablet and stylus on warm alabaster paper showing minimal light workspace',
    duration: '10 weeks',
    role: 'UX Architecture & Applied AI Engineering',
    liveUrl: 'https://example.com',
    overview:
      'Northstar Labs enables regulatory analysts to review hundreds of technical dossiers each week. They needed AI assistance that prioritized verifiability and direct source traceability over flashy chat interfaces.',
    challenge:
      'Off-the-shelf chatbots introduced unverified claims that eroded analyst trust and failed compliance review. Latency spikes also stalled deep document comparisons.',
    solution:
      'We built a split-pane editorial workspace where every generated insight links directly to highlighted passages in the source PDF, backed by hybrid vector/keyword retrieval and a continuous evaluation suite.',
    outcomes: [
      { value: '6×', label: 'Faster initial dossier synthesis' },
      { value: '98.4%', label: 'Citation grounding accuracy in evals' },
      { value: '1,400+', label: 'Weekly active regulatory analysts' },
    ],
    stack: ['TypeScript', 'Python', 'FastAPI', 'pgvector', 'OpenAI API'],
  },
  {
    id: 'fieldwork-grid',
    index: '03',
    title: 'Fieldwork Mobile',
    client: 'Canopy Climate',
    year: '2025',
    category: 'Engineering',
    tags: ['Offline-First', 'Mobile Web', 'Geospatial'],
    summary:
      'Offline-capable inspection suite helping renewable energy crews document remote solar arrays.',
    impactMetric: '0% lost field submissions',
    image: '/images/work-fieldwork.jpg',
    imageAlt: 'Two minimal smartphones on pale travertine displaying clean light-mode map contour cards',
    duration: '12 weeks',
    role: 'Systems Architecture & Frontend Engineering',
    liveUrl: 'https://example.com',
    overview:
      'Canopy Climate operates field maintenance teams across low-connectivity regions. Their existing native app required manual syncs that regularly dropped inspection photos and sensor readings.',
    challenge:
      'Crews needed reliable map navigation, structured defect capture, and instant photo annotations in full sunlight without cellular coverage—plus zero-conflict syncing upon return to base.',
    solution:
      'We delivered a high-contrast light-mode web app backed by a local CRDT sync engine, compressed background media queues, and streamlined one-handed capture forms built for outdoor legibility.',
    outcomes: [
      { value: '0%', label: 'Dropped inspection logs post-launch' },
      { value: '3.1×', label: 'Faster per-site inspection completion' },
      { value: '220+', label: 'Utility sites onboarded globally' },
    ],
    stack: ['React', 'IndexedDB', 'CRDT Sync', 'Mapbox GL', 'Cloudflare Workers'],
  },
  {
    id: 'lattice-system',
    index: '04',
    title: 'Lattice Design System',
    client: 'Verve Commerce',
    year: '2024',
    category: 'Design Systems',
    tags: ['Design Tokens', 'Component Kit', 'Accessibility'],
    summary:
      'Unified multi-brand component library and token pipeline powering six international product squads.',
    impactMetric: '55% faster UI delivery',
    image: '/images/work-lattice.jpg',
    imageAlt: 'Layered frosted acrylic sheets and matte grid cards on warm stone in soft daylight',
    duration: '8 weeks',
    role: 'Design Systems Lead & Frontend Engineering',
    overview:
      'After three acquisitions, Verve Commerce maintained four competing frontends with inconsistent accessibility standards and mounting CSS maintenance overhead.',
    challenge:
      'Product engineers were rebuilding buttons, menus, and data forms every sprint, while designers struggled to keep Figma libraries synchronized with production code.',
    solution:
      'We established a semantic token architecture synced automatically from Figma to CSS variables, authored 42 WCAG AA accessible React primitives, and published interactive living documentation.',
    outcomes: [
      { value: '55%', label: 'Reduction in front-end sprint cycle time' },
      { value: '42', label: 'Accessible production components shipped' },
      { value: '6 teams', label: 'Migrated in under one quarter' },
    ],
    stack: ['React', 'Radix Primitives', 'Tailwind CSS', 'Storybook', 'Style Dictionary'],
  },
];

export const DISCIPLINES: Discipline[] = [
  'All',
  'Product',
  'Engineering',
  'Design Systems',
  'AI Tools',
];
