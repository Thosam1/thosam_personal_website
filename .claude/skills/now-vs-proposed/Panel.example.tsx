'use client'
// PROTOTYPE, never merged: switches for the ideas on the real pages
// To adapt: IDEAS, ROWS, the 'proto-2' storage key and the greeting. Without GSAP, remove its import and its timeScale line.
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from '@/animations/gsapAnimations'

const IDEAS: Record<string, string> = { first: 'Rows: first try', soft: 'Rows: soft', softer: 'Rows: softer', toc: 'Gliding blue line', narrow: 'Shorter lines in posts' }
const KEYS = Object.keys(IDEAS), ROWS = KEYS.slice(0, 3)

export default function Panel() {
    const pathname = usePathname()
    const [on, setOn] = useState<string[] | null>(null)
    const [slow, setSlow] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const wanted = new URLSearchParams(location.search).get('p')
        const start = wanted === null ? JSON.parse(localStorage.getItem('proto-2') ?? 'null') ?? ['soft', 'toc'] : wanted.split(',').filter((key) => KEYS.includes(key))
        setOn(start) // eslint-disable-line react-hooks/set-state-in-effect
        setOpen(innerWidth > 1100) // eslint-disable-line react-hooks/set-state-in-effect
        // iPhones only show a pressed state when something listens for touches
        document.addEventListener('touchstart', () => {}, { passive: true })
    }, [])

    useEffect(() => {
        if (!on) return
        const live = pathname === '/proto' ? [] : on
        KEYS.forEach((key) => document.documentElement.classList.toggle(`p-${key}`, live.includes(key)))
        localStorage.setItem('proto-2', JSON.stringify(on))
    }, [on, pathname])

    useEffect(() => {
        gsap.globalTimeline.timeScale(slow ? 0.1 : 1)
        if (!slow) return
        const brake = () => document.getAnimations().forEach((animation) => { animation.playbackRate = 0.1 })
        document.addEventListener('transitionrun', brake)
        document.addEventListener('animationstart', brake)
        return () => { document.removeEventListener('transitionrun', brake); document.removeEventListener('animationstart', brake) }
    }, [slow])

    if (!on) return null
    const box = (key: string, label: string, checked: boolean, change: () => void) => (
        <label key={key} className="flex cursor-pointer items-center gap-2 py-1"><input type="checkbox" checked={checked} onChange={change} />{label}</label>
    )
    // Only one way to open the rows at a time
    const flip = (key: string) => setOn(on.includes(key) ? on.filter((other) => other !== key) : [...on.filter((other) => !(ROWS.includes(key) && ROWS.includes(other))), key])

    return (
        <details open={open} onToggle={(event) => setOpen(event.currentTarget.open)} className="fixed bottom-3 left-3 z-50 max-h-[80dvh] w-56 overflow-y-auto rounded-md border border-border-default bg-bg-elevated p-3 text-xs text-text-primary shadow-xl">
            <summary className="cursor-pointer font-semibold">Prototype switches</summary>
            <div className="pt-2">
                {pathname !== '/proto' && <>
                    {KEYS.map((key) => box(key, IDEAS[key], on.includes(key), () => flip(key)))}
                    <hr className="my-2" />
                </>}
                {box('slow', '10× slow motion', slow, () => setSlow(!slow))}
                <div className="flex flex-wrap gap-x-3 gap-y-1 pt-2 underline">
                    {pathname !== '/proto' && <><button type="button" onClick={() => setOn([])}>All off</button></>}
                    <button type="button" onClick={() => { localStorage.removeItem('visited'); location.href = '/' }}>Replay greeting</button>
                    <a href="/proto">Side by side</a>
                </div>
            </div>
        </details>
    )
}
