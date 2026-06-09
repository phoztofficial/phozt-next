'use client';

import React from 'react';

const ServicePricingPackages = ({ pricingPackages }) => {
  const packages = Array.isArray(pricingPackages?.packages)
    ? pricingPackages.packages.filter((pkg) => pkg?.title || pkg?.priceRange || pkg?.rows?.length)
    : [];

  if (packages.length === 0) return null;

  return (
    <section className="w-full bg-[#f7f7f7] px-4 py-8 md:py-10">
      <div className="mx-auto max-w-7xl">
        {(pricingPackages?.sectionTitle || pricingPackages?.description) && (
          <div className="mx-auto mb-7 max-w-6xl text-center">
            {pricingPackages?.sectionTitle && (
              <h2 className="text-xl font-extrabold text-gray-950 sm:text-2xl md:text-3xl">
                {pricingPackages.sectionTitle}
              </h2>
            )}
            {pricingPackages?.description && (
              <p className="mx-auto mt-3 max-w-6xl text-xs font-medium leading-snug text-gray-900 md:text-sm">
                {pricingPackages.description}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg, packageIndex) => (
            <article
              key={`${pkg.title || 'package'}-${packageIndex}`}
              className="flex min-h-[360px] flex-col rounded-lg bg-white px-6 py-6 shadow-[0_8px_28px_rgba(15,23,42,0.08)]"
            >
              <div className="min-h-[72px] text-center">
                <h3 className="text-base font-extrabold leading-tight text-gray-500 md:text-lg">
                  {pkg.title}
                </h3>
                {pkg.subtitle && (
                  <p className="text-base font-extrabold leading-tight text-gray-500">
                    ({pkg.subtitle})
                  </p>
                )}
                {pkg.priceRange && (
                  <p className="mt-2 text-2xl font-extrabold leading-none text-gray-950 md:text-[26px]">
                    {pkg.priceRange}
                  </p>
                )}
              </div>

              <div className="my-5 h-px bg-gray-200" />

              <div className="flex flex-1 flex-col justify-center">
                <p className="mb-3 text-center text-xs font-extrabold text-gray-600">
                  Package Includes
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs text-gray-700">
                    <tbody>
                      {(pkg.rows || []).map((row, rowIndex) => (
                        <tr key={`${row.label || 'row'}-${rowIndex}`}>
                          <th className="w-[34%] border border-gray-200 bg-white px-2 py-1.5 font-extrabold text-gray-600">
                            {row.label}
                          </th>
                          {(row.values || []).map((value, valueIndex) => (
                            <td
                              key={`${value}-${valueIndex}`}
                              className={`border border-gray-200 px-2 py-1.5 font-semibold leading-tight ${
                                rowIndex % 2 === 1 ? 'bg-gray-100' : 'bg-white'
                              }`}
                            >
                              {value}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-6 flex justify-center">
                <a
                  href="#"
                  onClick={(event) => {
                    event.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="border-2 border-[#BE1572] px-6 py-2.5 text-center text-sm font-extrabold text-[#BE1572] transition hover:bg-[#BE1572] hover:text-white"
                >
                  {pkg.buttonText || 'BOOK NOW'}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicePricingPackages;
