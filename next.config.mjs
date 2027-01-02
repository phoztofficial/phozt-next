// [FRONTEND] next.config.mjs
// Allows next/image to load from the host in NEXT_PUBLIC_IMAGE_BASE_URL.
function imageBaseRemotePatterns() {
  const base = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
  if (!base) return [];

  try {
    const url = new URL(base);
    return [
      {
        protocol: url.protocol.replace(":", ""),
        hostname: url.hostname,
      },
    ];
  } catch {
    console.warn("NEXT_PUBLIC_IMAGE_BASE_URL is not a valid URL:", base);
    return [];
  }
}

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
      // Legacy images still served from Cloudinary.
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      // Current images: the S3 bucket / CDN host from NEXT_PUBLIC_IMAGE_BASE_URL.
      ...imageBaseRemotePatterns(),
    ],
  },

  // Old address forwards to the new one
  async redirects() {
    return [
      {
        source: "/event-management",
        destination: "/premium-wedding",
        permanent: false, // change to true once tested, before going live
      },
    ];
  },

  // Show the event management page at /premium-wedding
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/premium-wedding", destination: "/event-management" },
      ],
    };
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