"use client";

import PopularEventCard, { PopularEventGrid } from "./PopularEventCard";
import { useCity } from "@/context/CityContext";

const toPath = (url = "") =>
  String(url).trim().replace(/^https?:\/\/[^/]+/i, "").replace(/^\/+|\/+$/g, "");

const toSlug = (title = "package") =>
  title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function ServicePackages({
  packages = [],
  sectionTitle = "Popular Events",
  sectionDescription = "",
}) {
  const { selectedCity } = useCity();

  const cards = packages.flatMap((item) => {
    const links = (item.cityLinks || []).filter((l) => l.linkedSlugUrl);

    // A card with no city links is generic and shows everywhere
    if (!links.length) {
      const slug = item.basicInfo?.slugUrl || item.slugUrl || item.slug || toSlug(item.title);
      const linked = toPath(item.linkedSlugUrl);
      return [{ item, href: linked ? `/${linked}` : `/event-package/${slug}` }];
    }

    // A card with city links shows only in those cities
    const match = links.find((l) => String(l.cityId) === String(selectedCity?._id));
    return match ? [{ item, href: `/${toPath(match.linkedSlugUrl)}` }] : [];
  });

  if (!cards.length) return null;

  return (
    <PopularEventGrid title={sectionTitle} description={sectionDescription}>
      {cards.map(({ item, href }, index) => (
        <PopularEventCard
          key={item._id || index}
          href={href}
          image={item.image}
          title={item.title || "Corporate Event Management"}
          description={item.description}
        />
      ))}
    </PopularEventGrid>
  );
}