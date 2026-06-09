import ServiceVendorDetailPage from "@/views/ServiceVendorDetailPage";
import { createMetadata, fetchServiceVendorPage } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({ params }) {
  const { vendorSlug } = await params;
  const data = await fetchServiceVendorPage(vendorSlug);
  const vendor = data?.vendor;
  const title = vendor?.seo?.metaTitle || vendor?.studioName || "Service Vendor Details";
  const description =
    vendor?.seo?.metaDescription ||
    vendor?.studioDescription ||
    `View ${vendor?.studioName || "service vendor"} profile, portfolio, pricing and reviews on Phozt.`;

  return createMetadata({
    title,
    description,
    keywords: vendor?.seo?.focusedKeyword || vendor?.services,
    path: `/service/vendor/${vendorSlug}`,
    image: vendor?.portfolioImages?.[0],
    noIndex: !data,
  });
}

export default async function Page({ params }) {
  const { vendorSlug } = await params;
  const data = await fetchServiceVendorPage(vendorSlug);
  return <ServiceVendorDetailPage vendorSlug={vendorSlug} initialData={data} />;
}
