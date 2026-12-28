import { resolveImageUrl } from "../helper/imageUrl";
import Link from "next/link";

export default function EventPlanningSolutions({
  services = [],
  sectionTitle = "Find the Perfect Event Planning Solution",
  sectionDescription = "Whether you're planning a wedding, birthday celebration, corporate conference, or intimate family gathering, discover tailored event planning solutions with verified professionals.",
}) {  if (!Array.isArray(services) || !services.length) return null;

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-3 text-gray-900">
  {sectionTitle}
</h2>
      {sectionDescription && (
  <p className="text-center text-gray-500 max-w-2xl mx-auto mb-12">
    {sectionDescription}
  </p>
)}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((s, index) => {
          // 1. Rating extraction
          const ratingValue =
            typeof s.rating === 'object'
              ? s.rating?.value ?? 4.9
              : s.rating ?? 4.9;

          const reviewCount =
            typeof s.rating === 'object'
              ? s.rating?.reviews ?? 130
              : s.reviewCount ?? 130;

          // 2. Duration extraction
          const durationText =
            typeof s.duration === 'object'
              ? s.duration?.range || s.duration?.text || '30-90 Days'
              : s.duration || s.durationRange || '30-90 Days';

          // 3. Price extraction
          const priceText =
            typeof s.startingPrice === 'object'
              ? s.startingPrice?.amount || '1.5L'
              : s.startingPrice || s.price || '1.5L';

          // 4. Events count extraction
          const eventsCount = s.eventsCount || s.stats?.events || '195+';

          // 5. Phone / WhatsApp Link
          const whatsappNumber = s.phone || s.whatsapp || '1234567890';

          // 6. Explore Packages destination — resolved server-side per
          // the currently selected city (falls back to the package's
          // default linkedSlugUrl when no city override exists).
          // s.exploreUrl comes from ServicePage.packages[].exploreUrl
          // as computed by getServicePageByBasicInfoSlug on the backend.
          // NOTE: confirm this prefix matches your actual subservice
          // detail route (e.g. /subservice/[slug] vs /packages/[slug]).
          const exploreHref = s.exploreUrl
            ? `/subservice/${s.exploreUrl}`
            : null;

          return (
            <div
              key={s._id || index}
              className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Header Badge & Icon */}
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-semibold bg-gray-100 text-gray-800 px-3 py-1 rounded-full uppercase tracking-wide">
                    {s.category || 'CORPORATE'}
                  </span>
                  {s.icon ? (
                    typeof s.icon === 'string' && (
                      <img
                        src={resolveImageUrl(s.icon)}
                        alt={s.title || 'Icon'}
                        className="w-10 h-10 object-contain"
                      />
                    )
                  ) : (
                    <svg
                      className="w-10 h-10 text-black"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-3.05 11a22.35 22.35 0 0 1-3.95 2z" />
                      <path d="M9 12l-1.5-1.5" />
                    </svg>
                  )}
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl font-bold mb-2 text-gray-900 tracking-tight">
                  {s.title || s.subServiceName || s.name || 'Corporate Event Management'}
                </h3>

                <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                  {s.description ||
                    s.subServiceDescription ||
                    'End-to-end planning for corporate meetings, celebrations, conferences, and business events'}
                </p>

                {/* STATS BADGES */}
                <div className="flex gap-2.5 mb-5 flex-wrap">
                  <span className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 bg-white">
                    {eventsCount.toString().includes('Events') ? eventsCount : `${eventsCount} Events`}
                  </span>
                  <span className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 bg-white">
                    {durationText}
                  </span>
                  <span className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 bg-white">
                    {priceText.toString().toLowerCase().includes('from') ? priceText : `From ${priceText}`}
                  </span>
                </div>

                <hr className="border-gray-100 my-5" />

                {/* INCLUDED SERVICES */}
                <div className="mb-5">
                  <p className="text-xs text-gray-400 mb-2.5 font-bold uppercase tracking-wider">
                    INCLUDED SERVICES
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {Array.isArray(s.includedServices) && s.includedServices.length > 0 ? (
                      s.includedServices.map((inc, i) => (
                        <span
                          key={i}
                          className="text-sm font-medium bg-gray-100 px-3.5 py-1.5 rounded-full text-gray-700"
                        >
                          {typeof inc === 'object' ? inc.name || inc.title : inc}
                        </span>
                      ))
                    ) : (
                      ['Photography', 'Decoration', 'Catering', 'AV Systems', 'Sound & LED'].map((service, i) => (
                        <span
                          key={i}
                          className="text-sm font-medium bg-gray-100 px-3.5 py-1.5 rounded-full text-gray-700"
                        >
                          {service}
                        </span>
                      ))
                    )}
                  </div>
                </div>

                {/* RATING DISPLAY */}
                <div className="mb-5 flex items-center gap-1.5 text-sm font-bold text-gray-900">
                  <span className="text-black text-base">★</span>
                  <span>{ratingValue}</span>
                  <span className="text-gray-500 font-normal">
                    ({reviewCount} Reviews)
                  </span>
                </div>
              </div>

              <div>
                <hr className="border-gray-100 my-5" />

                {/* ACTION BUTTONS */}
                <div className="flex gap-3">
                  {exploreHref ? (
                    <Link
                      href={exploreHref}
                      className="flex-1 bg-black hover:bg-gray-800 text-white rounded-xl py-3.5 font-semibold text-sm transition-colors text-center"
                    >
                      {s.buttonOneText || 'Explore Packages'}
                    </Link>
                  ) : (
                    <button
                      disabled
                      title="No package page linked yet"
                      className="flex-1 bg-gray-300 text-white rounded-xl py-3.5 font-semibold text-sm cursor-not-allowed"
                    >
                      {s.buttonOneText || 'Explore Packages'}
                    </button>
                  )}
                  <button className="flex-1 border border-black hover:bg-gray-50 text-black rounded-xl py-3.5 font-semibold text-sm transition-colors">
                    {s.buttonTwoText || 'Get Free Quote'}
                  </button>
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 border border-black rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors shrink-0"
                    aria-label="Contact on WhatsApp"
                  >
                    <svg
                      className="w-5 h-5 text-black fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}