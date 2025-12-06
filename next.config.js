/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'localhost',
            },
        ],
        unoptimized: false,
    },
}

module.exports = nextConfig
