import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { isDayInZurich } from '@/utils/sun';

/** The banner of the GitHub profile: day while the sun is up in Zurich, night after sunset. `?phone` is the narrow one. */
export async function GET(request: NextRequest) {
    const time = isDayInZurich(new Date()) ? 'day' : 'night';
    const name = request.nextUrl.searchParams.has('phone') ? `phone-${time}` : time;
    const svg = await readFile(path.join(process.cwd(), 'data/banner', `${name}.svg`));

    return new Response(new Uint8Array(svg), {
        headers: {
            'Content-Type': 'image/svg+xml',
            'Cache-Control': 'no-cache', // GitHub must ask again, or it keeps the day banner at night
            'Vercel-CDN-Cache-Control': 'max-age=60',
        },
    });
}
