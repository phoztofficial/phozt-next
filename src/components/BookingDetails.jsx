import React from "react";
import { Cormorant_Garamond, Jost } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const sans = Jost({ subsets: ["latin"] });

const DETAILS = [
  {
    title: "Candid and traditional team",
    text: "Photographers briefed on your rituals and family before the day.",
  },
  {
    title: "Edited gallery",
    text: "Colour-graded photographs in a private online gallery.",
  },
  {
    title: "Albums",
    text: "Designed with you and printed on archival paper.",
  },
  {
    title: "Film options",
    text: "Highlight reel, teaser or full-length film.",
  },
  {
    title: "Makeup and decor together",
    text: "One point of contact for look, venue and photography.",
  },
  {
    title: "Travel across Karnataka",
    text: "Venues outside Bengaluru and destinations on request.",
  },
  {
    title: "Sneak peeks",
    text: "A first look at your favourite frames soon after the event.",
  },
  {
    title: "Clear quotation",
    text: "Dates, coverage and deliverables confirmed before you pay.",
  },
];

const BookingDetails = () => (
  <section className={`${sans.className} bg-[#F5EDE0] px-5 py-14 sm:px-8 lg:py-20`}>
    <div className="mx-auto max-w-6xl">
      <p className="text-xs uppercase tracking-[0.2em] text-[#B0731A] sm:text-sm">
        Included with your booking
      </p>

      <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2
          className={`${serif.className} text-4xl font-medium leading-tight text-[#14100C] sm:text-6xl`}
        >
          The <em className="text-[#B0731A]">details</em> we take care of
        </h2>
        <p className="text-sm text-[#5A5048] lg:pb-2">
          Confirm exact inclusions in your quotation.
        </p>
      </div>

      <ul className="mt-12 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {DETAILS.map((item) => (
          <li key={item.title} className="border-t border-[#B0731A] pt-5">
            <h3
              className={`${serif.className} text-2xl font-semibold leading-tight text-[#14100C]`}
            >
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#5A5048]">{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default BookingDetails;