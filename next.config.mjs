/** @type {import('next').NextConfig} */
const nextConfig = {
    // The portfolio is now the homepage. Profiles such as LinkedIn still link to the old address.
    redirects: async () => [{ source: '/portfolio', destination: '/', permanent: true }],
};

export default nextConfig;
