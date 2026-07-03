import { motion } from 'framer-motion'

import decorativeDots from '@/assets/Dots.svg'
import profilePortrait from '@/assets/profile.png'

export function HeroPortrait() {
  return (
    <div className="right-column">
      <div className="right-column__sticky">
        <motion.div
          className="hero-portrait relative overflow-visible"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.9,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="hero-visual">
            <img
              src={profilePortrait}
              alt="Gulsha Panda portrait"
              className="hero-image"
            />
            <img
              src={decorativeDots}
              alt=""
              aria-hidden="true"
              className="dots"
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
