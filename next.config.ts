import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Covers can be linked from any site, so the browser loads them directly. Optimizing them
  // would need every site listed here, and an unlisted one crashes the page.
  images: { unoptimized: true },
};

export default nextConfig;
