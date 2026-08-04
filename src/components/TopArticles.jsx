'use client';

import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

import {
  apiGetPublicArticles,
  apiAddArticleView,
} from '../helper/api';

import { useCity } from '../context/CityContext';
import { useRouter, usePathname } from 'next/navigation';
import { optimizedImageUrl } from '../utils/optimizedImage';

const getShortText = (text = '', limit = 120) => {
  const plain = text.replace(/<[^>]+>/g, '');

  return plain.length > limit
    ? plain.substring(0, limit) + '...'
    : plain;
};

export default function TopArticles({ serviceName }) {
  const router = useRouter();
  const pathname = usePathname();
  const { selectedCity } = useCity();

  const [articles, setArticles] = useState([]);
  const [pageType, setPageType] = useState('');

  // Ref attached to outer scroll container
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    if (pathname === '/' || pathname === '/home') {
      setPageType('home');
    } else {
      setPageType('service');
    }
  }, [pathname]);

  useEffect(() => {
    if (!pageType) return;

    fetchArticles();
  }, [pageType, selectedCity]);

  const fetchArticles = async () => {
    try {
      const params = {
        pageCategory: pageType,
        limit: 30,
      };

      if (selectedCity?._id) {
        params.city = selectedCity._id;
      }

      const res = await apiGetPublicArticles(params);

      if (!res.data.success) {
        setArticles([]);
        return;
      }

      const sorted = [...(res.data.articles || [])].sort(
        (a, b) =>
          new Date(b.createdAt) -
          new Date(a.createdAt)
      );

      setArticles(sorted);
    } catch (err) {
      console.error(err);
      setArticles([]);
    }
  };

  const handleOpenArticle = (article) => {
    apiAddArticleView(article._id).catch(console.error);
    router.push(`/article/${article._id}`);
  };

  // Scroll manually left or right without interrupting CSS rotation
  const handleScrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -380,
        behavior: 'smooth',
      });
    }
  };

  const handleScrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 380,
        behavior: 'smooth',
      });
    }
  };

  if (!articles.length) return null;

  const title =
    pageType === 'home'
      ? 'Planning Tips, Inspiration & Expert Guides'
      : `Articles About ${serviceName}`;

  // Double the list to ensure a seamless infinite loop frame transition
  const displayArticles = [...articles, ...articles];

  // Dynamically scale animation duration based on item count
  const animationDuration = `${Math.max(articles.length * 5, 20)}s`;

  return (
    <section className="bg-white py-10">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          display: flex;
          width: max-content;
          animation: marquee ${animationDuration} linear infinite;
        }
        /* Hide scrollbars for dynamic manual scrolling */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8">
        <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-left sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </div>

      {/* Main Wrapper Container for Positioning Edge Shadow Masks */}
      <div className="relative w-full overflow-hidden">
        {/* Soft Animated Fade Edge Overlay - Left (Reduced width by 10%) */}
        <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-[4.5rem] sm:w-[7.2rem] bg-gradient-to-r from-white via-white/80 to-transparent" />
        
        {/* Soft Animated Fade Edge Overlay - Right (Reduced width by 10%) */}
        <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-[4.5rem] sm:w-[7.2rem] bg-gradient-to-l from-white via-white/80 to-transparent" />

        {/* Outer Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="w-full overflow-x-auto no-scrollbar"
        >
          {/* Continuous Rotating Marquee */}
          <div className="animate-infinite-scroll hover:[animation-play-state:paused]">
            {displayArticles.map((article, index) => (
              <div
                key={`${article._id}-${index}`}
                className="w-[300px] sm:w-[380px] flex-shrink-0 px-3"
              >
                <div
                  onClick={() => handleOpenArticle(article)}
                  className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                    <img
                      src={optimizedImageUrl(
                        article.featuredImages?.[0] ||
                          'https://via.placeholder.com/800x500?text=No+Image',
                        800
                      )}
                      alt={article.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <span className="mb-4 inline-flex w-fit rounded-md border border-gray-300 bg-gray-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-gray-700">
                      {article.pageCategory || 'ARTICLE'}
                    </span>

                    <h3 className="line-clamp-2 text-2xl font-bold text-gray-900">
                      {article.title}
                    </h3>

                    <p className="mt-3 flex-1 line-clamp-3 text-gray-600">
                      {getShortText(
                        article.excerpt || article.articleContent,
                        120
                      )}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-200 px-6 py-5">
                    <div>
                      <p className="font-semibold text-gray-900">
                        {article.author || 'Phozt'}
                      </p>

                      <p className="text-sm text-gray-500">
                        {new Date(article.createdAt).toLocaleDateString(
                          'en-US',
                          {
                            month: 'short',
                            day: '2-digit',
                            year: 'numeric',
                          }
                        )}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 font-semibold text-gray-900 group-hover:text-blue-600">
                      Read Article
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={handleScrollLeft}
          aria-label="Previous articles"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-sm transition-all hover:border-gray-400 hover:bg-gray-100 hover:text-gray-900 active:scale-95"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleScrollRight}
          aria-label="Next articles"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-sm transition-all hover:border-gray-400 hover:bg-gray-100 hover:text-gray-900 active:scale-95"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}