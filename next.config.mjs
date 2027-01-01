/** @type {import('next').NextConfig} */
const nextConfig = {
	redirects: async () => [{ source: '/sports', destination: '/', permanent: true }],
};

export default nextConfig;
