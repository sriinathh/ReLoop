// @reloop/company-dashboard â€” Next.js configuration
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    typedRoutes: true,
  },
  transpilePackages: [
    '@reloop/ui',
    '@reloop/theme',
    '@reloop/hooks',
    '@reloop/services',
    '@reloop/api',
    '@reloop/types',
    '@reloop/utils',
    '@reloop/constants',
  ],
  images: {
    // TODO: Migrate to remotePatterns in production
    domains: ['res.cloudinary.com'],
  },
};

export default nextConfig;

