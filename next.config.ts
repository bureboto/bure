import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The image generators moved from /pulso/thumb to /pulso/tools (Pulso nav tab "Tools").
  async redirects() {
    return [{ source: "/pulso/thumb", destination: "/pulso/tools", permanent: true }];
  },
  // FitMix clickable prototype lives as a static page in public/fitmix.
  async rewrites() {
    return [{ source: "/fitmix", destination: "/fitmix/index.html" }];
  },
  // The thumbnail generator reads its fonts and Figma assets from disk at runtime.
  outputFileTracingIncludes: {
    "/api/pulso/thumb": ["./assets/pulso-thumb/**"],
    "/api/pulso/daily": ["./assets/pulso-thumb/*.ttf", "./assets/pulso-daily/**"],
  },
};

export default nextConfig;
