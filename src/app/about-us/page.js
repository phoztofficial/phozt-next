import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About Us - Phozt | India's Favourite Photography Platform",
  description:
    "Learn about Phozt - India's favourite photography planning website and app. Find photographers, videographers, creative professionals, reviews and portfolios.",
  keywords: "about Phozt, photography platform India, hire photographers, videographers India",
  path: "/about-us",
});

export default function Page() {
  return (
    <>
      <main className="bg-white py-16">
        <div className="container mx-auto px-4">
          <section className="mb-16 text-center">
            <h1 className="mb-4 text-4xl font-bold text-gray-800 md:text-5xl">About Us</h1>
            <h2 className="mb-6 text-2xl font-semibold text-pink-600 md:text-3xl">
              India's Favourite Photography & Videography Platform
            </h2>
            <p className="mx-auto max-w-4xl text-lg leading-relaxed text-gray-600">
              Phozt helps people find photographers, videographers and creative professionals for
              weddings, events, products, fashion, beauty, corporate shoots and more. Browse
              portfolios, compare packages, read reviews and book the right professional for your
              moment.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-8 text-center text-2xl font-semibold text-gray-800">
              Make Planning Decisions
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                ["Verified Vendors", "Choose from active professionals across wedding, event, corporate, product and creative photography categories."],
                ["Hire a Pro", "Get help finding the right photographer for your budget, style and event requirements."],
                ["Phozt Studio", "Explore portfolios and connect directly with artists who match your creative vision."],
                ["Phozt Privileges", "Access special offers and benefits from premium photographers across popular categories."],
              ].map(([title, body]) => (
                <article key={title} className="rounded-lg bg-white p-6 shadow-md">
                  <h3 className="mb-3 text-xl font-bold text-pink-600">{title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="mb-2 text-center text-2xl font-semibold text-gray-800">
              Still early stages in your journey?
            </h2>
            <p className="mb-8 text-center text-gray-600">
              Get inspired and discover your own photography style.
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                ["Photos", "Find visual inspiration for bridal portraits, products, events, pre-wedding shoots and storytelling ideas."],
                ["Real Stories", "Explore real shoots, launches and celebrations that show how the right professional captures the full story."],
                ["Blog", "Read ideas, lighting tips, editing guidance and planning advice for your next creative project."],
              ].map(([title, body]) => (
                <article key={title} className="rounded-lg bg-gray-50 p-6">
                  <h3 className="mb-3 text-xl font-bold text-pink-600">{title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-lg bg-gradient-to-r from-pink-50 to-purple-50 p-8 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-800">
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
