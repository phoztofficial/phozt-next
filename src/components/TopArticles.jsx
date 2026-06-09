'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { apiGetAllArticles, apiAddArticleView } from '../helper/api';
import { useCity } from '../context/CityContext';
import { usePathname, useRouter } from 'next/navigation';
import { optimizedImageUrl } from '../utils/optimizedImage';

const getShortText = (text, limit = 150) => {
  if (!text) return '';
  const plainText = text.replace(/<[^>]*>/g, '');
  return plainText.length > limit
    ? plainText.substring(0, limit) + '...'
    : plainText;
};

const TopArticles = ({ serviceName, topSearches }) => {
  const { selectedCity } = useCity();
  const pathname = usePathname();
  const router = useRouter();

  const [articles, setArticles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [pageType, setPageType] = useState(null);

  // Determine page type based on URL path
  useEffect(() => {
    const path = pathname;

    // Check if it's the home page
    if (path === '/' || path === '/home') {
      setPageType('home');
    } 
    // Check if it's a service page (any path that's not home and has more than just '/')
    else if (path !== '/' && path.length > 1) {
      // This assumes any non-home page is a service page
      // You can make this more specific if needed
      setPageType('service');
    } else {
      setPageType(null);
    }
  }, [pathname]);

  // RESPONSIVE ITEMS COUNT
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) setItemsPerView(1);
      else if (window.innerWidth < 1024) setItemsPerView(2);
      else setItemsPerView(3);
    };

    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

   const fetchArticles = async () => {
    try {
      const res = await apiGetAllArticles();

      console.log('Fetched articles:', res.data.articles);

      let filteredArticles = (res.data.articles || []).filter(
        (article) =>
          article.status === 'published' &&
          article.city &&
          article.city._id === selectedCity._id
      );

      // Apply page category filter based on page type
      if (pageType === 'home') {
        filteredArticles = filteredArticles.filter(
          (article) => article.pageCategory === 'home'
        );
      } else if (pageType === 'service') {
        filteredArticles = filteredArticles.filter(
          (article) => article.pageCategory === 'service'
        );
      }

      setArticles(filteredArticles);
    } catch (error) {
      console.error('Fetch articles error:', error);
    }
  };

  // FETCH ARTICLES
  useEffect(() => {
    if (selectedCity?._id) {
      fetchArticles();
      setCurrentIndex(0);
    }
  }, [selectedCity, pageType]);

 

  const handleOpenArticle = (article) => {
    apiAddArticleView(article._id).catch(err => console.error('View error:', err));
    router.push(`/article/${article._id}`);
  };

  const handleNext = () => {
    if (currentIndex + itemsPerView < articles.length) {
      setCurrentIndex((prev) => prev + itemsPerView);
    }
  };

  const handlePrev = () => {
    if (currentIndex - itemsPerView >= 0) {
      setCurrentIndex((prev) => prev - itemsPerView);
    }
  };

  const visibleArticles = articles.slice(
    currentIndex,
    currentIndex + itemsPerView,
  );

  // Don't render if no articles
  if (!articles.length) return null;

  // Dynamic title based on page type
  const getSectionTitle = () => {
    if (pageType === 'home') {
      return serviceName 
        ? `Top ${serviceName} Articles` 
        : 'Top Articles';
    } else if (pageType === 'service') {
      return serviceName 
        ? `Articles About ${serviceName}` 
        : 'Related Articles';
    }
    return serviceName ? `Articles About ${serviceName}` : 'Top Articles';
  };

  return (
        <section className="w-full bg-gradient-to-b from-white to-gray-50 py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          {getSectionTitle()}
        </h2>

        {articles.length > itemsPerView && (
          <div className="flex gap-3">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="p-2 border rounded disabled:opacity-40 hover:bg-gray-100 transition"
              aria-label="Previous articles"
            >
              <ChevronLeft />
            </button>

            <button
              onClick={handleNext}
              disabled={currentIndex + itemsPerView >= articles.length}
              className="p-2 border rounded disabled:opacity-40 hover:bg-gray-100 transition"
              aria-label="Next articles"
            >
              <ChevronRight />
            </button>
          </div>
        )}
      </div>

      {/* ARTICLES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {visibleArticles.map((article) => (
          <div
            key={article._id}
            className="border rounded-md overflow-hidden bg-white hover:shadow-xl transition-all duration-300 cursor-pointer group"
            onClick={() => handleOpenArticle(article)}
          >
            {/* IMAGE */}
            <div className="relative h-52 bg-gray-100 overflow-hidden">
              <img
                src={optimizedImageUrl(
                  article.featuredImages?.[0] ||
                  'https://via.placeholder.com/400x300?text=No+Image',
                  560,
                )}
                alt={article.title}
                loading="lazy"
                decoding="async"
                width="400"
                height="300"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* Optional overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
            </div>

            {/* CONTENT */}
            <div className="p-5">
              <h3 className="font-bold text-lg text-gray-700 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                {article.title}
              </h3>

              <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                {getShortText(article.articleContent || article.excerpt, 150)}
              </p>

              {/* Read More Button with Arrow */}
              <div className="flex items-center text-blue-600 font-medium text-sm group-hover:text-blue-700 transition-colors">
                <span>Read More</span>
                <ArrowRight 
                  size={16} 
                  className="ml-1 group-hover:translate-x-1 transition-transform duration-300" 
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default TopArticles;
