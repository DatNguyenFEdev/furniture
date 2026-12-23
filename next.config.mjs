const cloudflareExport = process.env.CLOUDFLARE_EXPORT === "1";

/** @type {import('next').NextConfig} */
const config = {
  ...(cloudflareExport && { output: "export" }),
  poweredByHeader: false,
  devIndicators: { buildActivity: false },
  experimental: { cpus: 2 },
  images: { formats: ["image/webp"], unoptimized: cloudflareExport }
};
export default config;
