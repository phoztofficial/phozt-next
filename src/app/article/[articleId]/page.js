import { createMetadata, fetchArticle } from "@/lib/seo";
import { Calendar, Eye, Tag, ArrowLeft, MapPin } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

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

  return (
    <main className="min-h-screen w-full bg-white text-black">
      <div className="mx-auto max-w-5xl px-6 py-12">

        {/* Back Button */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-black hover:text-blue-600 transition"
        >
          <ArrowLeft size={18} />
          <span className="font-medium">Back</span>
        </Link>

        {/* Featured Image */}
        {article.featuredImages?.[0] && (
          <div className="mb-10 overflow-hidden rounded-2xl shadow">
            <img
              src={article.featuredImages[0]}
              alt={article.title}
              width={1200}
              height={600}
              className="w-full h-[500px] object-cover"
            />
          </div>
        )}

        {/* Category */}
        {article.pageCategory && (
          <span className="inline-block rounded-full bg-blue-100 px-4 py-1 text-sm font-medium text-blue-700 mb-5">
            {article.pageCategory}
          </span>
        )}

        {/* Title */}
        <h1 className="mb-6 text-4xl md:text-5xl font-bold leading-tight text-black">
          {article.title}
        </h1>

        {/* Meta */}
        <div className="mb-8 flex flex-wrap items-center gap-6 border-b border-gray-200 pb-6 text-gray-600">

          {article.createdAt && (
            <div className="flex items-center gap-2">
              <Calendar size={17} />
              {formatDate(article.createdAt)}
            </div>
          )}

          <div className="flex items-center gap-2">
            <Eye size={17} />
            {article.views || 0} Views
          </div>

          {article.city?.cityName && (
            <div className="flex items-center gap-2">
              <MapPin size={17} />
              {article.city.cityName}
            </div>
          )}

        </div>

        {/* Excerpt */}
        {article.excerpt && (
          <div className="mb-10 rounded-xl border-l-4 border-blue-500 bg-gray-50 p-6">
            <p className="text-lg italic text-gray-700">
              {article.excerpt}
            </p>
          </div>
        )}

        {/* Article */}
        <article
          className="
            prose
            prose-lg
            max-w-none
            prose-headings:text-black
            prose-p:text-gray-700
            prose-strong:text-black
            prose-a:text-blue-600
            prose-li:text-gray-700
            prose-blockquote:text-gray-700
            prose-img:rounded-xl
          "
          dangerouslySetInnerHTML={{
            __html: article.articleContent || "",
          }}
        />

        {/* Tags */}
        {article.tags?.length > 0 && (
          <div className="mt-12 border-t border-gray-200 pt-8">

            <div className="mb-4 flex items-center gap-2">
              <Tag size={18} className="text-gray-600" />
              <h2 className="text-lg font-semibold text-black">
                Tags
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700 hover:bg-blue-100 transition"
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