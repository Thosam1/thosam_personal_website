import Image from 'next/image'
import { FiPlay } from 'react-icons/fi'
import ArrowLink from '@/components/ArrowLink'
import { YOUTUBE_CHANNEL_ID, YOUTUBE_LINK } from '@/constants'

const HOUR = 3600
const ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" }

interface IVideo {
    id: string
    title: string
    publishedAt: string
    thumbnail: string
}

async function getLatestVideos(): Promise<IVideo[]> {
    try {
        const response = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`, {
            next: { revalidate: HOUR },
            signal: AbortSignal.timeout(5000),
        })
        if (!response.ok) return []
        const entries = (await response.text()).split('<entry>').slice(1, 4)

        const videos = await Promise.all(entries.map(async (entry) => {
            const id = /<yt:videoId>([\w-]{11})</.exec(entry)?.[1]
            const title = /<title>([^<]+)</.exec(entry)?.[1]
            const publishedAt = /<published>([^<]+)</.exec(entry)?.[1]
            if (!id || !title || !publishedAt) return null

            // YouTube only makes the sharp thumbnail for HD uploads. The small one always exists.
            const sharp = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`
            const isSharp = await fetch(sharp, { method: 'HEAD', next: { revalidate: HOUR }, signal: AbortSignal.timeout(5000) })
                .then(({ ok }) => ok, () => false)
            return {
                id,
                title: title.replace(/&(amp|lt|gt|quot|#39);/g, (entity) => ENTITIES[entity]),
                publishedAt,
                thumbnail: isSharp ? sharp : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
            }
        }))
        return videos.filter((video) => video !== null)
    } catch (error) {
        console.error('Could not load the latest YouTube videos', error)
        return []
    }
}

const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export default async function LatestVideos() {
    const videos = await getLatestVideos()

    return (
        <section id="latest-videos" className="pt-14">
            <h2 className="border-b border-border-default pb-3 text-xl font-semibold text-text-primary">Latest videos</h2>
            <p className="pt-5">Sharing what I learn about AI, engineering and fitness.</p>
            {videos.length > 0 && <ul className="grid grid-cols-3 gap-3 pt-5 sm:gap-5">
                {videos.map(({ id, title, publishedAt, thumbnail }) => (
                    <li key={id}>
                        <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer" className="group block transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-accent motion-safe:hover:-translate-y-0.5">
                            <div className="relative aspect-4/5 overflow-hidden rounded-md border border-border-default dark:border-0">
                                {/* Shorts sit in the middle of a wide thumbnail. 142% height makes the 9:16 part fill the 4:5 card. */}
                                <Image src={thumbnail} alt="" width={1280} height={720} unoptimized className="absolute left-1/2 top-1/2 h-[142.3%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2" />
                                <span className="absolute bottom-2 left-2 flex size-7 items-center justify-center rounded-full bg-black/60 text-white transition-[scale] duration-200 motion-safe:group-hover:scale-110 sm:size-8"><FiPlay aria-hidden className="ml-0.5 fill-current text-xs sm:text-sm" /></span>
                            </div>
                            <h3 className="pt-3 text-sm font-semibold leading-snug text-text-primary transition-colors group-hover:text-accent">{title}</h3>
                            <time dateTime={publishedAt} className="text-xs">{formatDate(publishedAt)}</time>
                        </a>
                    </li>
                ))}
            </ul>}
            <div className="pt-5"><ArrowLink href={YOUTUBE_LINK}>All videos on YouTube</ArrowLink></div>
        </section>
    )
}
