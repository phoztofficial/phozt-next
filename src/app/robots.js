import { SITE_URL } from "@/lib/seo";

export default function robots() {
  return {
    host: SITE_URL,

    sitemap: `${SITE_URL}/sitemap.xml`,

    rules: [
      {
        userAgent: "*",

        allow: [
          "/",
        ],

        disallow: [
          "/api/",
          "/_next/",
          "/admin/",
          "/private/",
          "/tmp/",
        ],
      },

      {
        userAgent: "GPTBot",
        allow: "/",
      },

      {
        userAgent: "Googlebot",
        allow: "/",
      },

      {
        userAgent: "Bingbot",
        allow: "/",
      },
    ],
  };
}