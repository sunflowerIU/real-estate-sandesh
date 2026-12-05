import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    qualities: [40, 50, 70, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        pathname: "/kpsrealestate/**",
      },
    ],
  },
};

export default nextConfig;
