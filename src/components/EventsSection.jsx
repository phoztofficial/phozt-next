import React from "react";
import { Cormorant_Garamond, Jost } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const sans = Jost({ subsets: ["latin"] });

const EVENTS = [
  {
    title: "Wedding week",
    items: [
      "Pre-wedding shoot",
      "Engagement",
      "Haldi and mehendi",
      "Sangeet night",
      "Wedding and reception",
    ],
  },
  {
    title: "Baby & early years",
    items: [
      "Maternity and newborn",
      "Baby shower (Seemantham)",
      "Naming and cradle ceremony",
      "Annaprashan",
      "Mundan and Karnavedha",
    ],
  },
  {
    title: "Rites & milestones",
    items: [
      "Aksharabhyasam",
      "Upanayanam",
      "Puberty ceremony",
      "Birthdays",
      "Shashtipoorthi and Sathabhishekam",
    ],
  },
  {
    title: "Home & work",
    items: ["Housewarming (Griha Pravesh)", "Anniversary", "Corporate events"],
  },
];

const EventsSection = () => (
  <section className={`${sans.className} bg-[#100D0B] px-5 py-12 sm:px-8 lg:py-16`}>
    <div className="mx-auto max-w-6xl">
      <p className="text-xs uppercase tracking-[0.2em] text-[#D2AC73] sm:text-sm">
        Events we cover
      </p>

      <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <h2
          className={`${serif.className} text-4xl font-medium leading-tight text-[#F3E6D0] sm:text-6xl`}
        >
          Every <em className="text-[#D2AC73]">occasion</em> that matters
        </h2>
        <p className="max-w-sm text-sm leading-7 text-[#A89A86]">
          From the wedding week to family milestones. Don’t see yours? Ask us.
        </p>
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-9 border-y border-[#3A332A] py-10 sm:grid-cols-2 lg:grid-cols-4">
        {EVENTS.map((group) => (
          <div key={group.title}>
            <h3
              className={`${serif.className} text-2xl font-semibold text-[#D2AC73]`}
            >
              {group.title}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D8CBB5]">
              {group.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-[#D2AC73]">
                    —
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default EventsSection;