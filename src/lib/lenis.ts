import Lenis, { type LenisOptions } from 'lenis'

export type LenisInstance = Lenis

export function createLenis(options?: LenisOptions) {
  return new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
    smoothWheel: true,
    ...options,
  })
}
