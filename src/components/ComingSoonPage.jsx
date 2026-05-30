import Link from "next/link";

export default function ComingSoonPage({ page }) {
  return (
    <main className="bg-white">
      <section className="mx-auto flex min-h-[58vh] max-w-5xl flex-col items-center justify-center px-4 py-20 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#DF0E77]">
          {page.eyebrow}
        </p>
        <h1 className="mb-5 text-4xl font-bold text-gray-900 md:text-5xl">
          {page.title}
        </h1>
        <p className="mb-4 inline-flex rounded-full bg-pink-50 px-4 py-2 text-sm font-semibold text-[#DF0E77]">
          Coming Soon
        </p>
        <p className="mx-auto max-w-2xl text-lg leading-8 text-gray-600">
          {page.description}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-[#DF0E77] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c40d6a]"
          >
            Back to Home
          </Link>
          <Link
            href="/about-us"
            className="inline-flex items-center justify-center rounded-full border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-800 transition-colors hover:border-[#DF0E77] hover:text-[#DF0E77]"
          >
            About Phozt
          </Link>
        </div>
      </section>
    </main>
  );
}
