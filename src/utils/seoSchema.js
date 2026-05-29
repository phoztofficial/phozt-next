export const getVisibleFaqs = (faqs = []) =>
  Array.isArray(faqs)
    ? faqs
        .filter((faq) => faq?.display !== false && faq?.question && faq?.answer)
        .sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0))
    : [];

export const buildFaqSchema = (faqs = []) => {
  const visibleFaqs = getVisibleFaqs(faqs);
  if (visibleFaqs.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: visibleFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
};

const getReviewStats = (reviews = []) => {
  const visibleReviews = Array.isArray(reviews)
    ? reviews.filter((review) => review?.display !== false && Number(review?.rating) > 0)
    : [];

  if (visibleReviews.length === 0) {
    return {
      ratingValue: null,
      reviewCount: null,
    };
  }

  const total = visibleReviews.reduce((sum, review) => sum + Number(review.rating), 0);

  return {
    ratingValue: Number((total / visibleReviews.length).toFixed(1)),
    reviewCount: visibleReviews.length,
  };
};

export const buildRatingSchema = ({
  ratingSchema = {},
  reviews = [],
  pageTitle = '',
  description = '',
  url = '',
  defaultType = 'Service',
}) => {
  if (ratingSchema?.enabled === false) return null;

  const reviewStats = getReviewStats(reviews);
  const ratingValue = Number(ratingSchema?.ratingValue) || reviewStats.ratingValue;
  const reviewCount = Number(ratingSchema?.reviewCount) || reviewStats.reviewCount;

  if (!ratingValue || !reviewCount) return null;

  return {
    '@context': 'https://schema.org',
    '@type': ratingSchema?.schemaType || defaultType,
    name: ratingSchema?.itemName || pageTitle,
    description: ratingSchema?.description || description,
    url,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue,
      reviewCount,
      bestRating: Number(ratingSchema?.bestRating) || 5,
      worstRating: Number(ratingSchema?.worstRating) || 1,
    },
  };
};
