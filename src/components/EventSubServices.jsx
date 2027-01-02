import PopularEventCard, { PopularEventGrid } from "./PopularEventCard";

export default function EventSubServices({
  title = "Popular Events",
  description = "",
  services = [],
}) {
  if (!Array.isArray(services) || !services.length) return null;

  return (
    <PopularEventGrid title={title} description={description}>
      {services.map((service, index) => {
        // Same URL logic as the old "Explore Packages" button
        const slug =
          service.basicInfo?.slugUrl ||
          service.slugUrl ||
          service.slug ||
          service.subServiceSlug ||
          "";

        return (
          <PopularEventCard
            key={(service._id || "service") + "-" + index}
            href={`/event-package/${slug}`}
            image={service.image || service.subServiceImage}
            title={service.title || service.subServiceName || service.name || "this service"}
            description={service.description || service.subServiceDescription}
          />
        );
      })}
    </PopularEventGrid>
  );
}