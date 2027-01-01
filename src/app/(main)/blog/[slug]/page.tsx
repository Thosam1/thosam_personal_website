import { existsSync } from 'fs'
import path from 'path'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { getAllPostsMetadata, getHeadings, getPostContent, getPostMetadata } from '@/utils/blog/utils'

import matter from 'gray-matter'
import { format, parseISO } from 'date-fns';
import readingTime from 'reading-time'; // to get reading time of the blog post based how many words there are
import ListenButton from '@/components/ListenButton';
import SocialLinks from '@/components/SocialLinks';
import TableOfContents from '@/components/TableOfContents';
import { MarkdownRenderer } from '@/components/markdown/MarkdownRenderer';
import { Metadata } from 'next'
import { IBlogPostMetadata } from '@/utils/interfaces';
import { FULL_NAME } from '@/constants';

export const dynamicParams = false

export function generateStaticParams() {
    return getAllPostsMetadata().map(({ slug }) => ({ slug }))
}

// Generate metadata for SEO
interface IProps {
	params: Promise<{ slug: string }>,
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata(props: IProps): Promise<Metadata | undefined> {
    const params = await props.params;
    const currentPostMetaData: IBlogPostMetadata = getPostMetadata(params.slug)
    let title = currentPostMetaData.title
    let description = currentPostMetaData.summary
    let url = `${process.env.WEBSITE_URL}/blog/${currentPostMetaData.slug}`

    return {
		title,
		description,
		verification: { google: process.env.GOOGLE_SEO_CODE },
		alternates: {
			canonical: url,
		},
		openGraph: {
			title,
			description,
			url,
			type: 'article',
			locale: 'en_IE',
			publishedTime: currentPostMetaData.publishedAt,
			authors: [FULL_NAME],
			tags: currentPostMetaData.tags,
			siteName: FULL_NAME,
			images: [`${process.env.WEBSITE_URL}/website_thumbnail.png`],
		},
		twitter: {
			title,
			description,
			card: 'summary_large_image',
			images: [`${process.env.WEBSITE_URL}/website_thumbnail.png`],
		},
	}
}

interface IBlogProps {
	params: Promise<{
		slug: string;
	}>;
}

const Blog: React.FC<IBlogProps> = async (props: IBlogProps) => {

	const slug: string = (await props.params).slug

	const post: matter.GrayMatterFile<string> = getPostContent(slug)

	const url = `${process.env.WEBSITE_URL}/blog/${slug}`
	const person = {
		'@type': 'Person',
		'@id': `${process.env.WEBSITE_URL}/#person`,
		name: FULL_NAME,
		url: process.env.WEBSITE_URL,
	}
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: post.data.title,
		description: post.data.summary,
		datePublished: post.data.publishedAt,
		url,
		mainEntityOfPage: url,
		image: `${process.env.WEBSITE_URL}/website_thumbnail.png`,
		inLanguage: 'en',
		keywords: post.data.tags,
		author: person,
		publisher: person,
	}

	// The page shows its own table of contents, so the heading some posts reserve for it goes away.
	const content = post.content.replace(/^# Table of contents$/m, '')
	const headings = getHeadings(content)
	const audio = `/audio/${slug}.m4a`
	const sections = headings.filter(({ level }) => level < 3)

	return (
		<article className="mx-auto max-w-3xl px-6 pb-16 pt-20">
			<script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}} />
			<div className="relative">
				<header className="pb-8">
					<p className="text-sm">
						<time dateTime={post.data.publishedAt}>{format(parseISO(post.data.publishedAt), 'MMMM d, yyyy')}</time>
						{' · '}{readingTime(post.content).text}{post.data.tags?.length > 0 && ` · ${post.data.tags.join(', ')}`}
					</p>
					<h1 className="pt-2 text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl sm:leading-tight">{post.data.title}</h1>
					{existsSync(path.join(process.cwd(), 'public', audio)) && <ListenButton src={audio} title={post.data.title}/>}
				</header>
				{sections.length > 0 && <TableOfContents headings={sections}/>}
				<MarkdownRenderer content={content} headings={headings}/>
			</div>
			<Ending slug={slug}/>
		</article>
	)
}

const Ending = ({ slug }: { slug: string }) => {
	const posts = getAllPostsMetadata().toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt))
	const index = posts.findIndex((post) => post.slug === slug)
	const older = posts[index + 1], newer = posts[index - 1]
	const box = 'group flex flex-col gap-1 rounded-md border border-border-default bg-bg-elevated p-4 transition duration-200 hover:border-accent focus-visible:outline-2 focus-visible:outline-accent motion-safe:hover:-translate-y-0.5'
	const title = 'font-semibold text-text-primary transition-colors group-hover:text-accent'

	return (
		<footer className="mt-16 border-t border-border-default pt-8">
			<div className="flex items-center gap-4 pb-8">
				<Image src="/home/thosam-nepal.webp" alt="" width={64} height={64} className="flex-none rounded-full"/>
				<div>
					<p className="font-semibold text-text-primary">{FULL_NAME} <span className="whitespace-nowrap font-normal text-text-secondary">(@tho_norlha)</span></p>
					<SocialLinks/>
				</div>
			</div>
			{/* No prefetch: preloading a post also downloads its images. */}
			<nav aria-label="More posts" className="grid gap-4 sm:grid-cols-2">
				{older && <Link href={`/blog/${older.slug}`} prefetch={false} className={box}><span className="flex items-center gap-1 text-sm"><FiArrowLeft aria-hidden/> Previous</span><span className={title}>{older.title}</span></Link>}
				{newer && <Link href={`/blog/${newer.slug}`} prefetch={false} className={`${box} text-right sm:col-start-2`}><span className="flex items-center justify-end gap-1 text-sm">Next <FiArrowRight aria-hidden/></span><span className={title}>{newer.title}</span></Link>}
			</nav>
		</footer>
	)
}

export default Blog;
