import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // Served images are resized to the visitor's screen and converted to these formats.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
