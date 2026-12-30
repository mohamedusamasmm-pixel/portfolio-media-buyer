/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Images are resized by the ImageKit CDN (see src/lib/imagekit-loader.ts).
  images: { loader: "custom", loaderFile: "./src/lib/imagekit-loader.ts" },
  async headers() {
    return [
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};
export default nextConfig;
