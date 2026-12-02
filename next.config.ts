import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The thumbnail generator reads its fonts and Figma assets from disk at runtime.
  outputFileTracingIncludes: {
    "/api/pulso/thumb": ["./assets/pulso-thumb/**"],
    "/api/pulso/daily": ["./assets/pulso-thumb/*.ttf", "./assets/pulso-daily/**"],
  },
};

export default nextConfig;
