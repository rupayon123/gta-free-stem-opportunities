import type { NextConfig } from "next";
import { getDeploymentAssetOrigin } from "./lib/deploymentAssets";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: { NEXT_PUBLIC_STEM_LOCAL: process.env.STEM_LOCAL_BUILD === "1" ? "1" : "0" },
  output: "export",
  trailingSlash: process.env.GTA_HOST_TARGET === "github-pages",
  assetPrefix: getDeploymentAssetOrigin(),
  experimental: {
    // Bound concurrent static renders on the shared development Mac and free CI.
    cpus: 2,
    turbopackFileSystemCacheForBuild: process.env.STEM_LOCAL_BUILD !== "1",
    staticGenerationMaxConcurrency: 1
  },
  turbopack: {
    root: process.cwd()
  }
};

export default nextConfig;
