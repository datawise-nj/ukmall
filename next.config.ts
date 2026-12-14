import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
  },
  // Keep old WordPress URLs working
  async redirects() {
    return [
      { source: "/privacy-policy-2", destination: "/privacy-policy", permanent: true },
      { source: "/term-condition", destination: "/terms-and-conditions", permanent: true },
      { source: "/brands", destination: "/", permanent: true },
      { source: "/top-brands", destination: "/", permanent: true },
      { source: "/nggallery/:path*", destination: "/gallery", permanent: true },
    ];
  },
};

export default nextConfig;
