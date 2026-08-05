// [NEXT] /Users/personal/Desktop/phozt-next/phozt-next/src/app/layout.js

import "./globals.css";
import Script from "next/script";
import Providers from "@/components/Providers";
import LayoutWrapper from "@/components/LayoutWrapper";
import { Inter } from "next/font/google";
import {
  createMetadata,
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

// Load Google Font with display swap to prevent main-thread font blocking
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

// Base URL for the backend API
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://phozt.com/api";

// Fallback icon if the API call fails or siteIcon hasn't been set yet.
const FALLBACK_ICON = "/logo.png";

async function getSiteIcon() {
  try {
    const res = await fetch(`${API_BASE_URL}/header/header`, {
      next: { revalidate: 3600 }, // Increased cache time to reduce API fetch overhead on rendering
    });

    if (!res.ok) {
      return {
        siteIcon: FALLBACK_ICON,
        version: "",
      };
    }

    const json = await res.json();

    return {
      siteIcon: json?.data?.logoSettings?.siteIcon || FALLBACK_ICON,
      version: json?.data?.updatedAt || "",
    };
  } catch (error) {
    console.error("Failed to fetch site icon:", error);

    return {
      siteIcon: FALLBACK_ICON,
      version: "",
    };
  }
}

export async function generateMetadata() {
  const { siteIcon, version } = await getSiteIcon();
  return {
    ...createMetadata({
      title: {
        default: DEFAULT_TITLE,
        template: `%s | ${SITE_NAME}`,
      },
      description: DEFAULT_DESCRIPTION,
      keywords: DEFAULT_KEYWORDS,
      path: "/",
    }),

    applicationName: SITE_NAME,
    category: "Photography services",

    authors: [
      {
        name: SITE_NAME,
        url: SITE_URL,
      },
    ],

    creator: SITE_NAME,
    publisher: SITE_NAME,

    verification: {
      other: {
        "msvalidate.01": "8F204515093CA110A416E68A551D1CE7",
      },
    },

    icons: {
      icon: [
        {
          url: `${siteIcon}?v=${encodeURIComponent(version)}`,
          type: "image/png",
        },
      ],
      shortcut: `${siteIcon}?v=${encodeURIComponent(version)}`,
      apple: `${siteIcon}?v=${encodeURIComponent(version)}`,
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        {/* Preconnect to external script domains to speed up connection setup */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        
        {/* Changed strategy to lazyOnload to clear main thread during initial load */}
        <Script id="google-tag-manager" strategy="lazyOnload">
          {`
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],
                  j=d.createElement(s),
                  dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-P2ZVXGXL');
          `}
        </Script>
      </head>

      <body className="antialiased">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P2ZVXGXL"
            height="0"
            width="0"
            style={{
              display: "none",
              visibility: "hidden",
            }}
          />
        </noscript>

        <Providers>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </Providers>
      </body>
    </html>
  );
}