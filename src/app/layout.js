import "./globals.css";
import Script from "next/script";
import Providers from "@/components/Providers";
import HeaderTwo from "@/components/headerTwo";
import PrimaryFooter from "@/components/primaryFooter";
import SecondaryFooter from "@/components/secondaryFooter";
import {
  createMetadata,
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

export const metadata = {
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
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  verification: {
    other: {
      "msvalidate.01": "8F204515093CA110A416E68A551D1CE7",
    },
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/phozticon.webp",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];
            w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
            var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;
            j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-P2ZVXGXL');
          `}
        </Script>
      </head>

      <body>
        {/* Google Tag Manager noscript */}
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
          <HeaderTwo />
          {children}
          <PrimaryFooter />
          {/* <SecondaryFooter /> */}
        </Providers>
      </body>
    </html>
  );
}