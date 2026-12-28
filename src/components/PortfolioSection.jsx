"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { Cormorant_Garamond, Jost } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const sans = Jost({ subsets: ["latin"] });

// 101 to 118, plus 120
const PHOTOS = [
  ...Array.from({ length: 18 }, (_, i) => `/${101 + i}.jpeg`),
  "/120.jpeg",
];

const PortfolioSection = () => {
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState(null);

  const photos = showAll ? PHOTOS : PHOTOS.slice(0, 12);

  // Close the large view with Escape
  useEffect(() => {
    if (!active) return;

    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section className={`${sans.className} bg-[#F5EDE0] px-5 py-12 sm:px-8 lg:py-16`}>
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[auto_minmax(0,960px)] lg:justify-center lg:gap-10">
        <div className="lg:pt-12">
          <h2
            className={`${serif.className} text-4xl font-medium leading-tight text-[#14100C] sm:text-6xl`}
          >
            A peek <br className="hidden lg:block" />
            into our <br className="hidden lg:block" />
            <em className="text-[#8F5C12]">portfolio.</em>
          </h2>
        </div>

        <div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {photos.map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(src)}
                aria-label={`Open portfolio photo ${index + 1}`}
                className="group relative aspect-[11/8] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-black"
              >
                <Image
                  src={src}
                  alt={`Portfolio photo ${index + 1}`}
                  fill
                  sizes="(min-width: 1024px) 231px, (min-width: 768px) 25vw, 50vw"
                  className="object-cover object-[center_25%] transition duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowAll((value) => !value)}
            className="mt-6 rounded-lg border border-[#14100C] px-6 py-3 text-sm text-[#14100C] transition hover:bg-[#14100C] hover:text-[#F5EDE0]"
          >
            {showAll ? "Show fewer photos" : `View all photos`}
          </button>
        </div>
      </div>

      {/* Full photo, uncropped */}
      {active && (
        <div
          className="fixed inset-0 z-[70] bg-black/90"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            aria-label="Close photo"
            className="absolute right-4 top-4 z-10 text-white"
          >
            <X size={28} />
          </button>

          <div className="absolute inset-6 sm:inset-12">
            <Image
              src={active}
              alt="Portfolio photo"
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;