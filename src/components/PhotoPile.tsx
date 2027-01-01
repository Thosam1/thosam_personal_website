'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Polaroid from '@/components/Polaroid'
import { prefersReducedMotion } from '@/animations/gsapAnimations'
import { hintOnce, markUsed } from '@/utils/hints'
import { IPhoto } from '../../data/photos'

// How the photos lie in the pile, from the top one down. The second looks out on the right, where photos are thrown to.
const PLACES = [
    { translate: '0px 0px', rotate: '-3deg' },
    { translate: '10px 2px', rotate: '6deg' },
    { translate: '-4px 3px', rotate: '-8deg' },
    { translate: '4px 4px', rotate: '2deg' },
]
const placeOf = (depth: number) => PLACES[Math.min(depth, PLACES.length - 1)]
const THROWN = { translate: '150px -38px', rotate: '19deg' }
const PULL_BACK = 'cubic-bezier(0.3, 0, 0.4, 1)', THROW = 'cubic-bezier(0.5, 0, 0.2, 1)'

// It starts to fly and changes its mind
const HINT: Keyframe[] = [
    { translate: '0px 0px', rotate: '0deg', easing: PULL_BACK },
    { translate: '-7px 3px', rotate: '-4deg', offset: 0.3, easing: THROW },
    { translate: '30px -8px', rotate: '8deg', offset: 0.62, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' },
    { translate: '0px 0px', rotate: '0deg' },
]

/** A click throws the top photo to the back of the pile. */
export default function PhotoPile({ photos }: { photos: IPhoto[] }) {
    const [top, setTop] = useState(0)
    const busy = useRef(false)
    const pile = useRef<HTMLSpanElement>(null)
    const count = photos.length

    useEffect(() => {
        if (count < 2) return
        return hintOnce('photos', 2000, () => {
            if (!busy.current && !pile.current?.matches(':hover')) pile.current?.querySelector('[data-top] > *')?.animate(HINT, 950)
        })
    }, [count])

    const next = async () => {
        if (busy.current) return
        markUsed('photos')
        const card = pile.current?.children[top] as HTMLElement | undefined
        const following = (top + 1) % count
        if (!card || prefersReducedMotion()) return setTop(following)
        busy.current = true
        card.firstElementChild?.getAnimations().forEach((animation) => animation.cancel())
        // It may still be on its way to the top, when someone clicks fast
        const { translate, rotate } = getComputedStyle(card)
        const leave = card.animate([
            { translate, rotate, easing: PULL_BACK },
            { translate: '-7px 3px', rotate: '-7deg', offset: 0.35, easing: THROW },
            THROWN,
        ], { duration: 380, fill: 'forwards' })
        try {
            await leave.finished
            // Now it is beside the pile, so it can slip under the others
            setTop(following)
            card.animate([THROWN, placeOf(count - 1)], { duration: 420, easing: 'cubic-bezier(0.34, 1.35, 0.64, 1)' })
            leave.cancel()
        } finally {
            busy.current = false
        }
    }

    const polaroid = ({ src, caption, alt }: IPhoto, index: number) => (
        <Polaroid caption={caption}>
            {/* Already sized and compressed. Optimizing it again made it blurry. */}
            <Image src={src} alt={alt} width={640} height={640} unoptimized className="size-36" {...(index === 0 ? { priority: true } : { loading: 'eager', fetchPriority: 'low' })} />
        </Polaroid>
    )

    if (count < 2) return <div className="-rotate-3">{photos.map(polaroid)}</div>

    return (
        <button type="button" onClick={next} aria-label={`Next photo. Now: ${photos[top].caption}`} className="group/pile block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent">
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
    )
}
