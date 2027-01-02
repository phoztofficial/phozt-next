"use client";

// phozt-next/src/components/Hero.jsx
import React, { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import { Cormorant_Garamond } from "next/font/google";
import { FaAward, FaUser, FaStar } from "react-icons/fa";
import { RiVerifiedBadgeLine } from "react-icons/ri";
import CityPicker from "./CityPicker";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

/*
  STATIC SLIDES, shown in this order. Files live in /public, so paths start with "/".
  - `position` controls the crop, e.g. "center top"
*/
const SLIDES = [
  { image: "/web-5.jpg", title: "Love in every destination", subtitle: "Tell us where, and we will plan from there." },
  { image: "/5.jpeg", title: "Where forever begins", subtitle: "Celebrations planned with care, remembered for a lifetime." },
  { image: "/web-2-new.png", title: "Every ritual, beautifully kept", subtitle: "Photography for the moments you will revisit." },
  { image: "/web-3 (1).jpg", title: "Moments that glow", subtitle: "The smiles, the colours and the little things in between." },
  { image: "/web-3.jpg", title: "Grand days, intimate moments", subtitle: "Decoration designed around your celebration." },
  { image: "/web-4.png", title: "Your story, beautifully told", subtitle: "Every chapter of your day, captured with heart." },
  { image: "/web-6.jpg", title: "One team for your big day", subtitle: "Photography, makeup and decoration in one place." },
  { image: "/107.jpeg", title: "Celebrate in full bloom", subtitle: "Thoughtful details that make the day yours." },
];

const DURATION = 4500; // time on each slide, in ms

const CSS = `
  @keyframes heroLetter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
  .hero-letter { display: inline-block; opacity: 0; animation: heroLetter .5s ease forwards; }
  .hero-bg-active { transform: scale(1.07); }
  @media (prefers-reduced-motion: reduce) {
    .hero-letter { opacity: 1; animation: none; }
    .hero-bg { transition: none !important; transform: none !important; }
  }
`;

// Reveals the headline letter by letter, without breaking words across lines
const AnimatedTitle = ({ text }) => {
  let n = 0;
  return (
    <span aria-hidden="true">
      {text.split(" ").map((word, w) => (
        <React.Fragment key={w}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((ch, c) => (
              <span key={c} className="hero-letter" style={{ animationDelay: `${n++ * 40}ms` }}>
                {ch}
              </span>
            ))}
          </span>{" "}
        </React.Fragment>
      ))}
    </span>
  );
};

const HeroSlider = ({ pageTitle }) => {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState({});
  const touchX = useRef(null);
  const total = SLIDES.length;

  const goTo = useCallback((i) => setIndex((i + total) % total), [total]);

  const markReady = (i) =>
    setReady((prev) => (prev[i] ? prev : { ...prev, [i]: true }));

  const nextReady = ready[(index + 1) % total];

  // Autoplay: waits until the next image has downloaded
  useEffect(() => {
    if (!nextReady || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setTimeout(() => goTo(index + 1), DURATION);
    return () => clearTimeout(id);
  }, [index, total, goTo, nextReady]);

  const { title, subtitle } = SLIDES[index];

  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(diff) > 60) goTo(index + (diff < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <section
      className="relative flex min-h-[186.5vw] flex-col items-center justify-center bg-black px-4 pb-14 pt-16 text-center text-white md:min-h-[100svh] md:pb-24 md:pt-20"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <style>{CSS}</style>

      <div className="absolute inset-0 overflow-hidden">
        {SLIDES.map((s, i) => (
          <div
            key={s.image}
            className={`hero-bg absolute inset-0 ${i === index ? "hero-bg-active" : ""}`}
            style={{
              opacity: i === index ? 1 : 0,
              transition: "opacity 1s ease, transform 6s linear",
            }}
          >
            {/* First image loads first, then all the others in the background */}
            {(i === 0 || i === index || ready[0]) && (
              <Image
                src={s.image}
                alt=""
                fill
                priority={i === 0}
                loading={i === 0 ? undefined : "eager"}
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: s.position || "center" }}
                onLoad={() => markReady(i)}
                onError={() => markReady(i)}
              />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-20 w-full">
        <h1 className="sr-only">{pageTitle}</h1>

        <div key={index} className={`${serif.className} flex flex-col items-center`}>
          <p aria-label={title} className="max-w-5xl text-2xl uppercase leading-tight tracking-[0.12em] sm:text-4xl md:tracking-[0.18em] lg:text-6xl">
            <AnimatedTitle text={title} />
          </p>
          <p className="mt-2 max-w-2xl text-sm md:mt-5 italic text-white/85 md:text-xl">{subtitle}</p>
        </div>

        {/* Location box, below the hero text */}
        <CityPicker className="mt-6 md:mt-8" />
      </div>

      {/* Counter */}
      <p className="absolute bottom-7 left-8 z-10 hidden text-xs tracking-widest md:block">
        {index + 1} — {total}
      </p>

      {/* Dots with a ring on the active one */}
      <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center md:bottom-4">
        {SLIDES.map((s, i) => (
          <button
            key={s.image}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
            className={`flex h-9 w-9 items-center justify-center rounded-full border ${i === index ? "border-white/80" : "border-transparent"}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
          </button>
        ))}
      </div>
    </section>
  );
};

const TRUST_STATS = [
  { icon: FaAward, value: "50 +", label: "Industry Awards" },
  { icon: FaUser, value: "35K +", label: "Happy Customers" },
  { icon: FaStar, value: "4.9", label: "Average Rating" },
  { icon: RiVerifiedBadgeLine, value: "Best", label: "Quote in Market" },
];

const Hero = ({ homeData }) => {
  const pageTitle = homeData?.basicInfo?.pageTitle || "Your Perfect Event with Trusted Event Professionals";
  const trustStats = homeData?.stats?.length ? homeData.stats : TRUST_STATS;

  return (
    <>
      <HeroSlider pageTitle={pageTitle} />

      <section className="grid grid-cols-2 gap-6 bg-[#fbf6ee] px-4 py-10 text-center text-[#221410] lg:grid-cols-4 lg:px-10">
        {trustStats.map(({ icon: Icon, value, label }, i) => (
          <div key={i} className="flex flex-col items-center">
            {Icon && <Icon size={26} className="mb-3 text-[#9a7638]" />}
            <h3 className="text-2xl font-bold">{value}</h3>
            <p className="mt-1 text-sm sm:text-base">{label}</p>
          </div>
        ))}
      </section>
    </>
  );
};

export default Hero;