/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // We pre-optimize all images via sharp (WebP ~80-150KB at 1000px height),
    // so Next's runtime optimization just adds latency + breaks cache matching
    // with our manual preloader. Serve raw URLs directly.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    remotePatterns: []
  }
};

export default nextConfig;
