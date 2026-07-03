export type ExperienceAlignment = 'left' | 'right'

export type ExperienceEntry = {
  id: string
  alignment: ExperienceAlignment
  company: string
  role: string
  dates: string
  description: string
}

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'capgemini',
    alignment: 'right',
    company: 'Capgemini',
    role: 'Product Analyst',
    dates: 'Dec 2022 – Aug 2024',
    description:
      "Worked across IKEA's enterprise HRM ecosystem, contributing to workflow optimization, data-driven product improvements, and cross-functional collaboration while translating business needs into scalable product solutions.",
  },
  {
    id: 'cleverbooks',
    alignment: 'left',
    company: 'CleverBooks',
    role: 'Product Management Intern',
    dates: 'Jul 2025 – Sep 2025',
    description:
      'Contributed to roadmap planning, PRDs, feature prioritization, accounting workflow optimization, AI automation initiatives, and user research for finance products serving CA firms and e-commerce businesses.',
  },
  {
    id: 'nextleap',
    alignment: 'right',
    company: 'NextLeap',
    role: 'Product Management Fellow',
    dates: 'Dec 2025 – May 2026',
    description:
      'Completed intensive product management training focused on product strategy, metrics, experimentation, customer discovery, prioritization, SQL, and real-world product case studies.',
  },
]
