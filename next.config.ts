import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["*.e2b.app"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/services", destination: "/programs", permanent: true },
      { source: "/membership", destination: "/programs", permanent: true },
      { source: "/classes", destination: "/programs", permanent: true },
      { source: "/trainers", destination: "/about", permanent: true },
      { source: "/consultation", destination: "/contact", permanent: true },
      { source: "/register-trainer", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
