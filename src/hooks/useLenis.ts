import { useEffect, useRef } from 'react'

import { createLenis, type LenisInstance } from '@/lib/lenis'
import type { LenisOptions } from 'lenis'

export function useLenis(options?: LenisOptions) {
  const lenisRef = useRef<LenisInstance | null>(null)

  useEffect(() => {
    const lenis = createLenis(options)
    lenisRef.current = lenis

    let frameId: number

    function raf(time: number) {
      lenis.raf(time)
      frameId = requestAnimationFrame(raf)
    }

    frameId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frameId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  return lenisRef
}
