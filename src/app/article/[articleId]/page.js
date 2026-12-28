import { resolveImageUrl } from "../../../helper/imageUrl";
import { createMetadata, fetchArticle } from "@/lib/seo";
import { Calendar, Eye, Tag, ArrowLeft, MapPin } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

// NOTE: adjust this path if optimizedImageUrl lives elsewhere in your project
import { optimizedImageUrl } from "@/helper/imageUtils";

// NOTE: force-dynamic + revalidate=0 means this page NEVER caches — every
// visit re-fetches from your API and re-renders server-side from scratch,
// which directly hurts LCP/TTFB. If article content doesn't change every
// second, switch to a short ISR window instead (see comment below).
export const dynamic = "force-dynamic";
export const revalidate = 0;

const formatDate = (dateString) => {
  if (!dateString) return "";

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateString));
};

export async function generateMetadata({ params }) {
  const { articleId } = await params;

  const article = await fetchArticle(articleId);

  return createMetadata({
    title: article?.seo?.metaTitle || article?.title || "Phozt Article",
    description:
      article?.seo?.metaDescription ||
      article?.excerpt ||
      "Read photography planning ideas, inspiration and guides from Phozt.",
    keywords: article?.seo?.focusedKeyword || article?.tags,
    path: `/article/${articleId}`,
    image: article?.featuredImages?.[0],
    type: "article",
    noIndex: !article,
  });
}

export default async function Page({ params }) {
  const { articleId } = await params;

  const article = await fetchArticle(articleId);

  if (!article) {
    notFound();
  }

  const heroImage = article.featuredImages?.[0];

  return (
    <main className="min-h-screen w-full bg-white text-black">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-12">

        {/* Back Button */}
        <Link
          href="/"
          className="mb-5 sm:mb-8 inline-flex items-center gap-2 text-black hover:text-blue-600 transition"
        >
          <ArrowLeft size={18} />
          <span className="font-medium text-sm sm:text-base">Back</span>
        </Link>

        {/* Featured Image — this is almost certainly the LCP element on this
            page, so it gets fetchPriority="high" (skips lazy-loading) and a
            responsive srcset so mobile doesn't download the 1600px version */}
        {heroImage && (
          <div className="mb-6 sm:mb-10 overflow-hidden rounded-xl sm:rounded-2xl shadow">
            <img
              src={resolveImageUrl(optimizedImageUrl(heroImage, 900))}
              srcSet={`
                ${optimizedImageUrl(heroImage, 500)} 500w,
                ${optimizedImageUrl(heroImage, 900)} 900w,
                ${optimizedImageUrl(heroImage, 1600)} 1600w
              `}
              sizes="(max-width: 640px) 100vw, 1024px"
              alt={article.title}
              width={1200}
              height={600}
              fetchPriority="high"
              decoding="async"
              className="w-full h-[220px] sm:h-[500px] object-cover"
            />
          </div>
        )}

        {/* Category */}
        {article.pageCategory && (
          <span className="inline-block rounded-full bg-blue-100 px-3 sm:px-4 py-1 text-xs sm:text-sm font-medium text-blue-700 mb-3 sm:mb-5">
            {article.pageCategory}
          </span>
        )}

        {/* Title */}
        <h1 className="mb-4 sm:mb-6 text-2xl sm:text-4xl md:text-5xl font-bold leading-tight text-black">
          {article.title}
        </h1>

        {/* Meta */}
        <div className="mb-5 sm:mb-8 flex flex-wrap items-center gap-3 sm:gap-6 border-b border-gray-200 pb-4 sm:pb-6 text-gray-600 text-xs sm:text-base">

          {article.createdAt && (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Calendar size={15} className="sm:hidden" />
              <Calendar size={17} className="hidden sm:block" />
              {formatDate(article.createdAt)}
            </div>
          )}

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Eye size={15} className="sm:hidden" />
            <Eye size={17} className="hidden sm:block" />
            {article.views || 0} Views
          </div>

          {article.city?.cityName && (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <MapPin size={15} className="sm:hidden" />
              <MapPin size={17} className="hidden sm:block" />
              {article.city.cityName}
            </div>
          )}

        </div>

        {/* Excerpt */}
        {article.excerpt && (
          <div className="mb-6 sm:mb-10 rounded-lg sm:rounded-xl border-l-4 border-blue-500 bg-gray-50 p-4 sm:p-6">
            <p className="text-sm sm:text-lg italic text-gray-700">
              {article.excerpt}
            </p>
          </div>
        )}

        {/* Article */}
        <article
          className="
            prose
            prose-sm
            sm:prose-lg
            max-w-none
            prose-headings:text-black
            prose-p:text-gray-700
            prose-strong:text-black
            prose-a:text-blue-600
            prose-li:text-gray-700
            prose-blockquote:text-gray-700
            prose-img:rounded-lg
            sm:prose-img:rounded-xl
            [&_img]:!w-full
            [&_img]:!h-auto
            [&_img]:!loading-lazy
            [&_table]:!block
            [&_table]:!overflow-x-auto
            [&_iframe]:!max-w-full
          "
          dangerouslySetInnerHTML={{
            __html: article.articleContent || "",
          }}
        />

        {/* Tags */}
        {article.tags?.length > 0 && (
          <div className="mt-8 sm:mt-12 border-t border-gray-200 pt-6 sm:pt-8">

            <div className="mb-3 sm:mb-4 flex items-center gap-2">
              <Tag size={16} className="text-gray-600 sm:hidden" />
              <Tag size={18} className="text-gray-600 hidden sm:block" />
              <h2 className="text-base sm:text-lg font-semibold text-black">
                Tags
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-gray-100 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-700 hover:bg-blue-100 transition"
                >
                  #{tag}
                </span>
              ))}
            </div>

          </div>
        )}

      </div>
    </main>
  );
}