import { motion } from 'framer-motion'

import { CONNECT_EMAIL } from '@/components/navbar/constants'

const HEADING_LINES = [
  'Turning operational complexity',
  'into intuitive product',
  'experiences.',
] as const

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

const lineVariants = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
}

const fadeUpVariants = {
  hidden: { y: 28, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
}

const buttonContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const buttonVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function HeroContent() {
  return (
    <div className="hero-content flex min-h-[calc(100vh-100px)] flex-col justify-center gap-8 md:min-h-[calc(100vh-116px)] lg:min-h-[calc(100vh-132px)] lg:gap-10">
      <motion.h1
        className="hero-heading m-0 text-[40px] leading-[1.08] tracking-[-0.02em] md:text-[48px] lg:text-[56px] xl:text-[64px] 2xl:text-[72px]"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {HEADING_LINES.map((line) => (
          <span key={line} className="block overflow-hidden py-0.5">
            <motion.span className="block" variants={lineVariants}>
              {line}
            </motion.span>
          </span>
        ))}
      </motion.h1>

      <motion.p
        className="m-0 max-w-xl text-base leading-relaxed text-white/75 md:text-[17px] lg:text-lg lg:leading-8"
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
        transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        Product-minded professional with experience across enterprise systems, workflow
        optimization, and UX-focused problem solving.
      </motion.p>

      <motion.div
        className="flex flex-wrap items-center gap-4"
        initial="hidden"
        animate="visible"
        variants={buttonContainerVariants}
        transition={{ delay: 0.55 }}
      >
        <motion.a
          href={`mailto:${CONNECT_EMAIL}`}
          className="hero-connect-btn inline-flex h-12 cursor-pointer items-center justify-center rounded-full px-7 text-base font-medium text-white no-underline"
          variants={buttonVariants}
        >
          Let&apos;s Connect
        </motion.a>

        <motion.a
          href="#projects"
          className="pill-btn text-base font-medium"
          variants={buttonVariants}
        >
          View My Work
        </motion.a>
      </motion.div>
    </div>
  )
}
