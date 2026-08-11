'use client';

import React from 'react';

const ServicePricingPackages = ({ pricingPackages }) => {
const packages = Array.isArray(pricingPackages?.packages)
? pricingPackages.packages.filter(
(pkg) => pkg?.title || pkg?.priceRange || pkg?.rows?.length
)
: [];

if (packages.length === 0) return null;

const packageStyles = [
{
card: 'border-pink-200',
header: 'bg-gradient-to-br from-pink-600 via-pink-500 to-rose-500',
badge: 'bg-pink-50 text-pink-700 border-pink-200',
accent: 'text-pink-600',
button:
'border-pink-600 bg-pink-600 hover:bg-pink-700 hover:border-pink-700',
icon: 'bg-pink-100 text-pink-600',
},
{
card: 'border-purple-200',
header:
'bg-gradient-to-br from-purple-700 via-purple-600 to-indigo-500',
badge: 'bg-purple-50 text-purple-700 border-purple-200',
accent: 'text-purple-600',
button:
'border-purple-600 bg-purple-600 hover:bg-purple-700 hover:border-purple-700',
icon: 'bg-purple-100 text-purple-600',
},
{
card: 'border-orange-200',
header:
'bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-400',
badge: 'bg-orange-50 text-orange-700 border-orange-200',
accent: 'text-orange-600',
button:
'border-orange-500 bg-orange-500 hover:bg-orange-600 hover:border-orange-600',
icon: 'bg-orange-100 text-orange-600',
},
];

return ( <section className="w-full bg-gradient-to-b from-white via-gray-50 to-white px-4 py-10 md:py-14"> <div className="mx-auto max-w-7xl">

```
    {/* =====================================================
        SECTION HEADER
    ===================================================== */}
    {(pricingPackages?.sectionTitle ||
      pricingPackages?.description) && (
      <div className="mx-auto mb-10 max-w-6xl text-center">

        {pricingPackages?.sectionTitle && (
          <h2 className="text-2xl font-black tracking-tight text-gray-950 sm:text-3xl md:text-4xl">
            {pricingPackages.sectionTitle}
          </h2>
        )}

        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400" />

        {pricingPackages?.description && (
          <p className="mx-auto mt-4 max-w-4xl text-sm font-medium leading-relaxed text-gray-600 md:text-base">
            {pricingPackages.description}
          </p>
        )}
      </div>
    )}

    {/* =====================================================
        PACKAGE CARDS
    ===================================================== */}
    <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
      {packages.map((pkg, packageIndex) => {
        const style =
          packageStyles[packageIndex % packageStyles.length];

        return (
          <article
            key={`${pkg.title || 'package'}-${packageIndex}`}
            className={`group flex min-h-[400px] flex-col overflow-hidden rounded-2xl border bg-white shadow-[0_10px_35px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(15,23,42,0.15)] ${style.card}`}
          >

            {/* =================================================
                COLORFUL PACKAGE HEADER
            ================================================= */}
            <div
              className={`relative px-6 py-7 text-center text-white ${style.header}`}
            >
              {/* Decorative circles */}
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/10" />
              <div className="absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-white/10" />

              <div className="relative z-10">

                {/* Package Number */}
                <div className="mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-black ring-2 ring-white/30">
                  {packageIndex + 1}
                </div>

                <h3 className="text-xl font-black leading-tight md:text-2xl">
                  {pkg.title}
                </h3>

                {pkg.subtitle && (
                  <p className="mt-1 text-sm font-bold text-white/90">
                    ({pkg.subtitle})
                  </p>
                )}

                {pkg.priceRange && (
                  <div className="mx-auto mt-5 inline-flex rounded-full bg-white px-5 py-2.5 shadow-lg">
                    <span className="text-xl font-black text-gray-950 md:text-2xl">
                      {pkg.priceRange}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* =================================================
                PACKAGE CONTENT
            ================================================= */}
            <div className="flex flex-1 flex-col px-5 py-6 md:px-6 bg-gray ">

              <div className="mb-4 flex items-center justify-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${style.icon}`}
                />

                <p className={`text-sm font-black ${style.accent}`}>
                  PACKAGE INCLUDES
                </p>

                <span
                  className={`h-2 w-2 rounded-full ${style.icon}`}
                />
              </div>

              {/* Table */}
              <div className="flex-1 overflow-hidden rounded-xl border border-gray-200">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs text-gray-700">
                    <tbody>
                      {(pkg.rows || []).map((row, rowIndex) => (
                        <tr
                          key={`${row?.label || 'row'}-${rowIndex}`}
                        >
                          <th
                            className={`w-[34%] border-b border-r border-gray-200 px-3 py-2.5 font-extrabold ${
                              rowIndex % 2 === 0
                                ? 'bg-gray-50'
                                : 'bg-white'
                            }`}
                          >
                            {row?.label}
                          </th>

                          {(row?.values || []).map(
                            (value, valueIndex) => (
                              <td
                                key={`${value}-${valueIndex}`}
                                className={`border-b border-gray-200 px-3 py-2.5 font-semibold leading-tight ${
                                  rowIndex % 2 === 0
                                    ? 'bg-gray-50'
                                    : 'bg-white'
                                }`}
                              >
                                {value}
                              </td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* =================================================
                  BOOK NOW BUTTON
              ================================================= */}
              <div className="mt-7 flex justify-center bg-blue-800">
                <a
                  href="#"
                  onClick={(event) => {
                    event.preventDefault();

                    window.scrollTo({
                      top: 0,
                      behavior: 'smooth',
                    });
                  }}
                  className={`inline-flex min-w-[150px] items-center justify-center rounded-full border-2 px-7 py-3 text-sm font-black tracking-wide text-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg  bg-blue-800${style.button}`}
                >
                  {pkg.buttonText || 'BOOK NOW'}
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  </div>
</section>


);
};

export default ServicePricingPackages;
