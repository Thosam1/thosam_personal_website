'use client'

import { useEffect, useRef, useState } from 'react'
import { Caveat } from 'next/font/google'
import { hintOnce, markUsed } from '@/utils/hints'

const handwriting = Caveat({ subsets: ['latin'], weight: '600' })
// The Tibetan fonts of Apple, Windows and Android
const TIBETAN_FONT = { fontFamily: 'Kailasa, "Microsoft Himalaya", "Noto Serif Tibetan", serif' }

/** The name turns into Tibetan and back like a wheel (globals.css), with its meaning written above. Once by itself, then on click. */
export default function HeroName() {
    // idle: nothing has moved yet
    const [shown, setShown] = useState<'idle' | 'tibetan' | 'latin'>('idle')
    const back = useRef<ReturnType<typeof setTimeout>>(undefined)
    const tibetan = shown === 'tibetan'

    useEffect(() => {
        // After the photo has shown its hint, so the two never move together
        const cancel = hintOnce('name', 3600, () => {
            setShown('tibetan')
            back.current = setTimeout(() => setShown('latin'), 3600)
        })
        return () => { cancel(); clearTimeout(back.current) }
    }, [])

    const turn = () => {
        markUsed('name')
        clearTimeout(back.current)
        setShown(tibetan ? 'latin' : 'tibetan')
    }

    return (
        <span data-name={shown} className="relative inline-block">
            <button type="button" aria-expanded={tibetan} onClick={turn} className="inline-grid cursor-pointer items-baseline justify-items-start transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                <span data-latin aria-hidden={tibetan}>Thösam</span>{' '}
                <span data-tibetan aria-hidden={!tibetan} lang="bo" style={TIBETAN_FONT} className="whitespace-nowrap text-[1.22em] font-normal leading-none">ཐོས་བསམ།</span>
            </button>{' '}
            <span data-meaning aria-hidden={!tibetan} className={`${handwriting.className} pointer-events-none absolute bottom-full left-1/4 mb-0.5 w-max -rotate-3 px-1 text-xl leading-none tracking-normal text-accent sm:mb-1 sm:text-2xl sm:leading-none`}>to listen and to reflect</span>
        </span>
    )
}
