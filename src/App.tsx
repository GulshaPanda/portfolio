import { Analytics } from '@vercel/analytics/react'

import { Navbar } from '@/components/navbar'
import { ContactSection } from '@/sections/contact'
import { ExperienceSection } from '@/sections/experience'
import { HeroAboutSection } from '@/sections/hero'
import { ProjectsSection } from '@/sections/projects'

export function App() {
  return (
    <>
      <Navbar />
      <HeroAboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
      <Analytics />
    </>
  )
}
