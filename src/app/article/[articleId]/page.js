import { createMetadata, fetchArticle } from "@/lib/seo";
import { Calendar, Eye, Tag } from "lucide-react";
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
    <>
      <main className="mx-auto max-w-6xl px-4 py-10 md:py-16">
        <Link href="/" className="mb-6 inline-flex text-sm font-medium text-gray-600 hover:text-gray-900">
          Back
        </Link>

        {article.featuredImages?.[0] && (
          <div className="mb-8 overflow-hidden rounded-lg">
            <img
              src={article.featuredImages[0]}
              alt={article.title}
              width="1200"
              height="500"
              className="h-[280px] w-full object-cover md:h-[440px]"
            />
          </div>
        )}

        <h1 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">{article.title}</h1>

        <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-gray-600">
          {article.createdAt && (
            <span className="flex items-center gap-1">
              <Calendar size={16} />
              {formatDate(article.createdAt)}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Eye size={16} />
            {article.views || 0} views
          </span>
          {article.city?.cityName && <span>{article.city.cityName}</span>}
        </div>

        {article.pageCategory && (
          <div className="mb-6">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800">
              {article.pageCategory}
            </span>
          </div>
        )}

        {article.excerpt && (
          <p className="mb-6 rounded-lg bg-gray-50 p-4 text-gray-700">{article.excerpt}</p>
        )}

        <article
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: article.articleContent || "" }}
        />

        {article.tags?.length > 0 && (
          <div className="mt-8 border-t pt-6">
            <div className="mb-3 flex items-center gap-2">
              <Tag size={18} className="text-gray-500" />
              <h2 className="font-medium">Tags</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </main>
    </>
  );
}
