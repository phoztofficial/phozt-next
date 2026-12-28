'use client';
import { resolveImageUrl } from "../helper/imageUrl";

import React, { useEffect, useState, useMemo, useCallback } from 'react';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

import { apiGetPublicArticles, apiAddArticleView } from '../helper/api';
import { useCity } from '../context/CityContext';
import { optimizedImageUrl } from '../utils/optimizedImage';

// Efficient string sanitizer for rich text previews
const getShortText = (text = '', limit = 120) => {
  if (!text) return '';
  const plain = text.replace(/<[^>]+>/g, '');
  return plain.length > limit ? `${plain.substring(0, limit)}...` : plain;
};

export default function TopArticles({
  serviceName = 'Service',
  title: customTitle,
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { selectedCity } = useCity();

  const [articles, setArticles] = useState([]);

  // Compute page category directly based on pathname
  const pageType = useMemo(() => {
    return pathname === '/' || pathname === '/home' ? 'home' : 'service';
  }, [pathname]);

  const fetchArticles = useCallback(async () => {
    try {
      const params = {
        pageCategory: pageType,
        limit: 30,
      };

      if (selectedCity?._id) {
        params.city = selectedCity._id;
      }

      const res = await apiGetPublicArticles(params);

      if (!res?.data?.success) {
        setArticles([]);
        return;
      }

      const rawArticles = res.data.articles || [];
      const sorted = [...rawArticles].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      setArticles(sorted);
    } catch (err) {
      console.error('Failed to fetch top articles:', err);
      setArticles([]);
    }
  }, [pageType, selectedCity?._id]);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  const handleOpenArticle = useCallback(
    (articleId) => {
      // Non-blocking fire-and-forget view count tracking
      apiAddArticleView(articleId).catch((err) =>
        console.error('Error logging article view:', err)
      );
      router.push(`/article/${articleId}`);
    },
    [router]
  );

const title = "Planning Tips, Inspiration & Expert Guides";
  // Precompute image URL, formatted date, and excerpt once per `articles`
  // change instead of recalculating them inline on every render of the list.
  const displayArticles = useMemo(() => {
    return articles.map((article) => ({
      ...article,
      imageUrl: optimizedImageUrl(
        article.featuredImages?.[0] || 'https://via.placeholder.com/800x500?text=No+Image',
        800
      ),
      formattedDate: new Date(article.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      }),
      shortExcerpt: getShortText(article.excerpt || article.articleContent, 120),
    }));
  }, [articles]);

  if (!displayArticles.length) return null;

  return (
    <section className="bg-white py-6 sm:py-10">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-4 sm:mb-8">

  <h2 className="text-center text-xl font-bold text-gray-900 sm:text-left sm:text-4xl lg:text-5xl">
    {title}
  </h2>
</div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 mt-20">
          {displayArticles.map((article) => (
            <article key={article._id} className="flex h-full">
              <div
                role="button"
                tabIndex={0}
                onClick={() => handleOpenArticle(article._id)}
                onKeyDown={(e) => e.key === 'Enter' && handleOpenArticle(article._id)}
                aria-label={`Read article: ${article.title}`}
                className="group flex flex-1 cursor-pointer flex-col overflow-hidden rounded-lg sm:rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                  <Image
                    src={resolveImageUrl(article.imageUrl)}
                    alt={article.title || 'Article image'}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-1 flex-col p-3.5 sm:p-6">
                  <span className="mb-2 sm:mb-4 inline-flex w-fit rounded-md border border-gray-300 bg-gray-50 px-2 sm:px-3 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wide text-gray-700">
                    {article.pageCategory || 'ARTICLE'}
                  </span>

                  <h3 className="line-clamp-2 text-base sm:text-2xl font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                    {article.title}
                  </h3>

                  <p className="mt-1.5 sm:mt-3 flex-1 line-clamp-2 sm:line-clamp-3 text-xs sm:text-base text-gray-600">
                    {article.shortExcerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 px-3.5 sm:px-6 py-3 sm:py-5">
                  <div>
                    <p className="text-xs sm:text-base font-semibold text-gray-900">
                      {article.author || 'Phozt'}
                    </p>
                    <p className="text-[10px] sm:text-sm text-gray-500">{article.formattedDate}</p>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-base font-semibold text-gray-900 transition-colors group-hover:text-blue-600">
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}