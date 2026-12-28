"use client";

// phozt-next/src/components/ServicesSection.jsx
import { useState } from "react";
import Image from "next/image";
import { Cormorant_Garamond, Jost } from "next/font/google";
import LeadFormModal from "./LeadFormModal";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

// Images live in /public, so paths start with "/".
const SERVICES = [
  // Wedding-related services first
  {
    title: "Wedding Photography",
    text: "From the first celebrations to the final farewell, we capture every beautiful detail of your wedding day. Our photography preserves genuine emotions, special traditions and unforgettable moments that you can cherish for a lifetime.",
    image: "/wedding.jpg",
  },
  {
    title: "Pre-Wedding Photography",
    text: "Turn your love story into beautiful memories with creative pre-wedding portraits, thoughtfully chosen locations and natural moments that reflect your relationship.",
    image: "/pre wedding.jpg",
  },
  {
    title: "Premium Wedding Photography",
    text: "Experience comprehensive wedding photography and cinematic films for grand celebrations, with carefully planned coverage of every event, detail and special moment.",
    image: "/premium-wedding.webp",
  },

  // Engagement service next
  {
    title: "Engagement Photography",
    text: "Celebrate the beginning of your journey together with stunning engagement portraits that capture your chemistry, happiness and the special moments you share.",
    image: "/engagement photos.jpg",
  },

  // Community-specific wedding services after engagement
  {
    title: "Christian Wedding Photography",
    text: "From the beautiful church ceremony and heartfelt vows to the celebrations that follow, we capture every meaningful moment of your Christian wedding with elegance and emotion.",
    image: "/christian wedding.jpg",
  },
  {
    title: "Muslim Wedding Photography",
    text: "Preserve the beauty of your Nikah, Walima and wedding celebrations through timeless photographs that capture traditions, family connections and unforgettable moments.",
    image: "/muslim wedding.jpeg",
  },
];

export default function ServicesSection() {
  const [service, setService] = useState(null);

  return (
    <section
      className={`${sans.className} bg-[#f5ede0] px-5 py-14 text-[#17100c] md:py-16`}
    >
      <div className="mx-auto max-w-[1100px]">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[#b0741c]">
            What we offer
          </p>

          <h2
            className={`${serif.className} mt-3 text-4xl leading-tight sm:text-5xl lg:text-6xl`}
          >
            Everything for your{" "}
            <em className="text-[#b0741c]">celebration</em>
          </h2>

          <p className="mt-4 text-base text-[#5c4f46]">
          Capturing the essence of every celebration through timeless photography, genuine emotions and beautifully preserved memories.
          </p>
        </div>

        {/* Flex layout keeps the last row centred */}
        <div className="mt-10 flex flex-wrap justify-center gap-6">
          {SERVICES.map((s) => (
            <article
              key={s.title}
              className="group flex w-full flex-col border border-[#dccbb0] bg-[#fffdf5] transition duration-300 hover:-translate-y-1 hover:border-[#c99a52] hover:shadow-[0_16px_32px_-16px_rgba(90,55,15,0.35)] motion-reduce:transform-none motion-reduce:transition-none md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
            >
              <div className="relative aspect-[8/5] overflow-hidden bg-[#e6dac6]">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(min-width: 1024px) 350px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                />
              </div>

              <div className="flex flex-1 flex-col items-start p-7">
                <h3 className={`${serif.className} text-2xl leading-snug`}>
                  {s.title}
                </h3>

                <p className="mt-3 text-sm leading-loose text-[#5c4f46]">
                  {s.text}
                </p>

                <button
                  type="button"
                  onClick={() => setService(s.title)}
                  aria-label={`Enquire about ${s.title}`}
                  className="mt-auto pt-4 text-sm text-[#b0741c] hover:underline focus-visible:underline"
                >
                  Enquire →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <LeadFormModal
        isOpen={service !== null}
        onClose={() => setService(null)}
        prefillService={service || ""}
      />
    </section>
  );
}