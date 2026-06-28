import { useEffect, useRef } from 'react'

import { gsap, ScrollTrigger } from '@/lib/gsap'

export function useGsap() {
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return

    gsap.registerPlugin(ScrollTrigger)
    initialized.current = true

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])
}
