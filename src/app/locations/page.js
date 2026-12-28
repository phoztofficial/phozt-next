import { resolveImageUrl } from "../../helper/imageUrl";
// [FRONTEND] phozt-next/src/app/locations/page.js

import Link from "next/link";
import { ChevronRight, Home as HomeIcon, MapPin } from "lucide-react";
import { apiGetPublicActiveCities } from "@/helper/api";

export const dynamic = "force-dynamic";

const BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Locations", href: "/locations" },
];

function Breadcrumbs({ items }) {
  return (
<nav aria-label="Breadcrumb" className="sticky top-0 z-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl py-2.5 sm:py-3">
        <ol className="flex items-center flex-wrap gap-1 sm:gap-1.5 text-xs sm:text-sm">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-1 sm:gap-1.5">
                {index === 0 ? (
                  <HomeIcon className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                ) : null}

                {isLast ? (
                  <span className="font-semibold text-slate-800" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link href={item.href} className="text-slate-500 hover:text-indigo-600 transition">
                    {item.label}
                  </Link>
                )}

                {!isLast && <ChevronRight className="w-3.5 h-3.5 text-slate-300 flex-shrink-0" />}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

// Static (non-clickable) city tile — same visual language as the
// Plan Hub "Find Professionals in Your City" section.
function CityCard({ name, logo, proCount, totalLocalAreas }) {
  const initial = name?.trim()?.charAt(0)?.toUpperCase() || "?";

  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full border border-slate-200 shadow-sm overflow-hidden bg-slate-50 flex items-center justify-center">
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={resolveImageUrl(logo)} alt={name} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <span className="text-xl sm:text-2xl font-bold text-slate-300">{initial}</span>
        )}
      </div>

      <p className="mt-2.5 sm:mt-3 text-sm sm:text-base font-bold text-slate-900">{name}</p>

      {proCount ? (
        <p className="text-xs sm:text-sm text-slate-500">
          {Number(proCount).toLocaleString("en-IN")} Pros
        </p>
      ) : null}

      {totalLocalAreas ? (
        <p className="text-[11px] sm:text-xs text-slate-400">
          {totalLocalAreas} area{totalLocalAreas === 1 ? "" : "s"} covered
        </p>
      ) : null}
    </div>
  );
}

// Same shape-normalizing fetch used on the Plan Hub page. Field
// names match getPublicActiveCities in cityController.js: cityName,
// cityImage, proCount, totalLocalAreas, isActive, _id.
async function getCities() {
  try {
    const res = await apiGetPublicActiveCities();
    const body = res?.data ?? res;
    if (body?.success === false) {
      throw new Error("Active cities request was unsuccessful");
    }
    const list = Array.isArray(body?.data) ? body.data : Array.isArray(body) ? body : [];

    return list.filter((city) => city?._id && city.cityName).map((city) => ({
      id: city._id,
      name: city.cityName,
      logo: city.cityImage || null,
      proCount: city.proCount || null,
      totalLocalAreas: city.totalLocalAreas || 0,
    }));
  } catch (err) {
    console.error("Failed to load active cities:", err?.message);
    return null;
  }
}

export default async function LocationsPage() {
  const cities = await getCities();

  return (
    <main className="bg-white">
      <Breadcrumbs items={BREADCRUMBS} />

      {/* =================================================
          HEADER
      ================================================= */}
      <section className="bg-gradient-to-br from-indigo-700 via-purple-700 to-fuchsia-600">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center py-14 sm:py-20">
          <span className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/10 text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-white/20">
            <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            LOCATIONS
          </span>

          <h1 className="mt-4 sm:mt-6 text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Find Professionals
            <br />
            Across Every City
          </h1>

          <p className="mt-3 sm:mt-5 text-sm sm:text-base md:text-lg text-indigo-100 max-w-2xl mx-auto">
            Browse every city where Phozt vendors and creative
            professionals are currently available.
          </p>
        </div>
      </section>

      {/* =================================================
          FULL CITY GRID
      ================================================= */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          {cities?.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
              {cities.map((city) => (
                <CityCard
                  key={city.id}
                  name={city.name}
                  logo={city.logo}
                  proCount={city.proCount}
                  totalLocalAreas={city.totalLocalAreas}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-slate-500 text-sm sm:text-base">
                {cities === null
                  ? "We couldn’t load locations right now. Please check back soon."
                  : "No cities are available right now — check back soon."}
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
