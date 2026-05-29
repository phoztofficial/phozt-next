import VendorDetailPage from "@/pages/VendorDetailPage";

export default function Page({ params }) {
  return <VendorDetailPage vendorSlug={params.vendorSlug} />;
}