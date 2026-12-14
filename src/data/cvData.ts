export type BadgeTone =
  'promote' | 'positive' | 'info' | 'neutral' | 'caution' | 'critical';

export interface SpotlightItem {
  title: string;
  badge: string;
  tone: BadgeTone;
  period: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface TimelineRole {
  title: string;
  period: string;
  badge?: string;
  badgeTone?: BadgeTone;
  summary: string;
  highlights?: string[];
}

export const PROFILE = {
  name: 'Roy Lau',
  initials: 'RL',
  navSubtitle: 'Senior Software Engineer',
  cardSubtitle: 'Senior Software Engineer & Tech Lead',
  statusBadge: 'Open to Senior / Tech Lead Roles · Hong Kong',
  headline: 'Full-Stack Craft Meets AI & Personalisation Scale',
  summary:
    'Senior Software Engineer with 7+ years of full-time experience (2016–2026 including part-time/internship) across 8 APAC markets—equally comfortable owning React/TypeScript design systems and GraphQL BFFs as architecting low-latency Go/Scala recommendation pipelines and LLM safety guardrails.',
  metadata: [
    { label: 'Experience', value: '7+ Years Full-Time (2016–2026)' },
    {
      label: 'Markets',
      value: '8 APAC Markets (AU, NZ, HK, SG, MY, PH, TH, ID)',
    },
    { label: 'Location', value: 'Hong Kong' },
    { label: 'Languages', value: 'English, Cantonese' },
  ],
  coreFocusAreas: [
    'React / TypeScript / Braid / GraphQL BFF',
    'Go / Scala Recommendation Serving',
    'GenAI Guardrails & Experimentation',
  ],
  links: {
    github: 'https://github.com/roylau134',
    linkedin: '#placeholder-linkedin',
    email: '#placeholder-email',
  },
} as const;

export const SPOTLIGHTS: SpotlightItem[] = [
  {
    title: 'GenAI Recs & LLM Guardrails',
    badge: 'GenAI · Safety',
    tone: 'promote',
    period: '2025–2026',
    description:
      'Refactored Go recommendation orchestration to hydrate job/candidate profiles in parallel and enforce AWS Bedrock / AI Gateway guardrails (PII, prompt-attack, and deny-topic filtering) with fail-safe fallback to baseline recommendations.',
  },
  {
    title: 'Deterministic A/B Bucketing (<0.0001% Skew)',
    badge: 'Experimentation',
    tone: 'positive',
    period: '2024',
    description:
      'Diagnosed 4-hex truncation and > boundary bugs causing a 2–4% traffic imbalance; redesigned salted 6-hex hashing (16^6 buckets) with A/A test harnesses, cutting skew from ~2–4% to <0.0001%.',
  },
  {
    title: '8-Market APAC Unification',
    badge: 'Platform Scale',
    tone: 'info',
    period: '2021–2024',
    description:
      "Delivered the shared TypeScript/React Header & Footer package on Braid across 8 APAC markets and migrated Asia's Cloudflare Workers edge routing from JS to TypeScript with dark-launch SEO redirects.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Frontend & Design Systems',
    skills: [
      'TypeScript',
      'React',
      'Braid Design System',
      'GraphQL (Apollo)',
      'Redux',
      'Playroom',
      'Storybook',
      'i18n',
      'a11y',
    ],
  },
  {
    category: 'Backend & Edge',
    skills: [
      'Go (Golang)',
      'Scala / Play Framework',
      'Node.js',
      'Cloudflare Workers',
      'REST / gRPC',
    ],
  },
  {
    category: 'Personalisation, AI & Data',
    skills: [
      'Recommendation Serving',
      'AWS Bedrock / LLM Guardrails',
      'Valkey / Redis',
      'DynamoDB',
      'Apache Solr',
      'Databricks / Unity Catalog',
      'dbt',
      'Airflow',
    ],
  },
  {
    category: 'Cloud & Security',
    skills: [
      'AWS (ECS, EC2, S3, SNS, Step Functions, Lambda, IAM, Athena)',
      'Docker',
      'Renovate',
      'Snyk',
      'Wiz',
    ],
  },
  {
    category: 'CI/CD & Testing',
    skills: [
      'Buildkite',
      'GitHub Actions',
      'Jest',
      'Vitest',
      'React Testing Library',
      'Cypress',
      'Playwright',
      'Go testify',
    ],
  },
  {
    category: 'Observability & AI DevEx',
    skills: [
      'Datadog (APM, DogStatsD, Synthetics)',
      'PagerDuty',
      'ELK / Splunk',
      'Claude Code Guardrails',
      'Copilot Standards',
    ],
  },
];

export const TIMELINE: TimelineRole[] = [
  {
    title:
      'Senior Software Engineer — AI Platform Services (Personalisation & Recommendations)',
    period: 'Oct 2025 – Dec 2026',
    badge: 'LATEST',
    badgeTone: 'info',
    summary:
      'Real-time Go & Scala/Play recommendation serving, GenAI refinement with LLM guardrails, semantic-flag ranking migration across 4 distributed services, Databricks/Unity Catalog governed views via dbt & Airflow, ARM64 Go CI OOM rescue (~209 packages), and production on-call reliability.',
  },
  {
    title: 'Senior Software Engineer — Candidate Discovery & Personalisation',
    period: 'Jan 2023 – Oct 2025',
    summary:
      'Full-stack web & GraphQL BFF delivery for Homepage, Career Feed, Personal Market Insights, and Split View across 8 APAC markets; deterministic A/B bucketing uplift (<0.0001% skew).',
  },
  {
    title: 'Software Engineer — Candidate Discovery & APAC Unification',
    period: 'May 2021 – Dec 2022',
    summary:
      'Shared APAC unified Header & Footer on Braid, Split View job search, GraphQL homepage APIs, and Cloudflare Workers TypeScript edge SEO migration. Promoted in-role to Senior Software Engineer.',
  },
  {
    title: 'Associate Software Engineer — Candidate Discovery & Asia Web',
    period: 'Aug 2019 – Apr 2021',
    summary:
      'Regional candidate web apps, shared UI packages, analytics instrumentation, and early GraphQL adoption across Hong Kong and Southeast Asia.',
  },
  {
    title: 'Intern & Part-Time Developer — Asia Job Marketplace',
    period: '2016 – Jul 2019',
    summary:
      'Foundational work on web services, ELK/Logstash logging pipelines, AWS observability, and Jenkins CI/CD automation in Hong Kong.',
  },
];

export const PRINCIPLES: string[] = [
  'Observe before flipping live behavior',
  'Phased, reversible migrations over big-bang cutovers',
  'Config as source of truth; explicit invariants over silent fallthrough',
  'Design for testability by pushing side effects up',
];

export const LEADERSHIP: string[] = [
  'Technical Interviewer & Code-Test Reviewer (APAC Central Hiring)',
  'Assessor, 2025 Graduate Assessment Centre (CoderPad)',
  'Onboarding Buddy & Frontend/Backend Mentor',
  'Resilience / Security Champion',
  'Dragon Boat Team Captain & HK Office Community Organizer',
];

export const EDUCATION_AND_LANGUAGES = [
  { label: 'Languages', value: 'English (Fluent), Cantonese (Native)' },
  { label: 'Education', value: '(Add University / Degree)' },
];
