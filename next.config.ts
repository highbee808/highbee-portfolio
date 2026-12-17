import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages retired with the studio redesign. Old links and search results
  // land on the closest page that still exists.
  async redirects() {
    return [
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:slug*", destination: "/", permanent: true },
      { source: "/services", destination: "/#services", permanent: true },
      { source: "/services/:slug*", destination: "/#services", permanent: true },
      { source: "/projects/taskrite", destination: "/projects", permanent: true },
      { source: "/projects/taskrite/:path*", destination: "/projects", permanent: true },
    ];
  },
};

export default nextConfig;
