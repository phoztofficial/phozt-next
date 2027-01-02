import Image from "next/image";
import { Cormorant_Garamond } from "next/font/google";
import {
  FiCheck, FiCamera, FiGift, FiImage, FiBookOpen,
  FiTarget, FiShield, FiHeart, FiTrendingUp,
} from "react-icons/fi";

import Breadcrumbs from "@/components/Breadcrumbs";
import { createMetadata } from "@/lib/seo";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata = createMetadata({
  title: "About Us - Phozt | India's Favourite Photography Platform",
  description:
    "Learn about Phozt - India's favourite photography planning website and app. Find photographers, videographers, creative professionals, reviews and portfolios.",
  keywords: "about Phozt, photography platform India, hire photographers, videographers India",
  path: "/about-us",
});

const PLANNING_DECISIONS = [
  { icon: FiShield, title: "Verified Vendors", body: "Choose from active professionals across wedding, event, corporate, product and creative photography categories." },
  { icon: FiCamera, title: "Hire a Pro", body: "Get help finding the right photographer for your budget, style and event requirements." },
  { icon: FiImage, title: "Phozt Studio", body: "Explore portfolios and connect directly with artists who match your creative vision." },
  { icon: FiGift, title: "Phozt Privileges", body: "Access special offers and benefits from premium photographers across popular categories." },
];

const INSPIRATION = [
  { icon: FiImage, title: "Photos", body: "Find visual inspiration for bridal portraits, products, events, pre-wedding shoots and storytelling ideas." },
  { icon: FiHeart, title: "Real Stories", body: "Explore real shoots, launches and celebrations that show how the right professional captures the full story." },
  { icon: FiBookOpen, title: "Blog", body: "Read ideas, lighting tips, editing guidance and planning advice for your next creative project." },
];

const OUR_VALUES = [
  { icon: FiTarget, title: "Our Mission", body: "To make it simple for anyone in India to find, compare and book the right photography or videography professional for their moment, without the guesswork." },
  { icon: FiShield, title: "Trust & Verification", body: "Every professional on Phozt goes through a verification process so customers can book with confidence, backed by genuine reviews from real clients." },
  { icon: FiTrendingUp, title: "Built for Growth", body: "We help photographers and studios grow their business by connecting them with customers actively searching for their exact style and expertise." },
];

const WHY_PHOZT = [
  "Curated portfolios across weddings, events, fashion, product and corporate photography",
  "Transparent pricing and package comparisons before you commit",
  "Genuine customer reviews and ratings for every professional",
  "Dedicated support to help you shortlist the right fit for your event",
  "Coverage across 50+ cities with local photographers and videographers",
  "Simple booking process from discovery to confirmation",
];

const GOLD_GRADIENT = "bg-gradient-to-br from-[#A8843F] via-[#E6CC8A] to-[#A8843F]";

function Heading({ children, dark = false }) {
  return (
    <h2 className={`${serif.className} mb-10 text-center text-3xl font-semibold sm:text-4xl ${dark ? "text-[#F3E6D0]" : "text-[#221410]"}`}>
      {children}
    </h2>
  );
}

// Lens-style badge: thin gold outer ring around a solid gold disc
function IconCircle({ icon: Icon }) {
  return (
    <div className="mb-5 flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full border border-[#A8843F]/60">
      <div className={`flex h-[58px] w-[58px] items-center justify-center rounded-full text-[#221410] shadow-[0_8px_22px_-6px_rgba(201,164,92,0.65)] ring-1 ring-inset ring-white/40 ${GOLD_GRADIENT}`}>
        <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "About Us", href: "/about-us" }]} />

      <main className="bg-[#fbf6ee] text-[#221410]">
        {/* HERO: same format as the Photography page */}
        <section className="relative flex min-h-[186.5vw] flex-col items-center justify-center overflow-hidden bg-black px-4 pb-14 pt-16 text-center text-white md:min-h-[100svh] md:pb-24 md:pt-20">
          <Image src="/103.jpeg" alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/40" />

          <div className={`${serif.className} relative flex flex-col items-center`}>
            <h1 className="max-w-5xl text-2xl uppercase leading-tight tracking-[0.12em] sm:text-4xl md:tracking-[0.18em] lg:text-6xl">
              About Us
            </h1>
            <p className="mt-2 max-w-2xl text-sm italic text-white/85 md:mt-5 md:text-xl">
              India&apos;s favourite photography &amp; videography platform.
            </p>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="px-4 py-16">
          <div className="mx-auto max-w-3xl text-center leading-relaxed text-[#5c4a42]">
            <Heading>Who We Are</Heading>
            <p>
              Phozt helps people find photographers, videographers and creative professionals for
              weddings, events, products, fashion, beauty, corporate shoots and more. Browse
              portfolios, compare packages, read reviews and book the right professional for your
              moment.
            </p>
            <p className="mt-4">
              Phozt was built to solve a simple problem: finding the right photographer or
              videographer in India shouldn&apos;t mean endless searching, unanswered calls or
              unclear pricing. We bring verified creative professionals, transparent packages and
              genuine reviews together on one platform, so you can plan your shoot with
              confidence, whether it&apos;s a wedding, a corporate event, a product launch or a
              personal celebration.
            </p>
            <p className="mt-4">
              From metro cities to smaller towns, our growing network of photographers,
              videographers, decorators and event professionals is helping customers across India
              capture their most important moments, while helping creative professionals grow their
              business and reach new clients.
            </p>
          </div>
        </section>

        {/* VALUES */}
        <section className="bg-[#100D0B] px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <Heading dark>What Drives Us</Heading>
            <div className="grid gap-10 md:grid-cols-3">
              {OUR_VALUES.map(({ icon, title, body }) => (
                <article key={title} className="flex flex-col items-center text-center">
                  <IconCircle icon={icon} />
                  <h3 className={`${serif.className} mb-2 text-2xl font-semibold text-[#F3E6D0]`}>{title}</h3>
                  <p className="text-sm leading-relaxed text-[#A89A86]">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PLANNING DECISIONS */}
        <section className="px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <Heading>Make Planning Decisions</Heading>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PLANNING_DECISIONS.map(({ icon, title, body }) => (
                <article key={title} className="flex flex-col items-center border-t border-[#9a7638]/50 pt-6 text-center">
                  <IconCircle icon={icon} />
                  <h3 className={`${serif.className} mb-2 text-2xl font-semibold`}>{title}</h3>
                  <p className="text-sm leading-relaxed text-[#5c4a42]">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHY PHOZT */}
        <section className="bg-[#100D0B] px-4 py-16">
          <div className="mx-auto max-w-4xl">
            <Heading dark>Why Choose Phozt</Heading>
            <ul className="grid gap-5 md:grid-cols-2">
              {WHY_PHOZT.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#221410] ${GOLD_GRADIENT}`}>
                    <FiCheck aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="pt-0.5 text-sm leading-relaxed text-[#F3E6D0]">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* INSPIRATION */}
        <section className="px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <Heading>Still early stages in your journey?</Heading>
            <p className="-mt-6 mb-10 text-center text-[#5c4a42]">Get inspired and discover your own photography style.</p>
            <div className="grid gap-6 md:grid-cols-3">
              {INSPIRATION.map(({ icon, title, body }) => (
                <article key={title} className="flex flex-col items-center rounded-2xl border border-[#A8843F]/30 bg-white p-6 text-center">
                  <IconCircle icon={icon} />
                  <h3 className={`${serif.className} mb-2 text-2xl font-semibold`}>{title}</h3>
                  <p className="text-sm leading-relaxed text-[#5c4a42]">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="bg-[#100D0B] px-4 py-16 text-center">
          <Heading dark>Phozt - Your Personal Photography Partner</Heading>
          <p className="mx-auto -mt-4 max-w-3xl leading-relaxed text-[#A89A86]">
            Plan your shoot with Phozt. Find photographers and videographers with prices,
            portfolios and reviews, whether you need wedding photography, creative agencies,
            event coverage or inspiration for your next shoot.
          </p>
        </section>
      </main>
    </>
  );
}