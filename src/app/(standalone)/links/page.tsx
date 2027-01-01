import { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import Newsletter from '@/components/Newsletter'
import Polaroid from '@/components/Polaroid'
import SocialLinks from '@/components/SocialLinks'
import { EMAIL_LINK, FULL_NAME, TAGLINE } from '@/constants'
import { getAllPostsMetadata } from '@/utils/blog/utils'

const STYLE = 'group flex items-center justify-between gap-6 border-t border-border-default py-4 focus-visible:outline-2 focus-visible:outline-accent'

/** The page for the link in the Instagram and YouTube bio, so it is made for a phone. */
export default function LinksPage() {
    const latest = getAllPostsMetadata().toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt))[0]

    return (
        <main className="mx-auto max-w-xl px-6 pb-12 pt-12">
            <header>
                <Polaroid caption="Nepal 2026" className="ml-1 -rotate-3">
                    <Image src="/home/thosam-nepal.webp" alt={FULL_NAME} width={640} height={640} priority unoptimized className="size-36" />
                </Polaroid>
                <h1 className="pt-6 text-3xl font-bold leading-tight tracking-tight text-text-primary">
                    {FULL_NAME}{' '}
                    <span className="whitespace-nowrap text-base font-normal tracking-normal text-text-secondary">(@tho_norlha)</span>
                </h1>
                <p className="pt-2 leading-relaxed">{TAGLINE}</p>
                <SocialLinks className="pb-6 pt-2" />
            </header>
            <div className="-mx-6"><Newsletter /></div>
            <nav aria-label="Links" className="border-b border-border-default">
                <Row href={`/blog/${latest.slug}`} title={latest.title} text={latest.summary}>Latest Post</Row>
                <Row href="/" title="Portfolio" text="View my work & projects" />
                <Row href="/blog" title="Writings" text="Read my latest articles" />
                <Row href={EMAIL_LINK} title="Contact Me" text="Get in touch via email" />
            </nav>
        </main>
    )
}

function Row({ href, title, text, children }: Readonly<{ href: string; title: string; text: string; children?: ReactNode }>) {
    const [Arrow, direction] = href.startsWith('/') ? [FiArrowRight, 'right'] : [FiArrowUpRight, 'up']
    return (
        // No prefetch: preloading a post also downloads its images
        <Link href={href} prefetch={false} className={STYLE}>
            <span className="min-w-0">
                {children && <span className="block pb-1 text-xs font-semibold text-accent">{children}</span>}
                <span className="block font-semibold text-text-primary transition-colors group-hover:text-accent">{title}</span>
                <span className="block text-sm">{text}</span>
            </span>
            <Arrow data-arrow={direction} aria-hidden className="flex-none text-lg group-hover:text-accent" />
        </Link>
    )
}
