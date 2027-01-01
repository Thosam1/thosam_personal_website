/** @type {import('next').NextConfig} */
const nextConfig = {
    // The portfolio is now the homepage. Profiles such as LinkedIn still link to the old address.
    redirects: async () => [{ source: '/portfolio', destination: '/', permanent: true }],
    headers: async () => [{
        source: '/:path*',
        headers: [
            { key: 'X-Content-Type-Options', value: 'nosniff' }, // files are only what they say they are
            { key: 'X-Frame-Options', value: 'SAMEORIGIN' }, // no other site can show this one in a frame
        ],
    }],
};

export default nextConfig;
