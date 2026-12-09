import { readFileSync } from 'node:fs';
const redirects = JSON.parse(readFileSync(new URL('./src/data/catalog-redirects.json', import.meta.url), 'utf8'));
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() { return redirects; },
};
export default nextConfig;
