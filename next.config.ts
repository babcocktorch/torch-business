import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Friendly aliases for the four pages.
  redirects: async () => [
    { source: "/get-started", destination: "/advertise", permanent: false },
    { source: "/join-the-board", destination: "/join", permanent: false },
    { source: "/portfolio", destination: "/our-work", permanent: false },
  ],
};

export default nextConfig;
