import Service from "@/views/Service";
import { createMetadata, fetchServicePage } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({ params }) {
  const { slugUrl } = await params;
  const data = await fetchServicePage(slugUrl);
  const title = data?.seo?.metaTitle || data?.basicInfo?.pageTitle || "Phozt Services";
  const description =
    data?.seo?.metaDescription ||
    `Find the best ${data?.basicInfo?.pageTitle || "photography"} services near you.`;

  return createMetadata({
    title,
    description,
    keywords: data?.seo?.focusedKeyword,
    path: `/${data?.basicInfo?.slugUrl || slugUrl}`,
    image: data?.basicInfo?.bannerImage,
    noIndex: !data,
  });
}

export default async function Page({ params }) {
  const { slugUrl } = await params;
  const data = await fetchServicePage(slugUrl);
  return <Service slugUrl={slugUrl} initialData={data} />;
}
