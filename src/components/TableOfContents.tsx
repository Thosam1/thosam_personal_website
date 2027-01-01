'use client'

import { useEffect, useRef, useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import type { IHeading } from '@/utils/blog/utils'

const Links = ({ headings, active }: { headings: IHeading[]; active?: string }) => (
    <ul className="space-y-0.5 border-l border-border-default text-sm">
        {headings.map(({ id, level, text }) => (
            <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`-ml-px block border-l-2 py-1 leading-snug pointer-coarse:py-3 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${level > 1 ? 'pl-7' : 'pl-4'} ${active === id ? 'border-accent font-medium text-text-primary' : 'border-transparent'}`}>{text}</a>
            </li>
        ))}
    </ul>
)

/** Beside the text on wide screens, folded above it on small ones. The parent needs `relative`. */
export default function TableOfContents({ headings }: { headings: IHeading[] }) {
    const [active, setActive] = useState<string | undefined>(headings[0]?.id)
    const listRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // A clicked heading stops 32px from the top. The short section after it must not count yet.
        const update = () => {
            const passed = headings.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 100)
            // The last sections can be too short to ever reach the top.
            const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2
            setActive((atEnd ? headings.at(-1) : passed.at(-1) ?? headings[0])?.id)
        }
        update()
        addEventListener('scroll', update, { passive: true })
        return () => removeEventListener('scroll', update)
    }, [headings])

    // A long list scrolls by itself, so the marked section stays in view.
    useEffect(() => {
        const list = listRef.current
        const link = list?.querySelector<HTMLElement>('[aria-current]')
        if (list && link) list.scrollTop = link.offsetTop - list.clientHeight / 2
    }, [active])

    return (
        <>
            <details className="group mb-8 rounded-md border border-border-default bg-bg-elevated xl:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-semibold text-text-primary focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                    Table of contents<FiChevronDown aria-hidden className="transition-transform group-open:rotate-180" />
                </summary>
                <nav aria-label="Table of contents" className="px-4 pb-4"><Links headings={headings} /></nav>
            </details>
            <div className="absolute inset-y-0 left-full hidden w-56 xl:block">
                <nav aria-label="Table of contents" className="sticky top-10">
                    <p className="pb-3 text-sm font-semibold text-text-primary">Table of contents</p>
                    <div ref={listRef} data-lenis-prevent className="relative max-h-[calc(100dvh-9rem)] overflow-y-auto"><Links headings={headings} active={active} /></div>
                </nav>
            </div>
        </>
    )
}
