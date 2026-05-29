import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { getVisibleFaqs } from '../utils/seoSchema';
 
const FaqSection = ({ faqs = [], title = 'Frequently Asked Questions' }) => {
  const visibleFaqs = getVisibleFaqs(faqs);
  const [openIndex, setOpenIndex] = useState(null);
 
  if (visibleFaqs.length === 0) return null;
 
  const toggle = (index) => setOpenIndex(openIndex === index ? null : index);
 
  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white py-14 px-4 sm:py-16">
      <div className="max-w-6xl mx-auto">
 
        {/* Header */}
        <div className="flex items-start gap-4 mb-10">
          <div className="w-12 h-12 bg-gradient-to-br from-[#F83482]/10 to-[#BE1572]/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
            <HelpCircle className="w-6 h-6 text-[#F83482]" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#F83482] uppercase tracking-widest">FAQs</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mt-1 leading-tight">
              {title}
            </h2>
          </div>
        </div>
 
        {/* Accordion list */}
        <div className="space-y-3">
          {visibleFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={`${faq.question}-${index}`}
                className={`
                  bg-white rounded-xl border transition-all duration-200
                  ${isOpen ? 'border-[#F83482]/30 shadow-md shadow-pink-50' : 'border-gray-100 shadow-sm hover:border-gray-200'}
                `}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className={`text-sm sm:text-base font-semibold leading-snug transition-colors ${isOpen ? 'text-[#F83482]' : 'text-gray-800'}`}>
                    {faq.question}
                  </span>
                  <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${isOpen ? 'bg-[#F83482] rotate-180' : 'bg-gray-100'}`}>
                    <ChevronDown className={`w-4 h-4 transition-colors ${isOpen ? 'text-white' : 'text-gray-500'}`} />
                  </span>
                </button>
 
                {/* Answer — smooth expand */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="px-5 pb-5 pt-0">
                    <div className="h-px bg-gray-100 mb-4" />
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed whitespace-pre-line">
                      {faq.answer}
                    </p>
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