import { FULL_NAME } from '@/constants'

export interface IPhoto {
    src: string
    caption: string
    alt: string
}

/** The pile of polaroids on the homepage, from the top one down. Square, 640 px, without location data. With one photo there is nothing to click. */
export const PHOTOS: IPhoto[] = [
    { src: '/home/thosam-nepal.webp', caption: 'Nepal 2026', alt: FULL_NAME },
    { src: '/home/india-prayer-stones.webp', caption: 'India 2024', alt: 'Tibetan prayer stones and prayer flags' },
    { src: '/home/graduation-square.webp', caption: 'Graduation', alt: `${FULL_NAME} at graduation` },
]
