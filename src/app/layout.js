import "./globals.css";
import Providers from "@/components/Providers";
import HeaderTwo from "@/components/headerTwo";
import PrimaryFooter from "@/components/primaryFooter";
import SecondaryFooter from "@/components/secondaryFooter";
import { createMetadata, DEFAULT_DESCRIPTION, DEFAULT_KEYWORDS, DEFAULT_TITLE, SITE_NAME, SITE_URL } from "@/lib/seo";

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
  icons: {
    icon: "/favicon.ico",
    apple: "/phozticon.webp",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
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
