import type { NextConfig } from "next";
import path from "node:path";

// A lockfile in a parent directory (for example ~/package-lock.json) makes
// Next treat that directory as the workspace root. Tailwind then resolves
// `@import "tailwindcss"` from there, where the package is not installed.
const projectRoot = path.resolve(__dirname);

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
  outputFileTracingRoot: projectRoot,
};

export default nextConfig;
