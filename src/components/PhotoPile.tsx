'use client'

import { PointerEvent, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Caveat } from 'next/font/google'
import Polaroid from '@/components/Polaroid'
import { prefersReducedMotion } from '@/animations/gsapAnimations'
import { hintOnce, markUsed } from '@/utils/hints'
import { IPhoto } from '../../data/photos'

const handwriting = Caveat({ subsets: ['latin'], weight: '600' })

// How the photos lie in the pile, from the top one down. The second looks out on the right, where photos are thrown to.
const PLACES = [
    { translate: '0px 0px', rotate: '-3deg' },
    { translate: '10px 2px', rotate: '6deg' },
    { translate: '-4px 3px', rotate: '-8deg' },
    { translate: '4px 4px', rotate: '2deg' },
]
const placeOf = (depth: number) => PLACES[Math.min(depth, PLACES.length - 1)]
const SWIPE = 45 // px, from here on a swipe throws the photo
const PULL_BACK = 'cubic-bezier(0.3, 0, 0.4, 1)', THROW = 'cubic-bezier(0.5, 0, 0.2, 1)'

// It starts to fly and changes its mind
const HINT: Keyframe[] = [
    { translate: '0px 0px', rotate: '0deg', easing: PULL_BACK },
    { translate: '-7px 3px', rotate: '-4deg', offset: 0.3, easing: THROW },
    { translate: '30px -8px', rotate: '8deg', offset: 0.62, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' },
    { translate: '0px 0px', rotate: '0deg' },
]

const ARROW = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** A click or a swipe throws the top photo to the back of the pile. */
export default function PhotoPile({ photos }: { photos: IPhoto[] }) {
    const [top, setTop] = useState(0)
    const [used, setUsed] = useState(false)
    const busy = useRef(false)
    const drag = useRef({ x: 0, y: 0, on: false, moved: false })
    const pile = useRef<HTMLSpanElement>(null)
    const count = photos.length

    useEffect(() => {
        if (count < 2) return
        return hintOnce('photos', 2000, () => {
            if (!busy.current && !drag.current.on && !pile.current?.matches(':hover')) pile.current?.querySelector('[data-top] > *')?.animate(HINT, 950)
        })
    }, [count])

    const topCard = () => pile.current?.children[top] as HTMLElement

    // `swipe` is how far the photo has already been pulled. A click has none.
    const next = async (swipe?: { dx: number; dy: number }) => {
        if (busy.current) return
        markUsed('photos')
        setUsed(true)
        const card = topCard()
        const following = (top + 1) % count
        // It may still be on its way to the top, when someone clicks fast
        const { translate, rotate } = getComputedStyle(card)
        const from = { translate, rotate }
        release(card)
        if (prefersReducedMotion()) return setTop(following)
        busy.current = true
        card.firstElementChild?.getAnimations().forEach((animation) => animation.cancel())
        let thrown = { translate: '150px -38px', rotate: '19deg' }
        if (swipe) {
            // On in the same direction, until it is beside the pile
            const { dx, dy } = swipe, pulled = Math.hypot(dx, dy), far = Math.max(190, pulled + 50) / pulled
            thrown = { translate: `${dx * far}px ${dy * far}px`, rotate: `${dx * far * 0.1}deg` }
        }
        const leave = swipe
            ? card.animate([from, thrown], { duration: 200, easing: 'ease-out', fill: 'forwards' })
            : card.animate([
                { ...from, easing: PULL_BACK },
                { translate: '-7px 3px', rotate: '-7deg', offset: 0.35, easing: THROW },
                thrown,
            ], { duration: 380, fill: 'forwards' })
        try {
            await leave.finished
            // Now it is beside the pile, so it can slip under the others
            setTop(following)
            card.animate([thrown, placeOf(count - 1)], { duration: 420, easing: 'cubic-bezier(0.34, 1.35, 0.64, 1)' })
            leave.cancel()
        } finally {
            busy.current = false
        }
    }

    // Back to the place React knows
    const release = (card: HTMLElement) => Object.assign(card.style, { transition: '', ...placeOf(0) })

    const grab = (event: PointerEvent) => {
        drag.current = { x: event.clientX, y: event.clientY, on: event.isPrimary && event.button === 0 && !busy.current, moved: false }
    }

    const pull = (event: PointerEvent) => {
        const { x, y, on, moved } = drag.current
        if (!on) return
        const dx = event.clientX - x, dy = event.clientY - y
        if (!moved) {
            if (Math.hypot(dx, dy) < 6) return
            drag.current.moved = true
            event.currentTarget.setPointerCapture(event.pointerId)
            topCard().firstElementChild?.getAnimations().forEach((animation) => animation.cancel())
        }
        Object.assign(topCard().style, { transition: 'none', translate: `${dx}px ${dy}px`, rotate: `${dx * 0.1 - 3}deg` })
    }

    const letGo = (event: PointerEvent) => {
        const { x, y, on, moved } = drag.current
        drag.current.on = false
        if (!on || !moved) return
        const dx = event.clientX - x, dy = event.clientY - y
        if (event.type === 'pointerup' && Math.hypot(dx, dy) >= SWIPE) next({ dx, dy })
        else release(topCard())
    }

    const polaroid = ({ src, caption, alt }: IPhoto, index: number) => (
        <Polaroid caption={caption}>
            {/* Already sized and compressed. Optimizing it again made it blurry. */}
            <Image src={src} alt={alt} width={640} height={640} unoptimized draggable={false} className="size-36" {...(index === 0 ? { priority: true } : { loading: 'eager', fetchPriority: 'low' })} />
        </Polaroid>
    )

    if (count < 2) return <div className="-rotate-3">{photos.map(polaroid)}</div>

    return (
        <div className="relative">
        <button
            type="button"
            // After a swipe the browser also sends a click. One from the keyboard has no detail.
            onClick={(event) => { if (!drag.current.moved || !event.detail) next() }}
            onPointerDown={grab}
            onPointerMove={pull}
            onPointerUp={letGo}
            onPointerCancel={letGo}
            aria-label={`Next photo. Now: ${photos[top].caption}`}
            className="group/pile relative z-10 block cursor-pointer touch-none select-none [-webkit-touch-callout:none] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent"
        >
            <span ref={pile} className="grid">
                {photos.map((photo, index) => {
                    const depth = (index - top + count) % count
                    return (
                        <span key={photo.src} data-top={depth === 0 || undefined} style={{ gridArea: '1 / 1', zIndex: count - depth, ...placeOf(depth) }} className="transition-[translate,rotate] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none">
                            {/* On hover the top photo leans to where it will be thrown */}
                            <span className={`block transition-[translate,rotate] duration-200 ease-out ${depth === 0 ? 'motion-safe:group-hover/pile:translate-x-1.5 motion-safe:group-hover/pile:-translate-y-0.75 motion-safe:group-hover/pile:rotate-3' : ''}`}>{polaroid(photo, index)}</span>
                        </span>
                    )
                })}
            </span>
        </button>
        <span aria-hidden data-pile-note className={`${handwriting.className} pointer-events-none absolute text-2xl leading-none text-text-secondary transition-opacity duration-300 left-full top-12 ml-7 w-16 -rotate-3 sm:left-6 sm:top-full sm:ml-0 sm:mt-4 sm:flex sm:w-max sm:gap-2 ${used ? 'opacity-0' : ''}`}>
            <svg viewBox="0 0 30 34" className="hidden h-7 sm:block" {...ARROW}><path d="M27 30 C13 30 6 19 9 4 M2 12 L9 4 L17 10" /></svg>
            <span className="sm:pt-2">tap or swipe</span>
            <svg viewBox="0 0 48 30" className="-ml-3 mt-1 h-6 sm:hidden" {...ARROW}><path d="M44 3 C40 19 22 26 5 20 M13 11 L5 20 L16 27" /></svg>
        </span>
        </div>
    )
}
