import Link from "next/link";
import {
  FiHome,
  FiChevronRight,
  FiCheckCircle,
  FiCamera,
  FiGift,
  FiImage,
  FiBookOpen,
  FiTarget,
  FiShield,
  FiHeart,
  FiTrendingUp,
} from "react-icons/fi";

import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About Us - Phozt | India's Favourite Photography Platform",
  description:
    "Learn about Phozt - India's favourite photography planning website and app. Find photographers, videographers, creative professionals, reviews and portfolios.",
  keywords: "about Phozt, photography platform India, hire photographers, videographers India",
  path: "/about-us",
});

/* =========================================================
   BREADCRUMBS DATA
========================================================= */

const BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
];

/* =========================================================
   PLANNING DECISIONS DATA
========================================================= */

const PLANNING_DECISIONS = [
  {
    icon: FiShield,
    title: "Verified Vendors",
    body: "Choose from active professionals across wedding, event, corporate, product and creative photography categories.",
  },
  {
    icon: FiCamera,
    title: "Hire a Pro",
    body: "Get help finding the right photographer for your budget, style and event requirements.",
  },
  {
    icon: FiImage,
    title: "Phozt Studio",
    body: "Explore portfolios and connect directly with artists who match your creative vision.",
  },
  {
    icon: FiGift,
    title: "Phozt Privileges",
    body: "Access special offers and benefits from premium photographers across popular categories.",
  },
];

/* =========================================================
   INSPIRATION DATA
========================================================= */

const INSPIRATION = [
  {
    icon: FiImage,
    title: "Photos",
    body: "Find visual inspiration for bridal portraits, products, events, pre-wedding shoots and storytelling ideas.",
  },
  {
    icon: FiHeart,
    title: "Real Stories",
    body: "Explore real shoots, launches and celebrations that show how the right professional captures the full story.",
  },
  {
    icon: FiBookOpen,
    title: "Blog",
    body: "Read ideas, lighting tips, editing guidance and planning advice for your next creative project.",
  },
];

/* =========================================================
   MISSION / VALUES DATA
========================================================= */

const OUR_VALUES = [
  {
    icon: FiTarget,
    title: "Our Mission",
    body: "To make it simple for anyone in India to find, compare and book the right photography or videography professional for their moment, without the guesswork.",
  },
  {
    icon: FiShield,
    title: "Trust & Verification",
    body: "Every professional on Phozt goes through a verification process so customers can book with confidence, backed by genuine reviews from real clients.",
  },
  {
    icon: FiTrendingUp,
    title: "Built for Growth",
    body: "We help photographers and studios grow their business by connecting them with customers actively searching for their exact style and expertise.",
  },
];

/* =========================================================
   WHY CHOOSE PHOZT DATA
========================================================= */

const WHY_PHOZT = [
  "Curated portfolios across weddings, events, fashion, product and corporate photography",
  "Transparent pricing and package comparisons before you commit",
  "Genuine customer reviews and ratings for every professional",
  "Dedicated support to help you shortlist the right fit for your event",
  "Coverage across 50+ cities with local photographers and videographers",
  "Simple booking process from discovery to confirmation",
];

/* =========================================================
   BREADCRUMBS COMPONENT
========================================================= */

function Breadcrumbs({ items }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="sticky top-[72px] z-40 bg-white border-b border-slate-100"
    >
      <div className="container mx-auto px-3 sm:px-6 max-w-6xl py-2 sm:py-3">
        <ol className="flex items-center flex-wrap gap-1 text-[11px] sm:text-sm">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li key={item.href} className="flex items-center gap-1 sm:gap-1.5">
                {index === 0 && (
                  <FiHome className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400 flex-shrink-0" />
                )}

                {isLast ? (
                  <span className="font-semibold text-black" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link href={item.href} className="text-slate-500 hover:text-blue-800 transition">
                    {item.label}
                  </Link>
                )}

                {!isLast && (
                  <FiChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-300 flex-shrink-0" />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function Page() {
  return (
    <>
      <Breadcrumbs items={BREADCRUMBS} />

      <main className="bg-white py-16">
        <div className="container mx-auto px-4">
          {/* HERO */}
          <section className="mb-16 text-center">
            <h1 className="mb-4 text-4xl font-bold text-black md:text-5xl">About Us</h1>
            <h2 className="mb-6 text-3xl font-semibold text-black md:text-3xl">
              India's Favourite Photography & Videography Platform
            </h2>
            <p className="mx-auto max-w-4xl text-lg leading-relaxed text-gray-600">
              Phozt helps people find photographers, videographers and creative professionals for
              weddings, events, products, fashion, beauty, corporate shoots and more. Browse
              portfolios, compare packages, read reviews and book the right professional for your
              moment.
            </p>
          </section>

          {/* WHO WE ARE */}
          <section className="mb-16">
            <div className="mx-auto max-w-4xl rounded-lg border border-slate-100 bg-gray-50 p-8">
              <h2 className="mb-4 text-2xl font-semibold text-black text-center">Who We Are</h2>
              <p className="text-gray-600 leading-relaxed">
                Phozt was built to solve a simple problem: finding the right photographer or
                videographer in India shouldn't mean endless searching, unanswered calls or
                unclear pricing. We bring verified creative professionals, transparent packages
                and genuine reviews together on one platform, so you can plan your shoot with
                confidence, whether it's a wedding, a corporate event, a product launch or a
                personal celebration.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                From metro cities to smaller towns, our growing network of photographers,
                videographers, decorators and event professionals is helping customers across
                India capture their most important moments, while helping creative professionals
                grow their business and reach new clients.
              </p>
            </div>
          </section>

          {/* OUR MISSION / VALUES */}
          <section className="mb-16">
            <h2 className="mb-8 text-center text-2xl font-semibold text-black">
              What Drives Us
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {OUR_VALUES.map(({ icon: Icon, title, body }) => (
                <article
                  key={title}
                  className="rounded-lg border border-slate-100 bg-white p-6 shadow-md"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-800">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-blue-800">{title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{body}</p>
                </article>
              ))}
            </div>
          </section>

          {/* MAKE PLANNING DECISIONS */}
          <section className="mb-16">
            <h2 className="mb-8 text-center text-2xl font-semibold text-black">
              Make Planning Decisions
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {PLANNING_DECISIONS.map(({ icon: Icon, title, body }) => (
                <article
                  key={title}
                  className="rounded-lg border border-slate-100 bg-white p-6 shadow-md"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-800">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-blue-800">{title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{body}</p>
                </article>
              ))}
            </div>
          </section>

          {/* WHY CHOOSE PHOZT */}
          <section className="mb-16">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-8 text-center text-2xl font-semibold text-black">
                Why Choose Phozt
              </h2>
              <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {WHY_PHOZT.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <FiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-800" />
                    <span className="text-sm leading-relaxed text-gray-600">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* STILL EARLY STAGES */}
          <section className="mb-16">
            <h2 className="mb-2 text-center text-2xl font-semibold text-black">
              Still early stages in your journey?
            </h2>
            <p className="mb-8 text-center text-gray-600">
              Get inspired and discover your own photography style.
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {INSPIRATION.map(({ icon: Icon, title, body }) => (
                <article key={title} className="rounded-lg bg-gray-50 p-6 border border-slate-100">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-800">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-blue-800">{title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{body}</p>
                </article>
              ))}
            </div>
          </section>

          {/* CLOSING CTA */}
          <section className="rounded-lg bg-gradient-to-r from-blue-50 to-slate-100 p-8 text-center border border-slate-100">
            <h2 className="mb-4 text-3xl font-bold text-black">
              Phozt - Your Personal Photography Partner
            </h2>
            <p className="mx-auto max-w-3xl text-gray-700">
              Plan your shoot with Phozt. Find photographers and videographers with prices,
              portfolios and reviews, whether you need wedding photography, creative agencies,
              event coverage or inspiration for your next shoot.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}