import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION } from "@/lib/seo";

export function GET() {
  const body = `# ${SITE_NAME}

> ${DEFAULT_DESCRIPTION}

Phozt is a marketplace and planning platform for hiring photographers, videographers and creative professionals.

## Pages

- [Home](${SITE_URL}/)
- [About Us](${SITE_URL}/about-us)
- [Sitemap](${SITE_URL}/sitemap.xml)

Use the sitemap for the current public URL list. Respect robots.txt crawling rules.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8", // Changed to text/markdown
      "Cache-Control": "public, max-age=3600",
    },
  });
}