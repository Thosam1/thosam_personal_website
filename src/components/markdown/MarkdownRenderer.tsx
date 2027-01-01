import path from 'node:path'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import sharp from 'sharp'
import Polaroid from '@/components/Polaroid'
import type { IHeading } from '@/utils/blog/utils'
import CustomLink from './CustomLink'
import CodeBlock from './CodeBlock'

type HtmlNode = { tagName?: string; value?: string; properties?: Record<string, unknown>; children?: HtmlNode[]; position?: { start: { line: number } } }

const find = (node: HtmlNode, tag: string): HtmlNode | undefined => node.tagName === tag ? node : node.children?.map((child) => find(child, tag)).find(Boolean)
const textOf = (node?: HtmlNode): string => node?.value ?? node?.children?.map(textOf).join('') ?? ''

/** Posts write image paths relative to /blog, with or without the blog folder. */
const resolveSrc = (src: string) => src.startsWith('./') ? `/blog/${src.slice(2).replace(/^blog\//, '')}` : src

/** Real pixel sizes, so the browser keeps the space free before an image loads. */
async function getImageSizes(content: string) {
    const sources = new Set([...content.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g)].map((match) => resolveSrc(match[1])).filter((src) => src.startsWith('/')))
    return Object.fromEntries(await Promise.all([...sources].map(async (src) => {
        try {
            const { width, height } = await sharp(path.join(process.cwd(), 'public', decodeURIComponent(src.split('?')[0]))).metadata()
            return [src, { width, height }]
        } catch (error) {
            console.warn(`No image size for ${src}:`, error)
            return [src, {}]
        }
    })))
}

export async function MarkdownRenderer({ content, headings }: { content: string; headings: IHeading[] }) {
    const sizes = await getImageSizes(content)
    const idOf = (node?: HtmlNode) => headings.find(({ line }) => line === node?.position?.start.line)?.id
    let polaroids = 0, images = 0
    // The first picture is often the first thing on screen, so it must not wait
    const loading = () => images++ ? { loading: 'lazy' as const } : { fetchPriority: 'high' as const }

    return (
        <div className="prose prose-lg max-w-2xl leading-[1.7] text-text-secondary dark:prose-invert prose-headings:scroll-mt-8 prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-text-primary prose-p:my-5 prose-li:my-1.5 dark:text-[#d0d0d0]">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    // Markdown levels render one tag lower, because the post title is the h1.
                    h1: ({ node, ...props }) => <h2 className="mb-4! mt-14! text-3xl!" {...props} id={idOf(node) ?? props.id} />,
                    h2: ({ node, ...props }) => <h3 className="mb-3! mt-10! text-xl!" {...props} id={idOf(node) ?? props.id} />,
                    h3: ({ node, ...props }) => <h4 className="mb-2! mt-8! text-lg!" {...props} id={idOf(node) ?? props.id} />,
                    a: ({ href, children }) => <CustomLink href={href || '/'}>{children}</CustomLink>,
                    code: (props) => <CodeBlock {...props} />,
                    img: ({ src, alt }) => {
                        // Alt text can carry a size: "text|width|height"
                        const [text, width, height] = (alt ?? '').split('|')
                        const url = resolveSrc(String(src))
                        return <img src={url} alt={text.trim()} {...loading()} {...sizes[url]} style={{ width: width ? `${width.trim()}px` : height && 'auto', height: height ? `${height.trim()}px` : 'auto' }} className="mx-auto block rounded-md" />
                    },
                    // Posts write a caption as a one-column table: the image in the header, the text below it.
                    table: ({ node, children }) => {
                        const header = find(node as HtmlNode, 'tr')?.children?.filter(({ tagName }) => tagName === 'th') ?? []
                        const image = header.length === 1 ? find(header[0], 'img') : undefined
                        if (!image) return <div className="my-8 overflow-x-auto"><table className="my-0!">{children}</table></div>
                        const url = resolveSrc(String(image.properties?.src))
                        return (
                            <Polaroid caption={textOf(find(node as HtmlNode, 'tbody')).trim()} className={`not-prose mx-auto my-12 max-w-lg ${polaroids++ % 2 ? 'rotate-2' : '-rotate-2'}`}>
                                <img src={url} alt={String(image.properties?.alt ?? '').trim()} {...loading()} {...sizes[url]} className="h-auto max-w-full" />
                            </Polaroid>
                        )
                    },
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    )
}
