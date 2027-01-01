'use client'

import { KeyboardEvent, useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { FiSearch, FiX } from 'react-icons/fi'
import { getLenis } from '@/components/SmoothScroll'
import type { ISearchItem } from '@/utils/search'
import { simplify } from '@/utils/slugify'

interface ISearch {
    items: ISearchItem[]
    open: boolean
    setOpen: (open: boolean) => void
}

/** Opens an expandable row on the homepage, if that is what the address points to. */
function openRow(hash: string) {
    const target = document.getElementById(hash.slice(1))
    if (target instanceof HTMLDetailsElement) target.open = true
    return target
}

/** The keyboard and screen readers go on from the result, not from the search button. */
function moveFocus(target: HTMLElement | null) {
    if (!target) return
    target.tabIndex = -1
    target.style.outline = 'none'
    target.focus({ preventScroll: true })
}

function find(items: ISearchItem[], query: string) {
    const split = (text: string) => simplify(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean)
    const wanted = split(query)
    if (!query.trim()) return items.filter(({ type }) => type === 'Post')
    if (wanted.length === 0) return []
    // Every typed word must start a word of the item, so "eth" does not find "methods"
    const has = (text: string) => wanted.every((word) => split(text).some((other) => other.startsWith(word)))
    const inTitle = ({ title }: ISearchItem) => has(title)
    const matches = items.filter(({ title, type, words }) => has(`${title} ${type} ${words}`))
    return [...matches.filter(inTitle), ...matches.filter((item) => !inTitle(item))]
}

export default function Search({ items, open, setOpen }: Readonly<ISearch>) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const pathname = usePathname()

    useEffect(() => {
        const toggle = (event: globalThis.KeyboardEvent) => {
            if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) return
            event.preventDefault()
            setOpen(!dialogRef.current?.open)
        }
        addEventListener('keydown', toggle)
        return () => removeEventListener('keydown', toggle)
    }, [setOpen])

    useEffect(() => {
        const dialog = dialogRef.current
        if (!open || !dialog) return
        dialog.showModal()
        getLenis()?.stop()
        return () => {
            getLenis()?.start()
            dialog.close()
        }
    }, [open])

    useEffect(() => { moveFocus(openRow(location.hash)) }, [pathname])

    return (
        <dialog
            ref={dialogRef}
            aria-label="Search"
            onClose={() => setOpen(false)}
            onClick={(event) => { if (event.target === event.currentTarget) setOpen(false) }}
            className="mx-auto mt-4 sm:mt-[12vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-xl border border-border-default bg-bg-elevated text-text-secondary shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-xs"
        >
            {open && <Panel items={items} close={() => setOpen(false)} />}
        </dialog>
    )
}

function Panel({ items, close }: Readonly<{ items: ISearchItem[]; close: () => void }>) {
    const router = useRouter()
    const pathname = usePathname()
    const [query, setQuery] = useState('')
    const [active, setActive] = useState(0)
    const listRef = useRef<HTMLUListElement>(null)
    const results = find(items, query)

    useEffect(() => { listRef.current?.children[active]?.scrollIntoView({ block: 'nearest', behavior: 'instant' }) }, [active])

    const go = ({ href }: ISearchItem) => {
        close()
        const [path, hash] = href.split('#')
        if (!hash || path !== pathname) return router.push(href)
        history.pushState(null, '', href)
        const target = openRow(`#${hash}`)
        // After the window has closed, because the page stands still until then
        if (target) requestAnimationFrame(() => {
            const lenis = getLenis()
            if (lenis) lenis.scrollTo(target)
            else target.scrollIntoView()
            moveFocus(target)
        })
    }

    const onKeyDown = (event: KeyboardEvent) => {
        if (event.nativeEvent.isComposing || results.length === 0) return
        const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
        if (step) setActive((active + step + results.length) % results.length)
        else if (event.key === 'Enter') go(results[active])
        else return
        event.preventDefault()
    }

    return (
        <>
            <div className="flex items-center gap-3 border-b border-border-default px-4">
                <FiSearch aria-hidden className="flex-none text-lg" />
                <input
                    autoFocus
                    role="combobox"
                    aria-expanded
                    aria-controls="search-results"
                    aria-activedescendant={results.length > 0 ? `search-${active}` : undefined}
                    aria-label="Search posts, projects and experience"
                    placeholder="Search…"
                    autoComplete="off"
                    spellCheck={false}
                    value={query}
                    onChange={(event) => { setQuery(event.target.value); setActive(0) }}
                    onKeyDown={onKeyDown}
                    className="w-full bg-transparent py-4 text-base text-text-primary outline-none placeholder:text-text-secondary"
                />
                <button type="button" onClick={close} aria-label="Close" className="-mr-3 flex size-11 flex-none cursor-pointer items-center justify-center text-lg hover:text-accent focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent lg:hidden"><FiX aria-hidden /></button>
            </div>
            <ul ref={listRef} id="search-results" role="listbox" aria-label="Results" data-lenis-prevent className="max-h-[35svh] sm:max-h-[min(24rem,50vh)] overflow-y-auto overscroll-contain p-2">
                {results.map((item, index) => (
                    <li
                        key={item.href}
                        id={`search-${index}`}
                        role="option"
                        aria-selected={index === active}
                        onPointerMove={() => setActive(index)}
                        onClick={() => go(item)}
                        className={`flex cursor-pointer items-baseline justify-between gap-4 rounded-md px-3 py-2.5 ${index === active ? 'bg-bg-highlight text-text-primary' : ''}`}
                    >
                        <span className="min-w-0 truncate">{item.title}</span>
                        <span className="flex-none text-xs text-text-secondary">{item.type}</span>
                    </li>
                ))}
            </ul>
            <p role="status" className={results.length > 0 ? 'sr-only' : 'px-5 pb-6 pt-2 text-sm'}>{results.length > 0 ? `${results.length} results` : 'Nothing found'}</p>
        </>
    )
}
