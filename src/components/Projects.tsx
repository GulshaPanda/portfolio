import { motion } from 'framer-motion'

import { projects } from '@/data/projects'

import { ProjectCard } from './ProjectCard'
import './projects.css'

const ease = [0.22, 1, 0.36, 1] as const

const viewport = { once: true, amount: 0.12 } as const

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease },
  },
}

export function Projects() {
  return (
    <section id="projects" className="projects" aria-labelledby="projects-heading">
      <div className="projects__container">
        <header className="projects__header">
          <span className="projects__label">Projects</span>
          <h2 id="projects-heading" className="projects__title">
            Selected Product Work
          </h2>
        </header>

        <div className="projects__grid">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="projects__grid-item"
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={cardVariants}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
