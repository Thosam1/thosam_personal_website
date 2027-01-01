import { NEWSLETTER_LINK } from '@/constants'

export default function Newsletter() {
    return (
        <section className="mx-auto max-w-3xl px-6">
            <div className="flex flex-col items-start gap-4 border-t border-border-default py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                <div>
                    <h2 className="font-semibold text-text-primary">Subscribe to my Newsletter</h2>
                    <p className="pt-1 text-sm">Sign up for my newsletter — interesting ideas and what I&apos;ve been working on</p>
                </div>
                <a href={NEWSLETTER_LINK} target="_blank" rel="noopener noreferrer" className="flex-none rounded-md border border-border-default px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent">Subscribe on Substack</a>
            </div>
        </section>
    )
}
