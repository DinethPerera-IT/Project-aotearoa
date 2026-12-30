import type { NextConfig } from "next";

/**
 * Builds plain files into `out/`. Nothing from Next.js or React runs on the
 * server: see docs/adr/0007. Security headers are set in `Caddyfile`.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Keep in step with WIDTHS in scripts/images.mjs.
    imageSizes: [320],
    deviceSizes: [640, 960, 1280, 1920, 2560],
  },
};

export default nextConfig;
