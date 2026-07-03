import { motion } from 'framer-motion'

import { EDITORIAL_PARAGRAPHS } from './constants'

import './about.css'

const ease = [0.22, 1, 0.36, 1] as const

const viewport = { once: true, amount: 0.15 } as const

const labelVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease },
  },
}

const headingVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease, delay: 0.1 },
  },
}

const paragraphContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.25 },
  },
}

const paragraphVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
}

export function AboutContent() {
  return (
    <div id="about" className="about-content" aria-labelledby="about-heading">
      <motion.span
        className="about__label"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={labelVariants}
      >
        About Me
      </motion.span>

      <div className="about__intro">
        <motion.h2
          id="about-heading"
          className="about__heading"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={headingVariants}
        >
          Hello. 👋 I&apos;m Gulsha,
          <br />
          a product-minded builder with a passion for creating intuitive experiences from complex
          systems.
        </motion.h2>

        <motion.ul
          className="about__paragraphs"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={paragraphContainerVariants}
        >
          {EDITORIAL_PARAGRAPHS.map(({ title, body }) => (
            <motion.li key={title} className="about__paragraph" variants={paragraphVariants}>
              <span className="about__paragraph-title">{title}</span> {body}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  )
}
