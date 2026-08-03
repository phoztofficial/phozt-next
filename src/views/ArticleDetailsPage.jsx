'use client';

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
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="animate-pulse space-y-6">
            <div className="h-8 w-3/4 rounded bg-gray-200"></div>

            <div className="h-[420px] rounded-xl bg-gray-200"></div>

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
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">

          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {error || 'Article not found'}
          </h2>

          <button
            onClick={() => router.back()}
            className="bg-white hover:bg-blue-700 text-black px-6 py-3 rounded-lg transition"
          >
            Go Back
          </button>

        </div>
      </div>
    );
  }

return (
  <div className="min-h-screen w-full bg-white text-black">
    <div className="max-w-5xl mx-auto px-6 lg:px-8 py-12 bg-white">

      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-black hover:text-blue-600 mb-8 transition"
      >
        <ArrowLeft size={20} />
        <span className="font-medium">Back</span>
      </button>

      {/* Featured Image */}
      {article.featuredImages?.length > 0 && (
        <div className="overflow-hidden rounded-2xl shadow-lg mb-10">
          <img
            src={article.featuredImages[0]}
            alt={article.title}
            className="w-full h-[500px] object-cover"
          />
        </div>
      )}

      {/* Category */}
      <span className="inline-block bg-blue-100 text-blue-700 text-sm font-medium px-4 py-1 rounded-full mb-5">
        {article.pageCategory}
      </span>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-black mb-6 leading-tight">
        {article.title}
      </h1>

      {/* Meta */}
      <div className="flex flex-wrap gap-6 text-gray-700 text-sm border-b border-gray-200 pb-6 mb-8">

        <div className="flex items-center gap-2">
          <Calendar size={17} />
          {formatDate(article.createdAt)}
        </div>

        <div className="flex items-center gap-2">
          <Eye size={17} />
          {article.views || 0} Views
        </div>

        {article.city && (
          <div className="flex items-center gap-2">
            <MapPin size={17} />
            {article.city.cityName}
          </div>
        )}

      </div>

      {/* Excerpt */}
      {article.excerpt && (
        <div className="bg-gray-100 border-l-4 border-blue-600 rounded-lg p-6 mb-10">
          <p className="text-lg italic text-black">
            {article.excerpt}
          </p>
        </div>
      )}

      {/* Article Content */}
      <div
        className="prose prose-lg max-w-none !text-black prose-headings:!text-black prose-p:!text-black prose-strong:!text-black prose-li:!text-black prose-a:text-blue-600"
        dangerouslySetInnerHTML={{
          __html: article.articleContent,
        }}
      />

      {/* Tags */}
      {article.tags?.length > 0 && (
        <div className="border-t border-gray-200 mt-14 pt-8">

          <div className="flex items-center gap-2 mb-4">
            <Tag size={18} className="text-black" />
            <h3 className="font-semibold text-lg text-black">
              Tags
            </h3>
          </div>

          <div className="flex flex-wrap gap-3">
            {article.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-gray-200 text-black px-4 py-2 rounded-full text-sm"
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