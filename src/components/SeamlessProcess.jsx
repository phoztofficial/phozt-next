// import React from 'react';
// import { Users, MapPin, UserCheck, Calendar } from 'lucide-react';

// const EventPlanning = () => {
//   const processes = [
//     {
//       id: 1,
//       icon: Users,
//       title: 'Introductory Meeting',
//       description:
//         'We consult clients to understand their style and needs, ensuring a perfectly tailored, memorable, and seamless event experience from start to finish',
//     },
//     {
//       id: 2,
//       icon: MapPin,
//       title: 'Venue Selection',
//       description:
//         'Leveraging our insider knowledge of venues, we offer a diverse selection tailored to your needs, ensuring your event is a resounding success',
//     },
//     {
//       id: 3,
//       icon: UserCheck,
//       title: 'Vendor Coordination',
//       description:
//         'We handle vendor management and all logistics directly, making the entire process smooth and stress-free so your event turns out perfectly every time',
//     },
//     {
//       id: 4,
//       icon: Calendar,
//       title: 'Event day Coordination',
//       description:
//         'We offer event day management to close communication gaps and handle any last-minute needs quickly, ensuring everything runs smoothly no matter what',
//     },
//   ];

//   return (
//     <div className="w-full bg-white py-16 px-4 md:px-8 lg:px-16">
//       <div className="max-w-6xl mx-auto">
//         {/* Section Title */}
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
//           Our Seamless Process for Exceptional Engagement Event Planning
//         </h2>

//         {/* Process Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {processes.map((process) => {
//             const IconComponent = process.icon;
//             return (
//               <div
//                 key={process.id}
//                 className="bg-white border border-black rounded-lg p-6 hover:shadow-lg transition-shadow duration-300"
//               >
//                 {/* Icon */}
//                 <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
//                   <IconComponent className="w-8 h-8 text-gray-700" />
//                 </div>

//                 {/* Title */}
//                 <h3 className="text-lg font-bold text-gray-800 mb-3">
//                   {process.title}
//                 </h3>

//                 {/* Description */}
//                 <p className="text-sm text-gray-600 leading-relaxed">
//                   {process.description}
//                 </p>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EventPlanning;

import React from 'react';
import { Users, MapPin, UserCheck, Calendar } from 'lucide-react';
 
const processes = [
  {
    id: 1,
    icon: Users,
    step: '01',
    title: 'Introductory Meeting',
    description:
      'We consult clients to understand their style and needs, ensuring a perfectly tailored, memorable, and seamless event experience from start to finish.',
  },
  {
    id: 2,
    icon: MapPin,
    step: '02',
    title: 'Venue Selection',
    description:
      'Leveraging our insider knowledge of venues, we offer a diverse selection tailored to your needs, ensuring your event is a resounding success.',
  },
  {
    id: 3,
    icon: UserCheck,
    step: '03',
    title: 'Vendor Coordination',
    description:
      'We handle vendor management and all logistics directly, making the entire process smooth and stress-free so your event turns out perfectly every time.',
  },
  {
    id: 4,
    icon: Calendar,
    step: '04',
    title: 'Event Day Coordination',
    description:
      'We offer event day management to close communication gaps and handle any last-minute needs quickly, ensuring everything runs smoothly no matter what.',
  },
];
 
const SeamlessProcess = ({ serviceType = 'Service' }) => {
  return (
    <section className="w-full bg-gradient-to-b from-white to-gray-50 py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold text-[#F83482] uppercase tracking-widest mb-3">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
            Our Seamless Process for<br className="hidden md:block" />
            Exceptional {serviceType} Planning
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm md:text-base">
            From the first consultation to the final delivery, we handle every detail so you don't have to.
          </p>
        </div>
 
        {/* Connecting line (desktop only) */}
        <div className="hidden lg:block relative mb-0">
          <div className="absolute top-[60px] left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#F83482]/30 to-transparent z-0" />
        </div>
 
        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {processes.map((process, index) => {
            const IconComponent = process.icon;
            return (
              <div
                key={process.id}
                className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Step number accent */}
                <div className="absolute top-5 right-5 text-6xl font-black text-gray-50 select-none leading-none group-hover:text-pink-50 transition-colors">
                  {process.step}
                </div>
 
                {/* Icon circle */}
                <div className="relative w-14 h-14 bg-gradient-to-br from-[#F83482]/10 to-[#BE1572]/10 rounded-xl flex items-center justify-center mb-5 group-hover:from-[#F83482]/20 group-hover:to-[#BE1572]/20 transition-all">
                  <IconComponent className="w-7 h-7 text-[#F83482]" />
                </div>
 
                {/* Step label */}
                <span className="text-xs font-bold text-[#F83482] uppercase tracking-wider mb-2 block">
                  Step {process.step}
                </span>
 
                {/* Title */}
                <h3 className="text-base font-bold text-gray-900 mb-3 leading-snug">
                  {process.title}
                </h3>
 
                {/* Description */}
                <p className="text-sm text-gray-500 leading-relaxed">
                  {process.description}
                </p>
 
                {/* Bottom accent bar */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl bg-gradient-to-r from-[#F83482] to-[#BE1572] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
 
export default SeamlessProcess;