/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  // Enable package optimization to tree-shake icon libraries & reduce bundle size
  experimental: {
    optimizePackageImports: ["react-icons", "lucide-react"],
  },

  images: {
    // Enable modern compressed image formats
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;