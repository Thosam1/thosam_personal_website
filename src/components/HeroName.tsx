'use client'

import { useEffect, useRef, useState } from 'react'
import { Caveat } from 'next/font/google'
import { prefersReducedMotion } from '@/animations/gsapAnimations'

const handwriting = Caveat({ subsets: ['latin'], weight: '600' })
// The Tibetan fonts of Apple, Windows and Android
const TIBETAN_FONT = { fontFamily: 'Kailasa, "Microsoft Himalaya", "Noto Serif Tibetan", serif' }

const FIRST = 3600 // after the photo has shown its hint, so the two never move together
const EVERY = 10000
const STAYS = 3600

/** The name turns into Tibetan and back like a wheel (globals.css), with its meaning written above. By itself every 10 seconds, until someone clicks. */
export default function HeroName() {
    // idle: nothing has moved yet
    const [shown, setShown] = useState<'idle' | 'tibetan' | 'latin'>('idle')
    const box = useRef<HTMLSpanElement>(null)
    const timers = useRef<ReturnType<typeof setTimeout>[]>([])
    const tibetan = shown === 'tibetan'

    const stop = () => {
        timers.current.forEach(clearTimeout)
        timers.current = []
    }

    useEffect(() => {
        const roll = () => {
            timers.current = [setTimeout(roll, EVERY)]
            // Nobody sees it, or a screen reader is on it
            if (prefersReducedMotion() || document.hidden || !box.current || box.current.getBoundingClientRect().bottom < 0 || box.current.matches(':focus-within')) return
            setShown('tibetan')
            timers.current.push(setTimeout(() => setShown('latin'), STAYS))
        }
        timers.current = [setTimeout(roll, FIRST)]
        return stop
    }, [])

    const turn = () => {
        stop()
        setShown(tibetan ? 'latin' : 'tibetan')
    }

    return (
        <span ref={box} data-name={shown} className="relative inline-block">
            <button type="button" aria-expanded={tibetan} onClick={turn} className="inline-grid cursor-pointer items-baseline justify-items-start transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                <span data-latin aria-hidden={tibetan}>Thösam</span>{' '}
                <span data-tibetan aria-hidden={!tibetan} lang="bo" style={TIBETAN_FONT} className="whitespace-nowrap text-[1.22em] font-normal leading-none">ཐོས་བསམ།</span>
            </button>{' '}
            <span data-meaning aria-hidden={!tibetan} className={`${handwriting.className} pointer-events-none absolute bottom-full left-1/4 mb-0.5 w-max -rotate-3 px-1 text-xl leading-none tracking-normal text-accent sm:mb-1 sm:text-2xl sm:leading-none`}>to listen and to reflect</span>
        </span>
    )
}
