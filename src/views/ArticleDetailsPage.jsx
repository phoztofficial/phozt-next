'use client';
import { resolveImageUrl } from "../helper/imageUrl";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  Eye,
  Tag,
  MapPin,
} from 'lucide-react';

import {
  apiGetSingleArticle,
  apiAddArticleView,
} from '../helper/api';

// NOTE: adjust this path if optimizedImageUrl lives elsewhere in your project
import { optimizedImageUrl } from '../helper/imageUtils';

const formatDate = (dateString) => {
  if (!dateString) return '';

  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export default function ArticleDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const articleId = params?.articleId;

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (articleId) {
      fetchArticle();
    }
  }, [articleId]);

  const fetchArticle = async () => {
    try {
      setLoading(true);

      const res = await apiGetSingleArticle(articleId);

      if (res.data.success) {
        setArticle(res.data.article);

        try {
          await apiAddArticleView(articleId);
        } catch (err) {
          console.error(err);
        }
      } else {
        setError('Article not found');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to load article');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-16">
          <div className="animate-pulse space-y-4 sm:space-y-6">
            <div className="h-6 sm:h-8 w-3/4 rounded bg-gray-200"></div>

            <div className="h-[220px] sm:h-[420px] rounded-xl bg-gray-200"></div>

            <div className="space-y-3">
              <div className="h-4 rounded bg-gray-200"></div>
              <div className="h-4 rounded bg-gray-200"></div>
              <div className="h-4 w-5/6 rounded bg-gray-200"></div>
              <div className="h-4 w-2/3 rounded bg-gray-200"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">

          <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-4">
            {error || 'Article not found'}
          </h2>

          <button
            onClick={() => router.back()}
            className="bg-white hover:bg-blue-700 text-black px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg transition"
          >
            Go Back
          </button>

        </div>
      </div>
    );
  }

return (
  <div className="min-h-screen w-full bg-white text-black">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 bg-white">

      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-black hover:text-blue-600 mb-5 sm:mb-8 transition"
      >
        <ArrowLeft size={18} className="sm:hidden" />
        <ArrowLeft size={20} className="hidden sm:block" />
        <span className="font-medium text-sm sm:text-base">Back</span>
      </button>

      {/* Featured Image */}
      {article.featuredImages?.length > 0 && (
        <div className="overflow-hidden rounded-xl sm:rounded-2xl shadow-lg mb-6 sm:mb-10">
          <img
            src={resolveImageUrl(optimizedImageUrl(article.featuredImages[0], 900))}
            srcSet={`
              ${optimizedImageUrl(article.featuredImages[0], 500)} 500w,
              ${optimizedImageUrl(article.featuredImages[0], 900)} 900w,
              ${optimizedImageUrl(article.featuredImages[0], 1600)} 1600w
            `}
            sizes="(max-width: 640px) 100vw, 1024px"
            alt={article.title}
            className="w-full h-[220px] sm:h-[500px] object-cover"
          />
        </div>
      )}

      {/* Category */}
      <span className="inline-block bg-blue-100 text-blue-700 text-xs sm:text-sm font-medium px-3 sm:px-4 py-1 rounded-full mb-3 sm:mb-5">
        {article.pageCategory}
      </span>

      {/* Title */}
      <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-black mb-4 sm:mb-6 leading-tight">
        {article.title}
      </h1>

      {/* Meta */}
      <div className="flex flex-wrap gap-3 sm:gap-6 text-gray-700 text-xs sm:text-sm border-b border-gray-200 pb-4 sm:pb-6 mb-5 sm:mb-8">

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Calendar size={14} className="sm:hidden" />
          <Calendar size={17} className="hidden sm:block" />
          {formatDate(article.createdAt)}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Eye size={14} className="sm:hidden" />
          <Eye size={17} className="hidden sm:block" />
          {article.views || 0} Views
        </div>

        {article.city && (
          <div className="flex items-center gap-1.5 sm:gap-2">
            <MapPin size={14} className="sm:hidden" />
            <MapPin size={17} className="hidden sm:block" />
            {article.city.cityName}
          </div>
        )}

      </div>

      {/* Excerpt */}
      {article.excerpt && (
        <div className="bg-gray-100 border-l-4 border-blue-600 rounded-lg p-4 sm:p-6 mb-6 sm:mb-10">
          <p className="text-sm sm:text-lg italic text-black">
            {article.excerpt}
          </p>
        </div>
      )}

      {/* Article Content */}
      <div
        className="prose prose-sm sm:prose-lg max-w-none !text-black prose-headings:!text-black prose-p:!text-black prose-strong:!text-black prose-li:!text-black prose-a:text-blue-600 prose-img:rounded-lg sm:prose-img:rounded-xl [&_img]:!w-full [&_img]:!h-auto [&_table]:!block [&_table]:!overflow-x-auto [&_iframe]:!max-w-full"
        dangerouslySetInnerHTML={{
          __html: article.articleContent,
        }}
      />

      {/* Tags */}
      {article.tags?.length > 0 && (
        <div className="border-t border-gray-200 mt-8 sm:mt-14 pt-6 sm:pt-8">

          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <Tag size={16} className="text-black sm:hidden" />
            <Tag size={18} className="text-black hidden sm:block" />
            <h3 className="font-semibold text-base sm:text-lg text-black">
              Tags
            </h3>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-3">
            {article.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-gray-200 text-black px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>

        </div>
      )}

    </div>
  </div>
);
}