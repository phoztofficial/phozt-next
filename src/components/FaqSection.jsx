'use client';

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FaqSection = ({
  faqs = [],
  title = "Frequently Asked Questions",
}) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Ensure faqs is an array
  const faqList = Array.isArray(faqs) ? faqs : [];

  if (faqList.length === 0) return null;

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white py-10 sm:py-14 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex gap-3 sm:gap-4 mb-8 sm:mb-10">
          <div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
              FAQs
            </span>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mt-1 leading-tight">
              {title}
            </h2>
          </div>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqList.map((faq, index) => {
            const isOpen = openIndex === index;

            // Extract question and answer from any backend key structure
            const question =
              faq?.question ||
              faq?.faqQuestion ||
              faq?.q ||
              faq?.title ||
              "";

            const answer =
              faq?.answer ||
              faq?.faqAnswer ||
              faq?.a ||
              faq?.description ||
              faq?.content ||
              "";

            if (!question) return null;

            return (
              <div
                key={faq?._id || faq?.id || index}
                className={`bg-white rounded-xl border transition-all duration-300 ${
                  isOpen
                    ? "border-gray-300 shadow-md"
                    : "border-gray-100 shadow-sm"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full flex items-start justify-between gap-3 px-4 py-4 sm:px-5 sm:py-5 text-left"
                >
                  <span
                    className={`text-sm sm:text-base font-semibold leading-relaxed ${
                      isOpen ? "text-black" : "text-gray-800"
                    }`}
                  >
                    {question}
                  </span>

                  <span
                    className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition ${
                      isOpen ? "bg-black rotate-180" : "bg-gray-100"
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 ${
                        isOpen ? "text-white" : "text-gray-500"
                      }`}
                    />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 sm:px-5 pb-5">
                      <div className="h-px bg-gray-100 mb-4" />
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed whitespace-pre-line">
                        {answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;