import { FULL_NAME } from '@/constants'

export interface IPhoto {
    src: string
    caption: string
    alt: string
}

/** The pile of polaroids on the homepage, from the top one down. Square, 640 px, without location data. With one photo there is nothing to click. */
export const PHOTOS: IPhoto[] = [
    { src: '/home/thosam-nepal.webp', caption: 'Nepal 2026', alt: FULL_NAME },
]
