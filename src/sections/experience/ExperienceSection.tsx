import { motion } from 'framer-motion'

import { EXPERIENCES } from './constants'
import './experience.css'

const ease = [0.22, 1, 0.36, 1] as const

const viewport = { once: true, amount: 0.2 } as const

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
}

export function ExperienceSection() {
  return (
    <section id="experience" className="experience" aria-labelledby="experience-title">
      <div className="experience__container">
        <header className="experience__header">
          <h2 id="experience-title" className="experience__title">
            Experience
          </h2>
          <p className="experience__subtitle">
            Where software engineering evolved into product thinking.
          </p>
        </header>

        <div className="experience__timeline">
          <div className="experience__line" aria-hidden="true" />

          <ol className="experience__list">
            {EXPERIENCES.map((entry) => (
              <motion.li
                key={entry.id}
                className={`experience-item experience-item--${entry.alignment}`}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                variants={itemVariants}
              >
                <span className="experience-item__node" aria-hidden="true" />
                <article className="experience-item__content">
                  <h3 className="experience-item__company">{entry.company}</h3>
                  <p className="experience-item__role">{entry.role}</p>
                  <p className="experience-item__dates">{entry.dates}</p>
                  <p className="experience-item__description">{entry.description}</p>
                </article>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
