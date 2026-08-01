import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — the whole site is prerendered HTML/CSS/JS with no server
  // runtime, which is what makes Cloudflare Pages hosting free and instant.
  // If a server-rendered feature is ever added (a contact form endpoint, ISR),
  // remove this and deploy via @cloudflare/next-on-pages instead.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
