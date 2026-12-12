import type { NextConfig } from "next";

// Site estático para o GitHub Pages (specs/design.md, seções 1 e 2).
// cacheComponents e partialPrefetching não funcionam com output: "export".
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
