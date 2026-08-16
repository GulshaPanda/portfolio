export type ProjectAction = {
  label: string
  href: string
}

export type Project = {
  id: string
  title: string
  subtitle: string
  coverImage: string
  tags: string[]
  description: string
  actions: ProjectAction[]
}

export const projects: Project[] = [
  {
    id: 'claude-decision-layer',
    title: 'Claude Decision Layer',
    subtitle: 'NextLeap Product Fellowship',
    coverImage: '/projects/claude-decision-layer-cover.jpg',
    tags: ['AI Strategy', 'Product Thinking', 'User Research', 'MVP'],
    description:
      'Designed an intent-aware decision layer that helps users choose the right Claude capability instead of defaulting to prompting.',
    actions: [
      {
        label: 'Read Case Study',
        href: '/case-studies/claude-decision-layer.pdf',
      },
    ],
  },
  {
    id: 'cash-flow-forecasting',
    title: 'Cash Flow Forecasting MVP',
    subtitle: 'Product Management Internship · CleverBooks',
    coverImage: '/projects/cash-flow-forecasting-cover.png',
    tags: ['PRD', 'MVP', 'FinTech', 'Product Strategy', 'UX Design'],
    description:
      'Designed the end-to-end Product Requirements Document and MVP for an AI-powered cash flow forecasting feature that predicts future cash position using historical bank statement data for SMB businesses.',
    actions: [{ label: 'View PRD', href: '/case-studies/cash-flow-forecasting-prd.pdf' }],
  },
  {
    id: 'dearly',
    title: 'Dearly — AI Gifting Companion',
    subtitle: 'End-to-End Product Case Study',
    coverImage: '/projects/dearly-cover.png',
    tags: ['AI', 'Product Strategy', 'PRD', 'MVP', 'UX', 'Full-Stack'],
    description:
      'Designed and shipped an AI-powered gifting companion that helps users discover thoughtful gifts through conversational AI. Owned the product strategy, user research, PRD, MVP definition, UX design, feature prioritization, and launch.',
    actions: [
      { label: '📄 Read PRD', href: '/case-studies/dearly-prd.pdf' },
      { label: '🚀 Live MVP', href: 'https://dearly-beryl.vercel.app/' },
      { label: '<> GitHub', href: 'https://github.com/GulshaPanda/dearly' },
    ],
  },
  {
    id: 'spotify-teardown',
    title: 'Spotify iOS Product Teardown',
    subtitle: 'Product Teardown · UX Analysis',
    coverImage: '/projects/spotify-teardown-cover.jpg',
    tags: [
      'Product Strategy',
      'UX Research',
      'Monetization',
      'Retention',
      'Competitive Analysis',
      'Product Thinking',
    ],
    description:
      "A comprehensive teardown of Spotify's iOS experience, analyzing onboarding, personalization, premium conversion, billing recovery, and retention. The case study identifies friction across the user lifecycle and proposes product recommendations to improve Premium retention while respecting Apple's platform constraints.",
    actions: [{ label: '📄 Read Case Study', href: '/case-studies/spotify-teardown.pdf' }],
  },
  {
    id: 'swiggy-teardown',
    title: 'Swiggy Food Delivery Teardown',
    subtitle: 'Product Strategy & Teardown',
    coverImage: '/projects/swiggy-teardown-cover.png',
    tags: ['Product Strategy', 'UX Research', 'Product Teardown', 'MVP'],
    description:
      "Redesigning Swiggy's food delivery experience through proactive exception management, clearer communication, and earlier intervention.",
    actions: [{ label: 'Read Teardown', href: '/case-studies/SwiggyTeardown.pdf' }],
  },
]
