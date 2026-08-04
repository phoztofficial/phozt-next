'use client';

import React, { useEffect, useState, forwardRef } from 'react';
import { apiGetPublicSecondaryFooters } from '../helper/api';
import { MapPin } from 'lucide-react';

const SecondaryFooter = forwardRef((props, ref) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchSecondaryFooters();
  }, []);

  const fetchSecondaryFooters = async () => {
    try {
      const res = await apiGetPublicSecondaryFooters();

      if (res.data?.success && Array.isArray(res.data.data)) {
        setData(res.data.data);
      }
    } catch (error) {
      console.error('Secondary footer error:', error);
    }
  };

  return (
    <section
      ref={ref}
      className="bg-gray-50 border-t border-gray-100 py-10"
    >
      <div className="max-w-6xl mx-auto px-4">

        {/* Our Services */}
        <div className="mb-10">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Our Services
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
       <span className="text-sm text-gray-600">
  Photography Services
</span>

           <span className="text-sm text-gray-600">
  Decoration Services
</span>

            <span className="text-sm text-gray-600">
  Makeup Artist Services
</span>

<a
  href="/event-management"
  className="text-sm text-gray-600 hover:text-[#F83482] transition-colors"
>
  Event Management Services
</a>
          </div>
        </div>

        {/* Dynamic Footer */}
        {data.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.map((item) => (
              <div key={item._id}>
                <h4 className="flex items-center gap-1.5 text-sm font-bold text-gray-800 mb-3">
                  <MapPin className="w-3.5 h-3.5 text-[#F83482] flex-shrink-0" />
                  {item.service} in {item.city?.cityName}
                </h4>

                <div className="flex flex-wrap gap-x-1 gap-y-1">
                  {item.areas.map((area, index) => (
                    <React.Fragment key={area._id}>
                     <span
  className="text-xs text-gray-500"
>
  {area.areaName}
</span>

                      {index !== item.areas.length - 1 && (
                        <span className="text-gray-300 text-xs select-none">
                          |
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
});

SecondaryFooter.displayName = 'SecondaryFooter';

export default SecondaryFooter;