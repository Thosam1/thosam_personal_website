'use client'

import { useEffect, useRef, useState } from 'react'
import { FiCopy, FiMail } from 'react-icons/fi'
import { EMAIL, EMAIL_LINK } from '@/constants'

const HALF_WIDTH = 112 // half of w-56
const ROW = 'rounded-md px-2.5 py-2.5 hover:bg-bg-highlight focus-visible:outline-2 focus-visible:outline-accent'

/** The envelope opens a bubble to copy the address, because a mail link does nothing for people without a mail app. */
export default function EmailLink({ className }: { className: string }) {
    const [open, setOpen] = useState(false)
    const [copied, setCopied] = useState(false)
    const box = useRef<HTMLSpanElement>(null)
    const icon = useRef<HTMLAnchorElement>(null)
    const bubble = useRef<HTMLSpanElement>(null)

    useEffect(() => {
        if (!copied) return
        const timer = setTimeout(() => setCopied(false), 2000)
        return () => clearTimeout(timer)
    }, [copied])

    useEffect(() => {
        if (!open) return
        const outside = (event: Event) => { if (!box.current?.contains(event.target as Node)) setOpen(false) }
        const escape = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return
            setOpen(false)
            icon.current?.focus()
        }
        document.addEventListener('pointerdown', outside)
        document.addEventListener('focusin', outside)
        document.addEventListener('keydown', escape)
        return () => {
            document.removeEventListener('pointerdown', outside)
            document.removeEventListener('focusin', outside)
            document.removeEventListener('keydown', escape)
        }
    }, [open])

    const toggle = (event: React.MouseEvent) => {
        event.preventDefault()
        // Centred under the envelope, but never past the edge of a small screen
        const { left, width } = icon.current!.getBoundingClientRect()
        const middle = left + width / 2, last = document.documentElement.clientWidth - 12 - HALF_WIDTH
        bubble.current!.style.marginLeft = `${Math.max(12 + HALF_WIDTH, Math.min(middle, last)) - middle - HALF_WIDTH}px`
        setOpen(!open)
    }

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL)
            setCopied(true)
        } catch { /* Not allowed. The address is still there to read, and the mail app is one line below. */ }
    }

    return (
        <span ref={box} className="relative block">
            {/* Without JavaScript it is a normal mail link */}
            <a ref={icon} href={EMAIL_LINK} onClick={toggle} aria-label="Email" title="Email" aria-expanded={open} className={className}><FiMail aria-hidden /></a>
            <span ref={bubble} className={`absolute left-1/2 top-full z-30 w-56 origin-top rounded-lg border border-border-default bg-bg-elevated p-1.5 text-sm shadow-xl transition-[opacity,scale] duration-150 starting:opacity-0 motion-safe:starting:scale-95 in-[footer]:bottom-full in-[footer]:top-auto in-[footer]:origin-bottom ${open ? 'block' : 'hidden'}`}>
                <button type="button" onClick={copy} aria-label={`Copy ${EMAIL}`} className={`flex w-full cursor-pointer items-center justify-between font-medium text-text-primary ${ROW}`}>
                    <span>{copied ? 'Copied' : EMAIL}</span>
                    {/* The copy sign fades out while the tick draws itself */}
                    <span aria-hidden className="relative grid size-[1em] place-items-center">
                        <FiCopy className={`absolute transition-[opacity,scale] duration-150 ${copied ? 'scale-50 opacity-0' : ''}`} />
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="absolute size-full text-green-600 dark:text-green-400">
                            <path d="M4 12.5 9.5 18 20 6.5" pathLength="1" strokeDasharray="1" strokeDashoffset={copied ? 0 : 1} className={copied ? 'motion-safe:transition-[stroke-dashoffset] motion-safe:delay-75 motion-safe:duration-300' : 'opacity-0'} />
                        </svg>
                    </span>
                </button>
                <a href={EMAIL_LINK} className={`block ${ROW}`}>Open mail app</a>
                <span role="status" className="sr-only">{copied ? 'Copied' : ''}</span>
            </span>
        </span>
    )
}
