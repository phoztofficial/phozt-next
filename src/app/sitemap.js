import UserAPI from "@/helper/api";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  try {
    const response = await UserAPI.get("/sitemap");


    const routes = response?.data?.data || [];

    return routes.map((item) => ({
      url: `${SITE_URL}${item.url}`,
      lastModified: item.lastModified
        ? new Date(item.lastModified)
        : new Date(),
      changeFrequency: item.changeFrequency || "weekly",
      priority: Number(item.priority) || 0.7,
    }));
  } catch (error) {
    console.error(
      "Sitemap generation failed:",
      error?.response?.data || error?.message || error
    );

    return [
      {
        url: SITE_URL,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 1,
      },
    ];
  }
}
