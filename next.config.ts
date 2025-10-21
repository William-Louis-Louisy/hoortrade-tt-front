import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "ucarecdn.com" },
      { hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
