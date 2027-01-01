import Link from 'next/link'
import { format, parseISO } from 'date-fns'
import { getAllPostsMetadata } from '@/utils/blog/utils'
import type { Metadata } from 'next';
import { FULL_NAME } from '@/constants';

const title = 'Blog | Thösam Norlha-Tsang'
const description = 'Hello there 👋, this is my blog where I write articles 😄'
const url = `${process.env.WEBSITE_URL}/blog`;
export const metadata: Metadata = {
	title,
	description,
	verification: { google: process.env.GOOGLE_SEO_CODE },
	alternates: {
		canonical: url,
	},
	openGraph: {
		type: 'website',
		locale: 'en_IE',
		url,
		siteName: FULL_NAME,
		title,
		description,
		images: [`${process.env.WEBSITE_URL}/website_thumbnail.png`]
	},
	twitter: {
		title,
		description,
		card: 'summary_large_image', // summary_large_image
		images: [`${process.env.WEBSITE_URL}/website_thumbnail.png`]
	},
}

export default function Blog() {
	const posts = getAllPostsMetadata().toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt))

	return (
		<div className="mx-auto max-w-3xl px-6 pb-16 pt-20">
			<h1 className="pb-10 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">Writings</h1>
			<ul className="border-t border-border-default">
				{posts.map(({ slug, title, publishedAt }) => (
					<li key={slug} className="border-b border-border-default">
						{/* No prefetch: preloading a post also downloads its images. */}
						<Link href={`/blog/${slug}`} prefetch={false} className="group flex items-baseline justify-between gap-6 py-4 focus-visible:outline-2 focus-visible:outline-accent">
							<h2 className="text-lg leading-snug text-text-primary transition-colors group-hover:text-accent">{title}</h2>
							<time dateTime={publishedAt} className="flex-none text-sm tabular-nums">{format(parseISO(publishedAt), 'MMMM yyyy')}</time>
						</Link>
					</li>
				))}
			</ul>
		</div>
	)
}
