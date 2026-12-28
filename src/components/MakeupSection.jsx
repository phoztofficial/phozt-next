"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Cormorant_Garamond, Jost } from "next/font/google";
import makeup1 from "../../public/makeup-1.jpeg";
import makeup2 from "../../public/makeup-2.jpeg";
import makeup3 from "../../public/makeup-3.jpeg";
import makeup5 from "../../public/makeup-5.jpeg";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const sans = Jost({ subsets: ["latin"] });

const GAP = 12; // space between photos, in px

const MAIN = makeup1;
const STACK = [makeup2, makeup3, makeup5];

// Column widths are worked out from each photo's own shape,
// so nothing is cropped and both columns end at the same line
const mainRatio = MAIN.width / MAIN.height;
const stackHeight = STACK.reduce((sum, img) => sum + img.height / img.width, 0);
const mainFlex = `${mainRatio * stackHeight} 1 ${mainRatio * GAP * (STACK.length - 1)}px`;

// Edit these to match the services you offer
const SERVICES = [
  "Bridal",
  "Sangeet",
  "Reception",
  "Engagement",
  "Hair styling",
  "Mehendi",
  "Saree draping",
  "Trial makeup",
];

const MakeupSection = ({ onBook }) => (
  <section className={`${sans.className} bg-[#E5DCC9] px-5 py-8 sm:px-8 lg:py-10`}>
    <div className="mx-auto max-w-6xl">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#8F5C12] sm:text-sm">
            Makeup
          </p>
          <h2
            className={`${serif.className} mt-3 text-4xl font-medium leading-tight text-[#14100C] sm:text-5xl`}
          >
            Your look, <em className="text-[#8F5C12]">made for you</em>
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-[#4A423A]">
            A bridal look should feel like you on your best day, and last
            through every ritual, tear and dance. We plan it with you in a trial
            before the wedding.
          </p>
          <button
            type="button"
            onClick={onBook}
            className="group mt-6 flex w-full max-w-xs items-center justify-between rounded-lg border border-[#14100C] px-6 py-3 text-[#14100C] transition hover:bg-[#14100C] hover:text-[#F5EDE0]"
          >
            Book a trial
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </button>
        </div>

        <div className="mx-auto flex w-full max-w-lg items-start" style={{ gap: GAP }}>
          <div className="min-w-0" style={{ flex: mainFlex }}>
            <Image
              src={MAIN}
              alt="Makeup look 1"
              sizes="(min-width: 1024px) 320px, 60vw"
              className="block h-auto w-full"
            />
          </div>

          <div className="flex min-w-0 flex-col" style={{ flex: "1 1 0px", gap: GAP }}>
            {STACK.map((img, index) => (
              <Image
                key={img.src}
                src={img}
                alt={`Makeup look ${index + 2}`}
                sizes="(min-width: 1024px) 220px, 40vw"
                className="block h-auto w-full"
              />
            ))}
          </div>
        </div>
      </div>

      <ul className="mt-7 grid grid-cols-2 gap-x-7 gap-y-3 lg:grid-cols-4">
        {SERVICES.map((service) => (
          <li
            key={service}
            className={`${serif.className} border-t border-[#8F5C12] pt-2 text-lg font-semibold text-[#14100C] sm:text-xl`}
          >
            {service}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default MakeupSection;