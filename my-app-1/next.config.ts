import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    experimental: {
        serverMinification: false,
        turbopackMinify: false,
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'www.jalan.net',
                pathname: '/**',
            },
            {
                protocol: 'http',
                hostname: 'www.jalan.net',
                pathname: '/**',
            },
        ],
    },
    typescript: {
        tsconfigPath: 'tsconfig.build.json',
    },
};

export default nextConfig;
