// [CLIENT] src/app/[slugUrl]/page.js

import { apiGetServicePageBySlugUrl } from "@/helper/api";
import Service from "@/views/Service";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  // Next.js 15+ makes `params` a Promise — must await before reading fields.
  // Awaiting a plain object (older Next.js) is also safe, it just resolves
  // to itself immediately, so this works across versions.
  const { slugUrl } = await params;

  try {
    const res = await apiGetServicePageBySlugUrl(slugUrl);
    const data = res.data?.data;
    if (!data) return {};

    return {
      title: data?.seo?.metaTitle || data?.basicInfo?.pageTitle,
      description: data?.seo?.metaDescription,
    };
  } catch {
    return {};
  }
}

export default async function ServicePage({ params }) {
  const { slugUrl } = await params;

  let initialData = null;

  try {
    const res = await apiGetServicePageBySlugUrl(slugUrl);
    if (res.data?.success) {
      initialData = res.data?.data || null;
    }
  } catch (err) {
    console.log("Service page fetch error", err);
  }

  if (!initialData) return notFound();

  // Service.js (ServiceDynamic) reads the slug via useParams() itself and
  // only re-fetches if initialData is missing, so passing both here just
  // avoids a duplicate client-side fetch on first paint.
  return <Service slugUrl={slugUrl} initialData={initialData} />;
}