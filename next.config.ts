import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev({ configPath: "./freebuff.wrangler.jsonc" });

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/adapter-d1", "@prisma/driver-adapter-utils"],
  // The Prisma CLI and its per-provider engine wasms must not be traced into the
  // server bundle; the generated client in src/generated/prisma carries the one
  // query compiler wasm the Worker needs.
  outputFileTracingExcludes: {
    "*": [
      "./node_modules/prisma/**",
      "./node_modules/@prisma/engines/**",
      "./node_modules/blake3-wasm/**",
      "./node_modules/next/dist/compiled/@vercel/og/**",
      "./node_modules/next/dist/compiled/@mswjs/**",
      "./node_modules/next/dist/compiled/source-map08/**",
    ],
  },
};
export default nextConfig;
