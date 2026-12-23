import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  async redirects() {
    return [
      {
        // The Vercel address serves the same site as the real domain. Send its
        // visitors and search engines to the real domain so only one copy is
        // indexed. Keep the domain in step with SITE_URL in lib/seo.ts.
        source: "/:path*",
        has: [{ type: "host", value: "enviroshield-tau.vercel.app" }],
        destination: "https://www.nmenviroshield.co.za/:path*",
        permanent: true,
      },
    ]
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
