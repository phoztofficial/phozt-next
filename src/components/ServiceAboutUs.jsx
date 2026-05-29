import React from 'react';
import { CheckCircle2 } from 'lucide-react';
 
const ServiceAboutUs = ({ content, serviceName }) => {
  const staticContent = {
    title: `About ${serviceName || 'Our Service'}`,
    subtitle: `Professional ${serviceName || 'Service'} Solutions Tailored For You.`,
    description: `Welcome to our premium ${serviceName || 'service'} solutions. Why choose ordinary when extraordinary is within your reach! Let us handle all aspects of your ${serviceName || 'service'} needs so you can focus on what really matters—enjoying the results. We are one of the top-rated service providers where you can find the best quality and experience.`,
  };
 
  const displayTitle = content?.mainHeading || staticContent.title;
  const displaySubtitle = content?.mainTitle || staticContent.subtitle;
  const displayDescription = content?.mainDescription || staticContent.description;
 
  // Extract bullet highlights from description or sections
  const highlights = content?.highlights || [
    'Fully verified & background-checked professionals',
    'Transparent pricing — no hidden charges',
    'On-time delivery guaranteed',
    'Dedicated support before & after your event',
  ];
 
  return (
    <section className="w-full bg-white py-14 px-4 sm:py-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
 
          {/* Left: Text block */}
          <div>
            {/* Section label */}
            <span className="inline-block text-xs font-bold text-[#F83482] uppercase tracking-widest mb-3">
              Who We Are
            </span>
 
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
              {displayTitle}
            </h2>
 
            {displaySubtitle && (
              <p className="text-base sm:text-lg font-semibold text-gray-700 mb-5 leading-snug">
                {displaySubtitle}
              </p>
            )}
 
            {displayDescription && (
              <div className="text-gray-600 text-sm sm:text-base leading-relaxed space-y-3">
                {displayDescription
                  .split('\n')
                  .filter(Boolean)
                  .map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
              </div>
            )}
 
            {/* Sections (dynamic content) */}
            {content?.sections && content.sections.length > 0 && (
              <div className="mt-8 space-y-6">
                {content.sections.map((section, index) => (
                  <div key={index}>
                    {section.heading && (
                      <h4 className="text-lg font-bold text-gray-900 mb-2">
                        {section.heading}
                      </h4>
                    )}
                    {section.paragraph && (
                      <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                        {section.paragraph}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
 
          {/* Right: Highlights card */}
          <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-gradient-to-b from-[#F83482] to-[#BE1572] inline-block" />
              Why Clients Choose Us
            </h3>
 
            <ul className="space-y-4">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#F83482] flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
 
            {/* CTA nudge */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-400 text-center">
                Trusted by <span className="font-semibold text-gray-600">10,000+</span> happy clients across India
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
 
ServiceAboutUs.defaultProps = {
  content: null,
  serviceName: '',
};
 
export default ServiceAboutUs;