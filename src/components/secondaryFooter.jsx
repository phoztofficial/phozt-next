'use client';

// import React, { useEffect, useState } from "react";
// import { apiGetPublicSecondaryFooters } from "../helper/api";

// const SecondaryFooter = () => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchSecondaryFooters();
//   }, []);

//   const fetchSecondaryFooters = async () => {
//     try {
//       const res = await apiGetPublicSecondaryFooters();

//       if (res.data?.success && Array.isArray(res.data.data)) {
//         setData(res.data.data);
//       }
//     } catch (error) {
//       console.error("Secondary footer error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <section className="max-w-6xl mx-auto px-4 py-10">
//         <div className="animate-pulse space-y-4">
//           {[1, 2, 3].map(i => (
//             <div key={i} className="h-4 bg-gray-200 rounded w-full" />
//           ))}
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="max-w-6xl mx-auto px-4 py-10 text-sm text-gray-800 leading-6">
//       {data.map((item) => (
//         <div key={item._id} className="mb-8">
//           {/* Service Title */}
//           <h4 className="font-semibold mb-2">
//             {item.service} in {item.city?.cityName}
//           </h4>

//           {/* Areas */}
//           <p className="flex flex-wrap gap-x-2 gap-y-1">
//             {item.areas.map((area, index) => (
//               <React.Fragment key={area._id}>
//                 <a
//                   href={area.areaLink}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="hover:underline text-gray-700"
//                 >
//                   {area.areaName}
//                 </a>
//                 {index !== item.areas.length - 1 && <span>|</span>}
//               </React.Fragment>
//             ))}
//           </p>
//         </div>
//       ))}
//     </section>
//   );
// };

// export default SecondaryFooter;

import React, { useEffect, useState, forwardRef } from 'react';
import { apiGetPublicSecondaryFooters } from '../helper/api';
import { MapPin } from 'lucide-react';
 
const SecondaryFooter = forwardRef((props, ref) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
 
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
    } finally {
      setLoading(false);
    }
  };
 
  // if (loading) {
  //   return (
  //     <section ref={ref} className="bg-gray-50 border-t border-gray-100 py-10">
  //       <div className="max-w-6xl mx-auto px-4 animate-pulse space-y-4">
  //         {[1, 2, 3].map((i) => (
  //           <div key={i} className="h-4 bg-gray-200 rounded w-full" />
  //         ))}
  //       </div>
  //     </section>
  //   );
  // }
 
  if (!data.length) return null;
 
  return (
    <section
      ref={ref}
      className="bg-gray-50 border-t border-gray-100 py-10"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((item) => (
            <div key={item._id}>
              {/* Service + City heading */}
              <h4 className="flex items-center gap-1.5 text-sm font-bold text-gray-800 mb-3">
                <MapPin className="w-3.5 h-3.5 text-[#F83482] flex-shrink-0" />
                {item.service} in {item.city?.cityName}
              </h4>
 
              {/* Area links — inline with separators */}
              <div className="flex flex-wrap gap-x-1 gap-y-1">
                {item.areas.map((area, index) => (
                  <React.Fragment key={area._id}>
                    <a
                      href={area.areaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-gray-500 hover:text-[#F83482] transition-colors"
                    >
                      {area.areaName}
                    </a>
                    {index !== item.areas.length - 1 && (
                      <span className="text-gray-300 text-xs select-none">|</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
 
SecondaryFooter.displayName = 'SecondaryFooter';
 
export default SecondaryFooter;
