import { apiGetPublicHeader } from "@/helper/api";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET() {
  let location = "/logo.png";
  let cacheControl = "no-store";

  try {
    const response = await apiGetPublicHeader();
    const header = response.data?.data;
    const siteIcon = header?.logoSettings?.siteIcon;

    if (siteIcon) {
      const icon = new URL(siteIcon, SITE_URL);
      if (icon.protocol === "https:" || icon.protocol === "http:") {
        icon.searchParams.set("v", header.updatedAt || "");
        location = icon.href;
        cacheControl = "public, max-age=3600";
      }
    }
  } catch (error) {
    console.error("Failed to load site icon:", error?.message);
  }

  return new Response(null, {
    status: 307,
    headers: { Location: location, "Cache-Control": cacheControl },
  });
}
