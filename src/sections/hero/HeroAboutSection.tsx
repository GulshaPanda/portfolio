import { AboutContent } from '@/sections/about/AboutContent'

import { HeroContent } from './HeroContent'
import { HeroPortrait } from './HeroPortrait'

import './hero-about.css'
import './hero.css'

export function HeroAboutSection() {
  return (
    <section
      id="home"
      className="hero-about hero-body relative bg-[#262D67] px-4 pt-[100px] md:px-5 md:pt-[116px] lg:px-12 lg:pt-[132px]"
    >
      <div className="hero-about__container">
        <div className="hero-about__grid">
          <div className="left-column">
            <HeroContent />
            <AboutContent />
          </div>
          <HeroPortrait />
        </div>
      </div>
    </section>
  )
}
