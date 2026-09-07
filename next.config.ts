import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(process.cwd()),
  images: {
    /* Sources are only 1024px wide, so the large plates need a higher quality
       floor than the default 75 — compression artefacts compound on upscale. */
    qualities: [75, 90],
  },
};

export default nextConfig;
