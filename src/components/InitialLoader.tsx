'use client'

import { useEffect, useRef } from 'react'
import localFont from 'next/font/local'
import { gsap } from '@/animations/gsapAnimations'

// Noto Serif Tibetan from Google Fonts, cut down to the letters of the greeting (4 KB instead of 730 KB)
const tibetan = localFont({ src: './tashi-delek.woff2', display: 'block', adjustFontFallback: false })

const SVG_WIDTH = 500
const SVG_HEIGHT = 80

// Runs before the first paint, so returning visitors and people without animations never see the cover (globals.css)
const SKIP = `try{if(matchMedia('(prefers-reduced-motion: reduce)').matches||localStorage.getItem('visited'))document.documentElement.dataset.visited=''}catch{}`

/** The greeting on someone's first visit. */
export default function InitialLoader() {
  const containerRef = useRef<HTMLDivElement>(null)
  const clipRectRef = useRef<SVGRectElement>(null)
  const tibetanTextRef = useRef<SVGTextElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const root = document.documentElement
    if (!container || 'visited' in root.dataset) return

    const tl = gsap.timeline()
    // Tibetan text is revealed from left to right
    tl.fromTo(clipRectRef.current, { attr: { width: 0 } }, { attr: { width: SVG_WIDTH }, duration: 0.5, ease: 'power3.inOut' })
    tl.fromTo(tibetanTextRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '<')
    tl.fromTo(subtitleRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, '-=0.3')

    // The cover slides up, and the hero enters behind it (globals.css)
    tl.call(() => {
      container.dataset.lifting = ''
      try { localStorage.setItem('visited', 'true') } catch { /* Storage can be blocked. Then the greeting comes back next time. */ }
    }, undefined, '+=0.25')
    tl.to(container, { yPercent: -100, duration: 0.45, ease: 'power4.inOut' })

    // Once the hero stands still: coming back to the homepage later must not replay the entrance
    tl.call(() => {
      delete container.dataset.lifting
      root.dataset.visited = ''
    }, undefined, '+=0.5')

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP }} />
      <div
        ref={containerRef}
        data-initial-loader
        className="fixed inset-0 z-[60] bg-bg-base flex flex-col items-center justify-center"
      >
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="w-72 sm:w-80 md:w-96"
          role="img"
          aria-label="བཀྲ་ཤིས་བདེ་ལེགས། (Tashi Delek)"
        >
          <defs>
            <clipPath id="loader-tibetan-reveal">
              <rect ref={clipRectRef} x="0" y="0" width="0" height={SVG_HEIGHT} />
            </clipPath>
          </defs>
          <text
            ref={tibetanTextRef}
            clipPath="url(#loader-tibetan-reveal)"
            className={`fill-text-primary ${tibetan.className}`}
            style={{ opacity: 0 }}
            fontSize="42"
            textAnchor="middle"
            x={SVG_WIDTH / 2}
            y="55"
          >
            བཀྲ་ཤིས་བདེ་ལེགས།
          </text>
        </svg>

        <p
          ref={subtitleRef}
          className="text-text-secondary text-lg tracking-widest mt-3 font-light"
          style={{ opacity: 0 }}
        >
          Tashi Delek
        </p>
      </div>
    </>
  )
}
