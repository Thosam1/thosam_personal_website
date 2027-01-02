import { FiArrowUpRight } from 'react-icons/fi'
import { NEWSLETTER_LINK } from '@/constants'

export default function Newsletter() {
    return (
        <section className="mx-auto max-w-3xl px-6">
            <div className="flex flex-col items-start gap-4 border-t border-border-default py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                <div>
                    <h2 className="font-semibold text-text-primary">Subscribe to my Newsletter</h2>
                    <p className="pt-1 text-sm">Interesting ideas and what I have been working on</p>
                </div>
                <a href={NEWSLETTER_LINK} target="_blank" rel="noopener noreferrer" className="flex flex-none items-center gap-1.5 rounded-md bg-text-primary px-4 py-2.5 text-sm font-medium text-bg-base transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-safe:active:scale-94">Subscribe on Substack<FiArrowUpRight data-arrow="up" aria-hidden /></a>
            </div>
        </section>
    )
}
