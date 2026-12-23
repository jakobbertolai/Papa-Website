import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  experimental: {
    // Needed for app/global-not-found.tsx: with two root layouts (app/(de), app/(it))
    // there is no single layout for a 404 page.
    globalNotFound: true,
  },
};

export default nextConfig;
