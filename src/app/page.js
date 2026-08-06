import Home from "@/views/Home";
import {
  createMetadata,
  fetchHomePageForDefaultCity,
  DEFAULT_DESCRIPTION,
} from "@/lib/seo";

// Define the base site URL directly here
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.phozt.com";

export const revalidate = 300;

export async function generateMetadata() {
  const { city, data } = await fetchHomePageForDefaultCity();

  const title =
    data?.seo?.metaTitle ||
    `Best Photographers in ${city?.cityName || "India"} | Phozt`;

  const description =
    data?.seo?.metaDescription ||
    `Hire professional photographers in ${
      city?.cityName || "India"
    } for weddings, events, pre-wedding shoots and more.`;

  const baseMetadata = createMetadata({
    title,
    description: description || DEFAULT_DESCRIPTION,
    keywords: data?.seo?.focusedKeyword,
    path: "/",
    image: data?.basicInfo?.bannerImage,
  });

  return {
    ...baseMetadata,
    alternates: {
      canonical: SITE_URL,
    },
  };
}

export default async function Page() {
  const { city, data } = await fetchHomePageForDefaultCity();

  console.log(
    "SSR DATA:",
    data?.reviews?.length,
    data?.faqs?.length,
    data?.basicInfo?.pageTitle
  );

  return <Home initialCity={city} initialData={data} />;
}