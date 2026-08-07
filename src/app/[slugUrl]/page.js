// [CLIENT] src/app/[slugUrl]/page.js

import {
  apiGetServicePageBySlugUrl,
  apiGetPublicSubServices,
} from "@/helper/api";

import Service from "@/views/Service";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { slugUrl } = await params;

  try {
    const res = await apiGetServicePageBySlugUrl(slugUrl);
    const data = res.data?.data;

    if (!data) return {};

    const BASE_URL = "https://www.phozt.com";

    return {
      title:
        data?.seo?.metaTitle ||
        data?.basicInfo?.pageTitle,

      description:
        data?.seo?.metaDescription,

      alternates: {
        canonical: `${BASE_URL}/${slugUrl}`,
      },
    };
  } catch {
    return {};
  }
}

export default async function ServicePage({ params }) {
  const { slugUrl } = await params;

  let initialData = null;
  let subServices = [];

  try {
    const serviceRes = await apiGetServicePageBySlugUrl(slugUrl);

    if (serviceRes.data?.success) {
      initialData = serviceRes.data?.data || null;
    }

    // Fetch sub services
    const subServiceRes = await apiGetPublicSubServices();
    subServices = subServiceRes || [];
  } catch (err) {
    console.log("Service page fetch error", err);
  }

  if (!initialData) {
    return notFound();
  }

  return (
    <Service
      slugUrl={slugUrl}
      initialData={initialData}
      subServices={subServices}
    />
  );
}
export const revalidate = 60;