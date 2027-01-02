// [FRONTEND] Run from the phozt-next folder:  node restyle-subservice.cjs
const fs = require("fs");

const PAGE = "src/components/PackageDetailPage.jsx";
const CRUMBS = "src/components/Breadcrumbs.jsx";
const HEADER = "src/components/headerTwo.jsx";

const RENDER = String.raw`  return (
    <main className="bg-[#fbf6ee] text-[#221410]">
      {/* HERO */}
      <section className="relative flex min-h-[560px] flex-col items-center justify-center overflow-hidden bg-[#100D0B] px-4 pb-16 pt-40 text-center text-white md:min-h-[100svh]">
        {basicInfo?.bannerImage && (
          <img src={resolveImageUrl(basicInfo.bannerImage)} alt={title} className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-black/45" />
        <div className={serif.className + " relative flex max-w-5xl flex-col items-center"}>
          <h1 className="text-3xl uppercase leading-tight tracking-[0.12em] sm:text-4xl md:tracking-[0.16em] lg:text-6xl">
            {heroHeadline}
          </h1>
          <a href="#enquiry" className="mt-8 rounded-full bg-[#fbf6ee] px-8 py-3 font-sans text-sm font-semibold text-[#221410] transition hover:bg-white">
            Get a callback
          </a>
        </div>
      </section>

      {/* INTRO + ENQUIRY FORM */}
      <section id="enquiry" className="scroll-mt-28 px-4 py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_400px]">
          <div>
            <h2 className={headingClass}>{resolvedServiceName}</h2>
            {description && (
              <div className={richText + " mt-5"} dangerouslySetInnerHTML={{ __html: description }} />
            )}
          </div>

          <div className="w-full rounded-2xl bg-white p-6 ring-1 ring-[#9a7638]/30 sm:p-8">
            <p className={serif.className + " mb-6 text-2xl font-semibold"}>Get a call back in 5 minutes</p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input type="text" name="name" aria-label="Your Name" placeholder="Your Name" value={form.name} onChange={handleChange} required disabled={formLoading} className={underlineInputClass} />
              <div className="flex gap-3">
                <select name="countryCode" aria-label="Country code" value={form.countryCode} onChange={handleChange} disabled={formLoading} className={underlineInputClass + " !w-24 shrink-0"}>
                  <option value="+91">IN +91</option>
                  <option value="+1">US +1</option>
                  <option value="+44">UK +44</option>
                  <option value="+971">AE +971</option>
                </select>
                <input type="tel" name="phone" aria-label="Mobile Number" placeholder="Mobile Number" inputMode="numeric" maxLength={10} value={form.phone} onChange={handleChange} required disabled={formLoading} className={underlineInputClass} />
              </div>
              <input type="email" name="email" aria-label="Email" placeholder="Email" value={form.email} onChange={handleChange} disabled={formLoading} className={underlineInputClass} />
              <input type="text" name="location" aria-label="Your Location" placeholder="Your Location" value={form.location} onChange={handleChange} required disabled={formLoading} className={underlineInputClass} />
              <input type="text" name="service" aria-label="Your Requirement" placeholder="Your Requirement" value={form.service} onChange={handleChange} disabled={formLoading} className={underlineInputClass} />
              <button type="submit" disabled={formLoading} className="w-full rounded-full bg-[#221410] py-3.5 text-sm font-semibold text-[#fbf6ee] transition hover:bg-[#3a241d] disabled:opacity-60">
                {formLoading ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <GallerySection sectionTitle={galleryTitle} images={galleryImages} />
      <SeamlessProcess serviceType={serviceName} />

      {/* PRICING */}
      {(pricingTitle || pricingDescription || packages.length > 0) && (
        <section className="bg-[#100D0B] px-4 py-16">
          <div className="mx-auto max-w-6xl">
            {pricingTitle && <h2 className={headingClass + " text-center text-[#F3E6D0]"}>{pricingTitle}</h2>}
            {pricingDescription && (
              <div className="mx-auto mt-4 max-w-3xl text-center leading-7 text-[#A89A86]" dangerouslySetInnerHTML={{ __html: pricingDescription }} />
            )}

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {packages.map((pkg, index) => {
                const rows = Array.isArray(pkg?.rows) ? pkg.rows : [];
                const maxColumns = rows.reduce((max, row) => Math.max(max, row?.values?.length || 0), 0);
                const columns = (
                  Array.isArray(pkg?.columns)
                    ? pkg.columns
                    : Array.from({ length: maxColumns }, (_, i) => pkg?.columnHeaders?.[i] || "")
                ).filter((column) => String(column).trim().toLowerCase() !== "styles");
                const price = pkg?.priceRange || pkg?.price || "";

                return (
                  <div key={pkg?._id || index} className="flex min-w-0 flex-col rounded-2xl bg-[#fbf6ee] p-5 sm:p-6">
                    <h3 className={serif.className + " text-center text-2xl font-semibold"}>
                      {pkg?.title || pkg?.name || "Package " + (index + 1)}
                    </h3>
                    {price && <p className="mt-2 text-center text-lg font-bold text-[#9a7638]">{price}</p>}

                    {rows.length > 0 && (
                      <div className="mt-5 overflow-x-auto">
                        <table className="w-full text-sm">
                          {columns.length > 0 && (
                            <thead>
                              <tr className="border-b border-[#9a7638]/50">
                                {columns.map((column, i) => (
                                  <th key={i} className="px-2 py-2 text-center font-semibold">{column}</th>
                                ))}
                              </tr>
                            </thead>
                          )}
                          <tbody>
                            {rows.map((row, rowIndex) => (
                              <tr key={row?._id || rowIndex} className="border-b border-[#9a7638]/20">
                                <td className="px-2 py-3 font-semibold">{row?.label || ""}</td>
                                {columns.map((_, i) => (
                                  <td key={i} className="px-2 py-3 text-center">{row?.values?.[i] || ""}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {pkg?.buttonText && (
                      <a href="#enquiry" className="mt-auto block rounded-full bg-[#221410] py-3 text-center text-sm font-semibold text-[#fbf6ee]">
                        {pkg.buttonText}
                      </a>
                    )}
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
          <div className="mt-8 flex flex-wrap gap-3">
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

      <a
        href={"https://wa.me/919148721299?text=" + encodeURIComponent("Hi! I'm interested in the " + title + " package. Could you please share more details?")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg"
      >
        <FaWhatsapp className="h-8 w-8" />
      </a>

      <ToastContainer position="top-right" autoClose={3000} newestOnTop theme="light" />
    </main>
  );
}
`;

const STYLES = `
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"] });
const headingClass = serif.className + " text-3xl font-semibold sm:text-4xl";
const subHeadingClass = serif.className + " text-2xl font-semibold sm:text-3xl";
const richText = "leading-7 text-[#5c4a42]";
`;

const INPUT = `const underlineInputClass =
    "w-full min-w-0 border-0 border-b border-[#9a7638]/40 bg-transparent px-0 py-2.5 text-sm text-[#221410] placeholder:text-[#8a7a70] outline-none focus:border-[#221410] disabled:opacity-60";`;

const edited = {};

const edit = (file, pattern, build) => {
  const code = edited[file] ?? fs.readFileSync(file, "utf8");
  if (!pattern.test(code)) {
    console.error(`Could not find what I expected in ${file}. Nothing was changed.`);
    process.exit(1);
  }
  edited[file] = code.replace(pattern, build);
};

if (fs.readFileSync(PAGE, "utf8").includes("Cormorant_Garamond")) {
  console.log("Already restyled. Nothing to do.");
  process.exit(0);
}

edit(PAGE, /const API_BASE =/, () => `${STYLES.trim()}\n\nconst API_BASE =`);
edit(PAGE, /import Link from "next\/link";/, (m) => `${m}\nimport { Cormorant_Garamond } from "next/font/google";`);
edit(PAGE, /const underlineInputClass =\s*"[^"]*";/, () => INPUT);
edit(PAGE, /  return \(\s*<main>[\s\S]*/, () => RENDER);

// Sub-service pages get the same see-through header and white breadcrumbs
edit(CRUMBS, /const isOverlay = OVERLAY_PAGES\.includes\(pathname\);/,
  () => "const isOverlay = OVERLAY_PAGES.includes(pathname) || isSubServicePath(pathname);");

edit(HEADER, /const isOverlay = OVERLAY_PAGES\.includes\(pathname\);/, () => `// Single-part addresses that are not fixed pages are sub-service pages
  const fixed = ["about-us", "careers", "contact", "innovation", "leadership", "learn", "locations", "partners", "plan-hub", "search", "thank-you"];
  const isOverlay =
    OVERLAY_PAGES.includes(pathname) ||
    (/^\\/[^/]+$/.test(pathname) && !fixed.includes(pathname.slice(1)));`);

for (const [file, code] of Object.entries(edited)) {
  fs.copyFileSync(file, `${file}.bak`);
  fs.writeFileSync(file, code);
  console.log(`Updated ${file}`);
}
