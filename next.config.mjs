import { createRequire } from 'module';

const require = createRequire(import.meta.url);

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains:['getvininfo.ca']
    },
    eslint: {
        ignoreDuringBuilds: true,
      },
};

export default nextConfig;
