import Link from 'next/link'
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi'

interface IArrowLink {
	href: string
	children: string
	/** Screen readers hear this instead. It must start with the visible text. */
	label?: string
}

const STYLE = 'inline-flex items-center gap-1 py-1 text-sm pointer-coarse:py-3 font-medium text-text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent'

export default function ArrowLink({ href, children, label }: Readonly<IArrowLink>) {
	// No prefetch: preloading a blog post also downloads all its images
	if (href.startsWith('/')) return (
		<Link href={href} prefetch={false} aria-label={label} className={STYLE}>{children}<FiArrowRight data-arrow="right" aria-hidden className="text-text-secondary" /></Link>
	)
	return (
		<a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={STYLE}>{children}<FiArrowUpRight data-arrow="up" aria-hidden className="text-text-secondary" /></a>
	)
}
