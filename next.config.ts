import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'urth1g.github.io',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
