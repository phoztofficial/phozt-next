import PopularEventCard, { PopularEventGrid } from "./PopularEventCard";

export default function EventPlanningSolutions({
  services = [],
  sectionTitle = "Popular Events",
  sectionDescription = "",
}) {
  if (!Array.isArray(services) || !services.length) return null;

  return (
    <PopularEventGrid title={sectionTitle} description={sectionDescription}>
      {services.map((s, index) => (
        <PopularEventCard
          key={s._id || index}
          // Same URL logic as the old "Explore Packages" button
          href={s.exploreUrl ? `/subservice/${s.exploreUrl}` : null}
          image={s.image || s.subServiceImage}
          title={s.title || s.subServiceName || s.name || "Corporate Event Management"}
          description={s.description || s.subServiceDescription}
        />
      ))}
    </PopularEventGrid>
  );
}