import React, { useState, useEffect } from "react";
import { apiGetHomePageByLocation } from "../helper/api";

const AboutUs = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContent();

    const handleCityChange = () => {
      loadContent();
    };

    window.addEventListener("cityChanged", handleCityChange);

    return () => {
      window.removeEventListener("cityChanged", handleCityChange);
    };
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);

      const savedCity = localStorage.getItem("selectedCityData");

      if (!savedCity) {
        setContent(null);
        return;
      }

      const city = JSON.parse(savedCity);
      const cityId = city._id || city.id;

      if (!cityId) {
        setContent(null);
        return;
      }

      const response = await apiGetHomePageByLocation(cityId);

      if (response?.data?.success) {
        setContent(response.data.data?.content || null);
      } else {
        setContent(null);
      }
    } catch (error) {
      console.error("AboutUs Error:", error);
      setContent(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="w-full bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto animate-pulse space-y-5">
          <div className="h-10 bg-gray-200 rounded w-72"></div>
          <div className="h-6 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          <div className="h-4 bg-gray-200 rounded w-4/6"></div>
        </div>
      </section>
    );
  }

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
        {sections.length > 0 &&
          sections.map((section, index) => (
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

              {section.points && section.points.length > 0 && (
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