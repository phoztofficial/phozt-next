import ComingSoonPage from "@/components/ComingSoonPage";
import { getNavComingSoonPage } from "@/lib/navComingSoonPages";
import { createMetadata } from "@/lib/seo";

const page = getNavComingSoonPage("plan-hub");

export const metadata = createMetadata({
  title: `${page.title} - Coming Soon`,
  description: page.description,
  path: "/plan-hub",
  noIndex: true,
});

export default function Page() {
  return <ComingSoonPage page={page} />;
}
