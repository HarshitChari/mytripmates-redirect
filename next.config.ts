import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        destination: 'https://www.mytripmates.co/:path*',
        permanent: true, // 308 Permanent Redirect (BEST for SEO)
      },
    ];
  },
};

export default nextConfig;
