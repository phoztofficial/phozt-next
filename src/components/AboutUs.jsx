import React from "react";

const AboutUs = ({ content }) => {
  if (!content) {
    return null;
  }

  const {
    mainHeading,
    mainTitle,
    mainDescription,
    sections = [],
  } = content;

  return (
    <section className="w-full bg-white py-12 sm:py-16 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Main Heading */}
        {mainHeading && (
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            {mainHeading}
          </h2>
        )}

        {/* Main Title */}
        {mainTitle && (
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-6">
            {mainTitle}
          </h3>
        )}

        {/* Main Description */}
        {mainDescription && (
          <div className="space-y-4 text-gray-700 leading-8 text-justify">
            {mainDescription
              .split("\n")
              .filter(Boolean)
              .map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
          </div>
        )}

        {/* Dynamic Sections */}
        {sections.map((section, index) => (
          <div key={index} className="mt-14">

            {section.heading && (
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-5">
                {section.heading}
              </h2>
            )}

            {section.paragraph && (
              <div className="space-y-4 text-gray-700 leading-8 text-justify">
                {section.paragraph
                  .split("\n")
                  .filter(Boolean)
                  .map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
              </div>
            )}

            {section.points?.length > 0 && (
              <ul className="list-disc pl-6 mt-6 space-y-3">
                {section.points.map((point, i) => (
                  <li
                    key={i}
                    className="text-gray-700 leading-7"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            )}

          </div>
        ))}

      </div>
    </section>
  );
};

export default AboutUs;