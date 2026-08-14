// [FRONTEND] next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  // Compress responses
  compress: true,

  poweredByHeader: false,

  // Reduce bundle size
  experimental: {
    optimizePackageImports: [
      "react-icons",
      "lucide-react",
    ],
  },

  images: {
    // Modern image formats
    formats: ["image/avif", "image/webp"],

    // Image optimization
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days

    deviceSizes: [
      320,
      420,
      640,
      768,
      1024,
      1280,
      1536,
      1920,
    ],

    imageSizes: [
      16,
      32,
      48,
      64,
      96,
      128,
      256,
      384,
    ],

    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.phozt.com",
          },
        ],
        destination: "https://phozt.com/:path*",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|ico)",

        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;