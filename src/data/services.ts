import type { LucideIcon } from 'lucide-react';
import {
  Code2,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Workflow,
} from 'lucide-react';

export interface AgencyService {
  id: string;
  index: string;
  title: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  icon: LucideIcon;
  technologies: string[];
  deliverables: string[];
  timeline: string;
  highlightMetric: string;
  category: 'Web & Mobile' | 'Design & Commerce' | 'AI & Systems';
}

export const AGENCY_SERVICES: AgencyService[] = [
  {
    id: 'website-development',
    index: '01',
    title: 'Website Development',
    tagline: 'High-velocity web platforms engineered for global scale.',
    shortDescription:
      'Resilient, SEO-ready web applications and marketing platforms built with modern SSR architectures, sub-second page loads, and fluid motion.',
    fullDescription:
      'We architect and ship custom web applications—from interactive brand flagships to data-heavy SaaS portals—optimized for Core Web Vitals, accessibility, and effortless content workflows.',
    icon: Globe,
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    deliverables: [
      'Responsive SSR / SSG web architecture',
      'Core Web Vitals & Lighthouse 95+ tuning',
      'Headless CMS & localization integration',
      'Automated E2E & visual regression testing',
    ],
    timeline: '4–10 weeks',
    highlightMetric: '< 1.0s LCP target',
    category: 'Web & Mobile',
  },
  {
    id: 'mobile-application-development',
    index: '02',
    title: 'Mobile Application Development',
    tagline: 'Native-feel iOS and Android apps built for daily reliability.',
    shortDescription:
      'Cross-platform and native mobile applications featuring offline-first sync, biometric security, and 60 FPS gesture-driven interfaces.',
    fullDescription:
      'From field-operations apps that work in zero-connectivity zones to consumer fintech products, we deliver mobile experiences with crisp native ergonomics and unified release pipelines.',
    icon: Smartphone,
    technologies: ['React Native', 'Expo', 'Swift', 'Kotlin', 'SQLite'],
    deliverables: [
      'iOS & Android production builds',
      'Offline-first local storage & CRDT sync',
      'Push notifications, deep linking & biometrics',
      'App Store & Google Play release automation',
    ],
    timeline: '8–14 weeks',
    highlightMetric: '99.9% crash-free',
    category: 'Web & Mobile',
  },
  {
    id: 'ui-ux-design',
    index: '03',
    title: 'UI/UX Design',
    tagline: 'Precision interfaces and scalable design systems.',
    shortDescription:
      'Research-backed product journeys, interactive prototypes, and token-driven design systems that bring clarity to complex workflows.',
    fullDescription:
      'Our senior product designers work directly alongside engineers to eliminate friction, establish unmistakable visual hierarchy, and ship reusable component libraries synced with code.',
    icon: Layers,
    technologies: ['Figma', 'Design Tokens', 'Framer Motion', 'Radix UI', 'Storybook'],
    deliverables: [
      'User research, IA & workflow mapping',
      'Interactive high-fidelity prototypes',
      'WCAG AA accessible component library',
      'Figma-to-code semantic design tokens',
    ],
    timeline: '3–7 weeks',
    highlightMetric: 'WCAG AA compliant',
    category: 'Design & Commerce',
  },
  {
    id: 'ecommerce-development',
    index: '04',
    title: 'E-Commerce Development',
    tagline: 'Conversion-focused storefronts with headless flexibility.',
    shortDescription:
      'Bespoke digital commerce experiences engineered with instant catalog search, global multi-currency checkout, and ERP synchronization.',
    fullDescription:
      'We build fast, tailored storefronts that escape rigid template constraints—integrating composable commerce engines, real-time inventory pipelines, and frictionless payment flows.',
    icon: ShoppingBag,
    technologies: ['Shopify Plus', 'Stripe', 'Next.js', 'GraphQL', 'Algolia'],
    deliverables: [
      'Headless storefront & custom checkout flows',
      'Multi-currency, tax & subscription billing',
      'Real-time ERP, PIM & warehouse sync',
      'Conversion analytics & edge caching',
    ],
    timeline: '6–12 weeks',
    highlightMetric: '+34% avg conversion',
    category: 'Design & Commerce',
  },
  {
    id: 'ai-machine-learning-solutions',
    index: '05',
    title: 'AI & Machine Learning Solutions',
    tagline: 'Evaluation-backed intelligence woven into real products.',
    shortDescription:
      'Production LLM copilots, citation-grounded RAG pipelines, and custom ML workflows built with strict accuracy, latency, and cost guardrails.',
    fullDescription:
      'We move beyond fragile AI demos to build observable, verifiable intelligence layers—combining semantic retrieval, structured extraction, and transparent human-in-the-loop interfaces.',
    icon: Cpu,
    technologies: ['Python', 'PyTorch', 'OpenAI', 'pgvector', 'FastAPI'],
    deliverables: [
      'Hybrid RAG & semantic search architecture',
      'Automated eval suites & hallucination guardrails',
      'Streaming copilot & agentic UI surfaces',
      'Model routing, caching & cost telemetry',
    ],
    timeline: '4–10 weeks',
    highlightMetric: '98%+ eval grounding',
    category: 'AI & Systems',
  },
  {
    id: 'custom-software-development',
    index: '06',
    title: 'Custom Software Development',
    tagline: 'Mission-critical platforms architected for longevity.',
    shortDescription:
      'End-to-end internal tools, SaaS cores, and distributed cloud systems tailored around your exact operational logic and security posture.',
    fullDescription:
      'When off-the-shelf software slows down your operations, we engineer bespoke cloud platforms with strong typing, clean domain boundaries, and zero vendor lock-in.',
    icon: Code2,
    technologies: ['TypeScript', 'Node.js', 'Go', 'PostgreSQL', 'Docker'],
    deliverables: [
      'Domain-driven backend & database architecture',
      'Role-based access control & audit logging',
      'Containerized cloud & Kubernetes deployment',
      'Comprehensive documentation & team handover',
    ],
    timeline: '8–16 weeks',
    highlightMetric: 'Zero lock-in code',
    category: 'AI & Systems',
  },
  {
    id: 'api-development-integration',
    index: '07',
    title: 'API Development & Integration',
    tagline: 'Clean, resilient data pipelines connecting your ecosystem.',
    shortDescription:
      'High-throughput REST, GraphQL, and event-driven APIs uniting legacy ERPs, payment rails, CRMs, and third-party SaaS platforms.',
    fullDescription:
      'We design versioned, developer-friendly APIs and fault-tolerant webhook pipelines with idempotency, rate-limiting, and real-time observability baked in from day one.',
    icon: Workflow,
    technologies: ['REST', 'GraphQL', 'Kafka', 'Webhooks', 'Redis'],
    deliverables: [
      'OpenAPI / GraphQL schema design & docs',
      'Idempotent webhook & queue orchestration',
      'Legacy system & third-party CRM/ERP bridges',
      'OAuth2, mTLS & rate-limiting security',
    ],
    timeline: '3–8 weeks',
    highlightMetric: '99.99% API uptime',
    category: 'AI & Systems',
  },
  {
    id: 'website-maintenance-support',
    index: '08',
    title: 'Website Maintenance & Support',
    tagline: 'Proactive stewardship keeping production systems sharp.',
    shortDescription:
      'Continuous security patching, dependency upgrades, uptime monitoring, and rapid feature iterations backed by senior engineering SLAs.',
    fullDescription:
      'Software is a living system. Our dedicated retainer squads monitor performance, eliminate technical debt, harden cloud infrastructure, and ship ongoing enhancements without disruption.',
    icon: ShieldCheck,
    technologies: ['Cloudflare', 'Datadog', 'GitHub Actions', 'Sentry', 'AWS'],
    deliverables: [
      '24/7 uptime, error & latency monitoring',
      'Scheduled security & dependency patching',
      'Monthly performance & bundle audits',
      'Dedicated engineering hours for new releases',
    ],
    timeline: 'Ongoing SLA',
    highlightMetric: '< 15m incident SLA',
    category: 'Web & Mobile',
  },
];

export const SERVICE_CATEGORIES = [
  'All',
  'Web & Mobile',
  'Design & Commerce',
  'AI & Systems',
] as const;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];
