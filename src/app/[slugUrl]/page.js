import Service from "@/pages/Service";

export default async function Page({ params }) {
  return <Service slugUrl={params.slugUrl} />;
}