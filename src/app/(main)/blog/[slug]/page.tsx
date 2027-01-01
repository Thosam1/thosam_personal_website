import { getAllPostsMetadata, getPostContent, getPostMetadata } from '@/utils/blog/utils'

import matter from 'gray-matter'
import { format, parseISO } from 'date-fns';
import readingTime from 'reading-time'; // to get reading time of the blog post based how many words there are
import { Divider } from '@/components/Divider';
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

	return (
		<>
			<script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}} />
			<article>
				<div className="container max-w-(--breakpoint-md) mx-auto pt-16 pb-8 px-8">
					<div className="items-center flex flex-wrap">
						<div className="w-full ml-auto mr-auto text-left no-underline">
							<div className="text-center">
								<p className="text-md text-text-secondary pt-12 pb-4">
									<time dateTime={post.data.publishedAt}>{format(parseISO(post.data.publishedAt), 'MMMM dd, yyyy')}</time>
									{'   -   '}
									{readingTime(post.content).text}
								</p>
								<h1 className="text-4xl font-semibold pb-14 text-text-primary">
									{post.data.title}
								</h1>
							</div>
							<Divider/>
							<MarkdownRenderer content={post.content}/>
						</div>
					</div>
				</div>
			</article>
		</>
	)
}

export default Blog;
