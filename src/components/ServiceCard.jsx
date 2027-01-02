import PopularEventCard, { PopularEventGrid } from "./PopularEventCard";

export default function ServicePackages({
  packages = [],
  sectionTitle = "Popular Events",
  sectionDescription = "",
}) {
  if (!packages?.length) return null;

  return (
    <PopularEventGrid title={sectionTitle} description={sectionDescription}>
      {packages.map((item, index) => {
        // Same URL logic as the old "Explore Packages" button
        const slug =
          item?.basicInfo?.slugUrl ||
          item?.slugUrl ||
          item?.slug ||
          (item?.title || "package")
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

        return (
          <PopularEventCard
            key={item._id || index}
            href={`/event-package/${slug}`}
            image={item.image}
            title={item.title || "Corporate Event Management"}
            description={item.description}
          />
        );
      })}
    </PopularEventGrid>
  );
}