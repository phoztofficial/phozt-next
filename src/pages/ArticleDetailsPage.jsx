import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { apiGetSingleArticle, apiAddArticleView } from '../helper/api';
import { ArrowLeft, Calendar, Eye, Tag } from 'lucide-react';

import HeaderOne from '../components/headerOne';
import HeaderTwo from '../components/headerTwo';
import Footer from '../components/primaryFooter';

export default function ArticleDetailPage() {
  const { articleId } = useParams();
  const router = useRouter();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (articleId) {
      fetchArticle();
    }
  }, [articleId]);

  const fetchArticle = async () => {
    try {
      setLoading(true);
      const response = await apiGetSingleArticle(articleId);
      
      if (response.data.success) {
        setArticle(response.data.article);
        
        // Track view
        try {
          await apiAddArticleView(articleId);
        } catch (viewError) {
          console.error('Error tracking view:', viewError);
        }
      } else {
        setError('Article not found');
      }
    } catch (error) {
      console.error('Error fetching article:', error);
      setError('Failed to load article');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // if (loading) {
  //   return (
  //     <div className="max-w-4xl mx-auto px-4 py-8">
  //       <div className="animate-pulse">
  //         <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
  //         <div className="h-64 bg-gray-200 rounded mb-6"></div>
  //         <div className="space-y-3">
  //           <div className="h-4 bg-gray-200 rounded"></div>
  //           <div className="h-4 bg-gray-200 rounded"></div>
  //           <div className="h-4 bg-gray-200 rounded w-5/6"></div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  if (error || !article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Error</h2>
        <p className="text-gray-600 mb-4">{error || 'Article not found'}</p>
        <button
          onClick={() => router.push('/')}
          className="text-blue-600 hover:text-blue-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (

    <>
    {/* <HeaderOne/> */}
    <HeaderTwo/>
    <div className=" mx-auto p-16">
      {/* Back button */}
      <button
        onClick={() => router.push('/')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft size={20} />
        <span>Back</span>
      </button>

      {/* Featured Image */}
      {article.featuredImages?.[0] && (
        <div className="rounded-lg overflow-hidden mb-8">
          <img
            src={article.featuredImages[0]}
            alt={article.title}
            className="w-full h-[400px] object-cover"
          />
        </div>
      )}

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        {article.title}
      </h1>

      {/* Meta Info */}
      <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <Calendar size={16} />
          <span>{formatDate(article.createdAt)}</span>
        </div>
        
        <div className="flex items-center gap-1">
          <Eye size={16} />
          <span>{article.views || 0} views</span>
        </div>

        {article.city && (
          <div className="flex items-center gap-1">
            <span>📍</span>
            <span>{article.city.cityName}</span>
          </div>
        )}
      </div>

      {/* Category Badge */}
      <div className="mb-6">
        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full">
          {article.pageCategory}
        </span>
      </div>

      {/* Excerpt (if exists) */}
      {article.excerpt && (
        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <p className="text-gray-700 italic">{article.excerpt}</p>
        </div>
      )}

      {/* Article Content */}
      <div 
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: article.articleContent }}
      />

      {/* Tags */}
      {article.tags?.length > 0 && (
        <div className="mt-8 pt-6 border-t">
          <div className="flex items-center gap-2 mb-3">
            <Tag size={18} className="text-gray-500" />
            <h3 className="font-medium">Tags</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
    <Footer/>

    </>
  );
}