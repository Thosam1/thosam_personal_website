'use client'

import Image from 'next/image'
import { MouseEvent, ReactNode } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { rowAnchor } from '@/utils/slugify'

interface IExpandableRow {
    logo: string
    title: string
    subtitle: string
    dates: string
    children: ReactNode
}

/** Browsers hide the content of a closed row at once, so a row stays open until it has folded up (globals.css). */
async function close(event: MouseEvent<HTMLElement>) {
    const row = event.currentTarget.parentElement as HTMLDetailsElement
    if (!row.open) return
    event.preventDefault()
    // Clicked again while it folds: open it again
    if ('closing' in row.dataset) return void delete row.dataset.closing
    row.dataset.closing = ''
    await Promise.allSettled(row.getAnimations({ subtree: true }).map(({ finished }) => finished))
    if (!('closing' in row.dataset)) return
    row.open = false
    delete row.dataset.closing
}

export default function ExpandableRow({ logo, title, subtitle, dates, children }: Readonly<IExpandableRow>) {
    return (
        <details data-row id={rowAnchor(title, subtitle)} className="scroll-mt-4 border-b border-border-default">
            <summary onClick={close} className="group/row flex cursor-pointer list-none items-center gap-4 py-4 max-[22.5rem]:flex-wrap focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                <Image src={logo} alt="" width={40} height={40} className="size-10 flex-none rounded-md border border-border-default transition-transform duration-200 motion-safe:group-hover/row:scale-110 dark:border-0" />
                <div className="min-w-0 flex-1">
                    <h3 className="font-semibold leading-tight text-text-primary transition-colors group-hover/row:text-accent">{title}</h3>
                    <p className="text-sm">{subtitle}</p>
                </div>
                <span className="flex-none text-right text-xs tabular-nums max-sm:max-w-20 max-[22.5rem]:order-last max-[22.5rem]:max-w-none max-[22.5rem]:-mt-3 max-[22.5rem]:w-full max-[22.5rem]:pl-14 max-[22.5rem]:text-left sm:text-sm">{dates}</span>
                <FiChevronDown aria-hidden className="flex-none group-hover/row:text-accent" />
            </summary>
            <div className="min-h-0 overflow-hidden"><div className="pb-6 leading-relaxed sm:pl-14">{children}</div></div>
        </details>
    )
}
