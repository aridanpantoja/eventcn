import { createMDX } from "fumadocs-mdx/next"
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // The code of each preview is read from these files at build time.
  outputFileTracingIncludes: { "/docs/*": ["./examples/**", "./registry/**"] },
}

export default createMDX()(nextConfig)
