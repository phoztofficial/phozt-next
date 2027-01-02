"use client";
import { resolveImageUrl } from "../helper/imageUrl";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { Cormorant_Garamond, Playfair_Display } from "next/font/google";
import {
  ChevronDown,
  ArrowRight,
  Image as ImageIcon,
  Phone,
  Check,
} from "lucide-react";
import dynamic from "next/dynamic";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import SeamlessProcess from "@/components/SeamlessProcess";
import GallerySection from "@/components/GallerySection";

const ReviewsSlider = dynamic(() => import("@/components/ReviewsSlider"), {
  loading: () => (
    <div className="w-full py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-5">
        <div className="h-8 w-64 bg-gray-200 rounded animate-pulse" />
      </div>
    </div>
  ),
});

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"] });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"] });
const heroButtonClass = "flex w-full items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-base font-semibold shadow-md transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7638] motion-reduce:transform-none sm:w-52";
const headingClass = serif.className + " text-3xl font-semibold sm:text-4xl";
const subHeadingClass = serif.className + " text-2xl font-semibold sm:text-3xl";
const richText = "leading-7 text-[#5c4a42]";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://backend.phozt.com";

const CONTACT_NUMBER = "919148721299";

export default function PackageDetailPage({ packageData = {} }) {
  /* ---------- Normalize sub-service data ---------- */

  const data =
    packageData?.data && typeof packageData.data === "object"
      ? packageData.data
      : packageData;

  const basicInfo = data?.basicInfo || {};

  const title =
    basicInfo?.pageTitle ||
    data?.title ||
    data?.subServiceName ||
    data?.name ||
    "Professional Photography For Wedding";

  const description =
    basicInfo?.h1Description ||
    data?.description ||
    data?.subServiceDescription ||
    "";

  const serviceName =
    data?.subServiceName ||
    data?.serviceName ||
    data?.name ||
    title ||
    data?.category ||
    data?.navigationService?.name ||
    data?.parentService?.name ||
    "";

  const subServiceId =
    data?._id ||
    data?.id ||
    data?.subServiceId ||
    data?.subService?._id ||
    data?.subService?.id ||
    null;

  const resolvedServiceName =
    data?.subServiceName ||
    data?.serviceName ||
    data?.name ||
    serviceName ||
    title;

  /* ---------- Admin panel sections ---------- */

  const gallery = data?.gallery || {};
  const pricingPackages = data?.pricingPackages || data?.pricing || {};
  const internalLinks = data?.internalLinks || {};
  const content = data?.content || {};

  /* ---------- Reviews ---------- */

  const rawReviewsSource = useMemo(() => {
    if (Array.isArray(data?.reviews)) return data.reviews;
    if (Array.isArray(data?.detailReviews)) return data.detailReviews;
    if (Array.isArray(data?.reviewSection?.reviews)) return data.reviewSection.reviews;
    if (Array.isArray(data?.reviewsSection?.reviews)) return data.reviewsSection.reviews;
    return [];
  }, [data]);

  /* ---------- Articles ---------- */

  const [fetchedArticles, setFetchedArticles] = useState([]);
  const [articlesLoading, setArticlesLoading] = useState(false);
  const [articlesError, setArticlesError] = useState(false);

  useEffect(() => {
    if (!subServiceId) {
      setFetchedArticles([]);
      return;
    }

    let cancelled = false;

    const fetchArticles = async () => {
      try {
        setArticlesLoading(true);
        setArticlesError(false);

        const response = await fetch(
          `${API_BASE}/articles/by-subservice/${encodeURIComponent(subServiceId)}`,
          { method: "GET", cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error(`Articles request failed: ${response.status}`);
        }

        const json = await response.json();

        const list = Array.isArray(json?.data)
          ? json.data
          : Array.isArray(json?.articles)
          ? json.articles
          : Array.isArray(json)
          ? json
          : [];

        if (!cancelled) setFetchedArticles(list);
      } catch (error) {
        console.error("Failed to load articles for subservice:", error);

        if (!cancelled) {
          setFetchedArticles([]);
          setArticlesError(true);
        }
      } finally {
        if (!cancelled) setArticlesLoading(false);
      }
    };

    fetchArticles();

    return () => {
      cancelled = true;
    };
  }, [subServiceId]);

  const articles = useMemo(() => {
    if (!Array.isArray(fetchedArticles)) return [];

    return fetchedArticles
      .map((article) => {
        if (!article || typeof article !== "object") return null;
        if (article?.status && article.status !== "published") return null;

        const articleId = article?._id || article?.id || null;

        const slugUrl =
          article?.slugUrl || article?.slug || article?.articleSlug || "";

        const rawUrl = article?.url || article?.link || article?.href || "";

        const href =
          rawUrl ||
          (slugUrl
            ? `/articles/${slugUrl}`
            : articleId
            ? `/articles/${articleId}`
            : "");

        const image =
          article?.featuredImages?.[0] ||
          article?.image ||
          article?.imageUrl ||
          article?.thumbnail ||
          article?.featuredImage ||
          "";

        const articleTitle =
          article?.title || article?.articleTitle || article?.name || "";

        const articleDescription =
          article?.excerpt ||
          article?.description ||
          article?.shortDescription ||
          article?.articleDescription ||
          "";

        const author =
          typeof article?.author === "string"
            ? article.author
            : article?.author?.name || article?.author?.fullName || "Phozt";

        const category = article?.pageCategory || article?.category || "ARTICLE";

        const formattedDate = article?.createdAt
          ? new Date(article.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
            })
          : "";

        return {
          ...article,
          _id: articleId,
          title: articleTitle,
          description: articleDescription,
          image,
          href,
          author,
          category,
          formattedDate,
          display: article?.display !== false,
        };
      })
      .filter(Boolean)
      .filter((article) => article.display !== false);
  }, [fetchedArticles]);

  /* ---------- FAQs ---------- */

  const faqs = useMemo(() => {
    if (Array.isArray(data?.faqs)) return data.faqs;
    if (Array.isArray(data?.faqSection?.faqs)) return data.faqSection.faqs;
    if (Array.isArray(data?.faqsSection?.faqs)) return data.faqsSection.faqs;
    return [];
  }, [data]);

  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const visibleFaqs = useMemo(() => {
    return [...faqs]
      .filter((faq) => faq?.display !== false)
      .sort((a, b) => (Number(a?.sortOrder) || 0) - (Number(b?.sortOrder) || 0));
  }, [faqs]);

  /* ---------- Gallery, pricing, links, content ---------- */

  const galleryImages = Array.isArray(gallery?.images) ? gallery.images : [];

  const packages = Array.isArray(pricingPackages?.packages)
    ? pricingPackages.packages
    : Array.isArray(data?.packages)
    ? data.packages
    : [];

  const linkPairs = Array.isArray(internalLinks?.linkPairs)
    ? internalLinks.linkPairs
    : [];

  const validInternalLinks = linkPairs.filter(
    (link) => link?.blockName && link?.linkUrl
  );

  const contentSections = Array.isArray(content?.sections) ? content.sections : [];

  /* ---------- Section titles ---------- */

  const galleryTitle = gallery?.sectionTitle || "";

  const pricingTitle =
    pricingPackages?.sectionTitle || pricingPackages?.title || "";

  const pricingDescription = pricingPackages?.description || "";

  const internalLinksTitle =
    internalLinks?.sectionTitle || internalLinks?.title || "";

  const reviewsTitle =
    data?.reviewsSection?.title ||
    data?.reviewSection?.title ||
    data?.reviewsSectionTitle ||
    "Our Customers Love Us";

  const reviewsDescription =
    data?.reviewsSection?.description ||
    data?.reviewSection?.description ||
    data?.reviewsSectionDescription ||
    "";

  const articlesTitle =
    data?.articlesSection?.title ||
    data?.articleSection?.title ||
    data?.articlesSectionTitle ||
    data?.topArticlesSection?.title ||
    "Articles";

  const faqsTitle =
    data?.faqSection?.title ||
    data?.faqsSectionTitle ||
    "Frequently Asked Questions";

  const contentTitle =
    content?.sectionTitle || content?.title || content?.mainHeading || "";

  return (
    <main className="bg-[#fbf6ee] text-[#221410]">
      {/* Brown background behind the header and breadcrumb */}
      <div className="h-36 bg-[#1c110e] md:h-40" />

      {/* INTRO */}
      <section id="enquiry" className="scroll-mt-28 px-4 pb-16 pt-10">
        <div className="mx-auto max-w-6xl">
          <h1 className={headingClass}>{String(resolvedServiceName).replace(/\s-\s/g, " – ")}</h1>
          {description && (
            <div className={richText + " mt-5"} dangerouslySetInnerHTML={{ __html: description }} />
          )}

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href={`tel:+${CONTACT_NUMBER}`} className={heroButtonClass + " bg-[#221410] text-[#fbf6ee] hover:bg-[#3a241d]"}>
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call Now
            </a>
          </div>
        </div>
      </section>

      <GallerySection sectionTitle={galleryTitle} images={galleryImages} />
      <SeamlessProcess serviceType={serviceName} />

      {/* PRICING */}
      {(pricingTitle || pricingDescription || packages.length > 0) && (
        <section className="bg-[#f0e6d2] px-4 py-16">
          <div className="mx-auto max-w-6xl">
            {pricingTitle && <h2 className={headingClass + " text-center"}>{pricingTitle}</h2>}
            {pricingDescription && (
              <div className="mx-auto mt-4 max-w-3xl text-center leading-7 text-[#6f5f56]" dangerouslySetInnerHTML={{ __html: pricingDescription }} />
            )}

            <div className="mt-12 flex flex-wrap items-start justify-center gap-6">
              {packages.map((pkg, index) => {
                const rowValue = (label) =>
                  pkg?.rows?.find((row) => row?.label === label)?.values?.filter(Boolean).join("\n") || "";
                // Remove a typed "From" or "₹" so they are not shown twice
                const price = String(pkg?.priceRange || pkg?.price || rowValue("Price"))
                  .replace(/^\s*(from|starting\s+(at|from))\b\s*:?/i, "")
                  .replace(/^\s*(₹|rs\.?|inr)/i, "")
                  .trim();
                const duration = rowValue("Duration");
                const deliverables = rowValue("Deliverables")
                  .split("\n")
                  .map((item) => item.trim())
                  .filter(Boolean);
                const popular = [pkg?.popular, pkg?.isPopular, pkg?.mostPopular, pkg?.isMostPopular]
                  .some((value) => value === true || value === "true");

                return (
                  <div key={pkg?._id || index} className={"relative flex w-full min-w-0 flex-col rounded-3xl border bg-white p-7 text-[#221b17] sm:p-8 md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] " + (popular ? "border-[#b37408] ring-4 ring-[#b37408]/15 lg:-mt-2.5" : "border-[#eadccb]")}>
                    {popular && (
                      <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#b37408] px-5 py-1.5 text-xs font-semibold uppercase tracking-widest text-white">
                        Most Popular
                      </span>
                    )}

                    <h3 className={playfair.className + " text-2xl font-semibold"}>
                      {pkg?.title || pkg?.name || "Package " + (index + 1)}
                    </h3>
                    {pkg?.subtitle && <p className="mt-1 text-[#6f5f56]">{pkg.subtitle}</p>}

                    {price && (
                      <p className="mt-8 flex flex-wrap items-baseline gap-2">
                        <span className="text-sm font-medium uppercase tracking-wider text-[#6f5f56]">From</span>
                        <span className={playfair.className + " text-4xl font-bold"}>₹{price}</span>
                      </p>
                    )}
                    {duration && <p className="mt-3 text-[#6f5f56]">{duration}</p>}

                    <ul className="mb-8 mt-6 space-y-3.5 border-t border-dashed border-[#eadccb] pt-6">
                      {deliverables.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f3e1c8] text-[#b37408]">
                            <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto">
                      <a href={`tel:+${CONTACT_NUMBER}`} className={"block rounded-full border py-3.5 text-center font-semibold transition " + (popular ? "border-[#221b17] bg-[#221b17] text-white hover:bg-[#3a2f29]" : "border-[#eadccb] hover:border-[#221b17]")}>
                        Check Date
                      </a>
                      <p className="mt-4 text-center text-sm text-[#6f5f56]">Dates subject to availability</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* INTERNAL LINKS */}
      {validInternalLinks.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className={headingClass}>{internalLinksTitle || "People Also Search For"}</h2>
          <div className="mt-8 flex flex-col items-start gap-3">
            {validInternalLinks.map((link, index) => (
              <Link key={link?._id || index} href={link.linkUrl} className="rounded-full border border-[#9a7638]/50 px-5 py-2.5 text-sm font-medium transition hover:bg-[#221410] hover:text-[#fbf6ee]">
                {link.blockName}
              </Link>
            ))}
          </div>
        </section>
      )}

      <ReviewsSlider reviews={rawReviewsSource} pageLocation="subservice" sectionTitle={reviewsTitle} sectionDescription={reviewsDescription} />

      {/* ARTICLES */}
      {articlesLoading && <p className="py-10 text-center text-[#5c4a42]">Loading articles...</p>}
      {!articlesLoading && !articlesError && articles.length > 0 && (
        <section className="px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className={headingClass + " text-center"}>{articlesTitle}</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => {
                const card = (
                  <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-white">
                    <div className="flex aspect-[16/10] items-center justify-center bg-[#efe6d8] text-[#9a7638]">
                      {article.image ? (
                        <img src={resolveImageUrl(article.image)} alt={article.title || "Article image"} loading="lazy" className="h-full w-full object-cover" />
                      ) : (
                        <ImageIcon className="h-8 w-8" strokeWidth={1.5} />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-semibold text-[#9a7638]">{article.category}</p>
                      <h3 className={serif.className + " mt-2 line-clamp-2 text-2xl font-semibold"}>{article.title}</h3>
                      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-[#5c4a42]">{article.description}</p>
                      <div className="mt-5 flex items-end justify-between gap-3 text-xs text-[#5c4a42]">
                        <p>{article.author}<br />{article.formattedDate}</p>
                        <span className="flex items-center gap-1.5 font-semibold text-[#221410]">
                          Read Article <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                );

                return (
                  <article key={article._id || article.href || article.title} className="h-full">
                    {article.href ? <Link href={article.href} className="block h-full">{card}</Link> : card}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* FAQS */}
      {visibleFaqs.length > 0 && (
        <section className="bg-[#100D0B] px-4 py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className={headingClass + " mb-10 text-center text-[#F3E6D0]"}>{faqsTitle}</h2>
            {visibleFaqs.map((faq, index) => {
              const question = faq?.question || faq?.faqQuestion || faq?.q || faq?.title || "";
              const answer = faq?.answer || faq?.faqAnswer || faq?.a || faq?.description || faq?.content || "";
              if (!question) return null;
              const isOpen = openFaqIndex === index;

              return (
                <div key={faq?._id || faq?.id || index} className="border-b border-[#D2AC73]/30">
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpenFaqIndex(isOpen ? null : index)} className="flex w-full items-center justify-between gap-4 py-5 text-left font-medium text-[#F3E6D0]">
                    {question}
                    <ChevronDown className={"h-5 w-5 shrink-0 text-[#D2AC73] transition-transform " + (isOpen ? "rotate-180" : "")} />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm leading-7 text-[#A89A86]" dangerouslySetInnerHTML={{ __html: answer }} />
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* CONTENT */}
      {(content?.mainHeading || content?.mainTitle || content?.mainDescription || content?.subDescription || contentSections.length > 0) && (
        <section className="mx-auto max-w-4xl px-4 py-16">
          {contentTitle && <h2 className={headingClass}>{contentTitle}</h2>}
          {content?.mainTitle && <h3 className={subHeadingClass + " mt-8"}>{content.mainTitle}</h3>}
          {content?.mainDescription && (
            <div className={richText + " mt-4"} dangerouslySetInnerHTML={{ __html: content.mainDescription }} />
          )}
          {content?.subDescription && (
            <div className={richText + " mt-4"} dangerouslySetInnerHTML={{ __html: content.subDescription }} />
          )}

          {contentSections.map((section, index) => (
            <article key={section?._id || index} className="mt-10 border-t border-[#9a7638]/30 pt-8">
              {section?.heading && <h3 className={subHeadingClass}>{section.heading}</h3>}
              {section?.paragraph && (
                <div className={richText + " mt-4"} dangerouslySetInnerHTML={{ __html: section.paragraph }} />
              )}
              {section?.description && (
                <div className={richText + " mt-4"} dangerouslySetInnerHTML={{ __html: section.description }} />
              )}
              {section?.points?.length > 0 && (
                <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-[#5c4a42] marker:text-[#9a7638]">
                  {section.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              )}
              {section?.image && (
                <img src={resolveImageUrl(section.image)} alt={section?.heading || title} className="mt-6 max-h-[500px] w-full rounded-2xl object-cover" />
              )}
            </article>
          ))}
        </section>
      )}

      <ToastContainer position="top-right" autoClose={3000} newestOnTop theme="light" />
    </main>
  );
}