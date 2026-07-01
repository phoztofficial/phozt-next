export const getVisibleFaqs = (faqs = []) =>
  Array.isArray(faqs)
    ? faqs
        .filter(
          (faq) =>
            faq?.display !== false &&
            faq?.question &&
            faq?.answer
        )
        .sort(
          (a, b) =>
            (Number(a.sortOrder) || 0) -
            (Number(b.sortOrder) || 0)
        )
    : [];

export const buildFaqSchema = (faqs = []) => {
  const visibleFaqs = getVisibleFaqs(faqs);

  if (!visibleFaqs.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: visibleFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
};

const getVisibleReviews = (reviews = []) =>
  Array.isArray(reviews)
    ? reviews.filter(
        (review) =>
          review?.display !== false &&
          Number(review?.rating) > 0
      )
    : [];

const getReviewStats = (reviews = []) => {
  const visibleReviews = getVisibleReviews(reviews);

  if (!visibleReviews.length) {
    return {
      ratingValue: null,
      reviewCount: null,
    };
  }

  const total = visibleReviews.reduce(
    (sum, review) => sum + Number(review.rating),
    0
  );

  return {
    ratingValue: Number(
      (total / visibleReviews.length).toFixed(1)
    ),
    reviewCount: visibleReviews.length,
  };
};

export const buildRatingSchema = ({
  ratingSchema = {},
  reviews = [],
  pageTitle = "",
  description = "",
  url = "",
  image = "",
  businessName = "Phozt",
  phone = "",
  priceRange = "₹₹",
  areaServed = "India",
}) => {
  if (ratingSchema?.enabled === false) return null;

  const reviewStats = getReviewStats(reviews);

  const ratingValue =
    Number(ratingSchema?.ratingValue) ||
    reviewStats.ratingValue;

  const reviewCount =
    Number(ratingSchema?.reviewCount) ||
    reviewStats.reviewCount;

  if (!ratingValue || !reviewCount) return null;

  const rawSchemaType = ratingSchema?.schemaType || "ProfessionalService";

const schemaType =
  rawSchemaType === "Service" ? "ProfessionalService" : rawSchemaType;

  const schema = {
    "@context": "https://schema.org",
    "@type": schemaType,

    name: ratingSchema?.itemName || pageTitle || businessName,
    description: ratingSchema?.description || description,
    url,

    image: ratingSchema?.image || image || undefined,
    telephone: ratingSchema?.phone || phone || undefined,
    priceRange: ratingSchema?.priceRange || priceRange,

    areaServed: {
      "@type": "Place",
      name: ratingSchema?.areaServed || areaServed,
    },

    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue,
      reviewCount,
      bestRating: Number(ratingSchema?.bestRating) || 5,
      worstRating: Number(ratingSchema?.worstRating) || 1,
    },
  };

  const visibleReviews = getVisibleReviews(reviews);

 const validReviews = visibleReviews.filter(
  (review) =>
    Number(review?.rating) > 0 &&
    (review?.comment || review?.review)
);

if (validReviews.length) {
  schema.review = validReviews.map((review) => ({
    "@type": "Review",
    author: {
      "@type": "Person",
      name: review?.name || "Customer",
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: Number(review.rating),
      bestRating: 5,
      worstRating: 1,
    },
    reviewBody: review.comment || review.review,
  }));
}

  Object.keys(schema).forEach((key) => {
    if (
      schema[key] === undefined ||
      schema[key] === null ||
      schema[key] === ""
    ) {
      delete schema[key];
    }
  });

  return schema;
};