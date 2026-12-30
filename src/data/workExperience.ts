export interface WorkExperienceItem {
  company: string;
  role: string;
  period: string;
  logo: string;
  link: string;
  description: string;
}

export const workExperience: WorkExperienceItem[] = [
  {
    company: 'Google',
    role: 'Engineering, AI Mode',
    period: 'Summer 2026',
    logo: '/previews/google.svg',
    link: 'https://www.google.com/ai',
    description: 'Personalized finance and credit card experiences inside AI Mode.',
  },
  {
    company: 'Lemma',
    role: 'Founding Engineer, Platform + AI',
    period: '2025 - 26',
    logo: '/previews/lemma.png',
    link: 'https://www.uselemma.ai/',
    description: 'Monitoring that catches where AI agents fail. I worked on tracing and evaluations.',
  },
  {
    company: 'Expedia Group',
    role: 'Engineering, Applied AI & ML',
    period: 'Summer 2025',
    logo: '/previews/expedia.png',
    link: 'https://www.expedia.com/',
    description: 'Applied AI, model evaluation and advertising decision systems.',
  },
  {
    company: 'Vellum',
    role: 'Engineering, Applied AI',
    period: '2024 - 25',
    logo: '/previews/vellum.png',
    link: 'https://www.vellum.ai/',
    description: 'Document ingestion, retrieval and caching for an AI assistant.',
  },
];
