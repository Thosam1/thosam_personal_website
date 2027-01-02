import gsap from 'gsap'

export { gsap }

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
