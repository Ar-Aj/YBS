import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  redirects() {
    return [
      { source: '/services', destination: '/#services', permanent: true },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'yachtbroker.services' }],
        destination: 'https://www.yachtbroker.services/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
