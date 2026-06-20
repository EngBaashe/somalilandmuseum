import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      // ✅ Add your R2 bucket hostname
      {
        protocol: "https",
        hostname: "pub-23eefe47702c459aa85461cb882b09d1.r2.dev",
        // pathname: "/**", // allow all paths inside the bucket
      },
    ],
  },
};

export default nextConfig;