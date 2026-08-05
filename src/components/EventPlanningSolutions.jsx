export default function EventPlanningSolutions({ services = [] }) {
  if (!Array.isArray(services) || !services.length) return null;

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-3">
        Find the Perfect Event Planning Solution
      </h2>
      <p className="text-center text-gray-500 max-w-2xl mx-auto mb-12">
        Whether you're planning a wedding, birthday celebration, corporate
        conference, or intimate family gathering, discover tailored event
        planning solutions with verified professionals.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((s, index) => {
          // 1. Safe extraction for rating object { value: 4.9, reviews: 120 }
          const ratingValue =
            typeof s.rating === 'object'
              ? s.rating?.value ?? 4.9
              : s.rating ?? 4.9;

          const reviewCount =
            typeof s.rating === 'object'
              ? s.rating?.reviews ?? 0
              : s.reviewCount ?? 0;

          // 2. Safe extraction for duration object or string
          const durationText =
            typeof s.duration === 'object'
              ? s.duration?.range || s.duration?.text || '30-90 Days'
              : s.duration || s.durationRange || '30-90 Days';

          // 3. Safe price extraction
          const priceText =
            typeof s.startingPrice === 'object'
              ? s.startingPrice?.amount || 'Custom Pricing'
              : s.startingPrice || s.price || 'Custom Pricing';

          // 4. Safe events count
          const eventsCount = s.eventsCount || s.stats?.events || '150+';

          return (
            <div key={s._id || index} className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-semibold bg-gray-100 px-2.5 py-1 rounded-full uppercase">
                  {s.category || 'Event'}
                </span>
                {s.icon && typeof s.icon === 'string' && (
                  <img src={s.icon} alt={s.title || 'Icon'} className="w-8 h-8 object-contain" />
                )}
              </div>

              <h3 className="text-xl font-bold mb-2">
                {s.title || s.subServiceName || s.name}
              </h3>

              <p className="text-gray-500 text-sm mb-4">
                {s.description || s.subServiceDescription || 'Professional event services.'}
              </p>

              {/* STATS BADGES */}
              <div className="flex gap-2 mb-4 flex-wrap">
                <span className="border rounded px-2 py-1 text-xs text-gray-700">
                  {eventsCount} Events
                </span>
                <span className="border rounded px-2 py-1 text-xs text-gray-700">
                  {durationText}
                </span>
                <span className="border rounded px-2 py-1 text-xs text-gray-700">
                  From {priceText}
                </span>
              </div>

              {/* INCLUDED SERVICES */}
              <div className="mb-4">
                <p className="text-xs text-gray-400 mb-1 font-semibold">INCLUDED SERVICES</p>
                <div className="flex gap-2 flex-wrap">
                  {Array.isArray(s.includedServices) && s.includedServices.length > 0 ? (
                    <>
                      {s.includedServices.slice(0, 4).map((inc, i) => (
                        <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-700">
                          {typeof inc === 'object' ? inc.name || inc.title : inc}
                        </span>
                      ))}
                      {s.includedServices.length > 4 && (
                        <span className="text-xs font-semibold underline align-self-center">
                          +{s.includedServices.length - 4} More
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-700">
                      Consultation Included
                    </span>
                  )}
                </div>
              </div>

              {/* RATING DISPLAY */}
              <div className="mb-4 flex items-center gap-1.5 text-sm font-semibold">
                <span className="text-yellow-500">★</span>
                <span>{ratingValue}</span>
                <span className="text-gray-400 text-xs font-normal">
                  ({reviewCount} reviews)
                </span>
              </div>

              {/* BUTTONS */}
              <div className="flex gap-3">
                <button className="flex-1 bg-black text-white rounded-lg py-3 font-semibold text-sm">
                  Explore Packages
                </button>
                <button className="flex-1 border rounded-lg py-3 font-semibold text-black text-sm">
                  Get Free Quote
                </button>
                <button className="border rounded-lg px-4 flex items-center justify-center hover:bg-gray-50">
                  📞
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}