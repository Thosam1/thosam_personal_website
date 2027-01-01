'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, prefersReducedMotion } from '@/animations/gsapAnimations'

// Module-level ref so other components can stop/start Lenis
let lenisInstance: Lenis | null = null

export function getLenis(): Lenis | null {
  return lenisInstance
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      // Without this, a click on a # link is lost while the page still glides
      anchors: true,
    })
    lenisInstance = lenis

    const rafCallback = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(rafCallback)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(rafCallback)
      lenis.destroy()
      lenisInstance = null
    }
  }, [])

  return <>{children}</>
}
