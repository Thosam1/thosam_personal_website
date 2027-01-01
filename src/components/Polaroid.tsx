import { ReactNode } from 'react'
import { Caveat } from 'next/font/google'

const handwriting = Caveat({ subsets: ['latin'], weight: '600' })

export default function Polaroid({ caption, className = '', children }: { caption: string; className?: string; children: ReactNode }) {
    return (
        <figure className={`w-fit bg-white p-2 shadow-xl shadow-black/40 ${className}`}>
            {children}
            <figcaption className={`${handwriting.className} flex min-h-9 items-end justify-center pt-2 text-center text-2xl leading-none text-neutral-700`}>{caption}</figcaption>
        </figure>
    )
}
