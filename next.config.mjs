/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export for Cloudflare (Workers Static Assets). Build output goes to ./out.
  output: "export",
  // No Next image optimizer on a static host; serve images as-is.
  images: { unoptimized: true },
};

export default nextConfig;
