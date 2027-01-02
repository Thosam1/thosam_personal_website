import { existsSync, readFileSync } from 'fs'
import path from 'path'

/** The spoken version of a post, or null if `public/audio/<slug>.m4a` does not exist. */
export function getPostAudio(slug: string) {
    const src = `/audio/${slug}.m4a`
    const file = path.join(process.cwd(), 'public', src)
    if (!existsSync(file)) return null

    // The "mvhd" box of an m4a file holds the time scale and, right after it, the length.
    const data = readFileSync(file)
    const box = data.indexOf('mvhd')
    if (box < 0) throw new Error(`${file} is not a valid m4a file`)
    const seconds = data.readUInt32BE(box + 20) / data.readUInt32BE(box + 16)
    return { src, minutes: Math.max(1, Math.round(seconds / 60)) }
}
