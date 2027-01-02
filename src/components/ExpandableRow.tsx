import Image from 'next/image'
import { ReactNode } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { rowAnchor } from '@/utils/slugify'

interface IExpandableRow {
    logo: string
    title: string
    subtitle: string
    dates: string
    children: ReactNode
}

export default function ExpandableRow({ logo, title, subtitle, dates, children }: Readonly<IExpandableRow>) {
    return (
        <details id={rowAnchor(title, subtitle)} className="group scroll-mt-4 border-b border-border-default">
            <summary className="group/row flex cursor-pointer list-none items-center gap-4 py-4 focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                <Image src={logo} alt="" width={40} height={40} className="size-10 flex-none rounded-md border border-border-default transition-transform duration-200 motion-safe:group-hover/row:scale-110 dark:border-0" />
                <div className="min-w-0 flex-1">
                    <h3 className="font-semibold leading-tight text-text-primary transition-colors group-hover/row:text-accent">{title}</h3>
                    <p className="text-sm">{subtitle}</p>
                </div>
                <span className="flex-none text-right text-xs tabular-nums max-sm:max-w-20 sm:text-sm">{dates}</span>
                <FiChevronDown aria-hidden className="flex-none transition group-open:rotate-180 group-hover/row:text-accent" />
            </summary>
            <div className="pb-6 font-light leading-relaxed sm:pl-14">{children}</div>
        </details>
    )
}
