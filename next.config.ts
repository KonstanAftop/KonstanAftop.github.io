import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // plain files in out/, for GitHub Pages
  // The dev badge covers the Home button of the phone nav
  devIndicators: false,
  images: { unoptimized: true }, // the pictures are already sized and compressed
  // Stops `next dev` from generating an AGENTS.md file
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
