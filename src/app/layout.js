// [NEXT] /src/app/layout.js

import "./globals.css";
import Script from "next/script";
import { Inter } from "next/font/google";

import Providers from "@/components/Providers";
import LayoutWrapper from "@/components/LayoutWrapper";

import {
  createMetadata,
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://phozt.com/api";

const FALLBACK_ICON = "/logo.png";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
  colorScheme: "light",
};

async function getSiteIcon() {
  try {
    const res = await fetch(
      `${API_BASE_URL}/header/header`,
      {
        next: {
          revalidate: 3600,
        },
      }
    );

    if (!res.ok) {
      return {
        siteIcon: FALLBACK_ICON,
        version: "",
      };
    }

    const json = await res.json();

    return {
      siteIcon:
        json?.data?.logoSettings?.siteIcon ||
        FALLBACK_ICON,

      version:
        json?.data?.updatedAt || "",
    };
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error(error);
    }

    return {
      siteIcon: FALLBACK_ICON,
      version: "",
    };
  }
}

export async function generateMetadata() {
  const { siteIcon, version } =
    await getSiteIcon();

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

    creator: SITE_NAME,

    publisher: SITE_NAME,

    category: "Photography Services",

    metadataBase: new URL(SITE_URL),

    alternates: {
      canonical: SITE_URL,
    },

    authors: [
      {
        name: SITE_NAME,
        url: SITE_URL,
      },
    ],

    verification: {
      other: {
        "msvalidate.01":
          "8F204515093CA110A416E68A551D1CE7",
      },
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },

    icons: {
      icon: [
        {
          url: `${siteIcon}?v=${encodeURIComponent(
            version
          )}`,
          type: "image/png",
        },
      ],

      shortcut: `${siteIcon}?v=${encodeURIComponent(
        version
      )}`,

      apple: `${siteIcon}?v=${encodeURIComponent(
        version
      )}`,
    },
  };
}

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <head>
        {/* DNS Prefetch */}
        <link
          rel="dns-prefetch"
          href="//www.googletagmanager.com"
        />

        <link
          rel="dns-prefetch"
          href="//res.cloudinary.com"
        />

        <link
          rel="dns-prefetch"
          href="//fonts.gstatic.com"
        />

        {/* Preconnect */}
        <link
          rel="preconnect"
          href="https://www.googletagmanager.com"
        />

        <link
          rel="preconnect"
          href="https://res.cloudinary.com"
          crossOrigin=""
        />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />

        {/* Theme */}
        <meta
          name="color-scheme"
          content="light"
        />

        {/* Preload Logo */}
        <link
          rel="preload"
          href="/phoztlogo.webp"
          as="image"
        />

        {/* GTM */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
        >
          {`
          (function(w,d,s,l,i){
            w[l]=w[l]||[];
            w[l].push({
              'gtm.start':
              new Date().getTime(),
              event:'gtm.js'
            });

            var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),
                dl=l!='dataLayer'
                  ? '&l='+l
                  : '';

            j.async=true;

            j.src=
            'https://www.googletagmanager.com/gtm.js?id='
            +i+dl;

            f.parentNode.insertBefore(j,f);

          })(window,document,'script','dataLayer','GTM-P2ZVXGXL');
          `}
        </Script>
      </head>

      <body
        className={`${inter.className} antialiased`}
      >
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