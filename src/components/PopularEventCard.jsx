import Link from "next/link";
import { resolveImageUrl } from "../helper/imageUrl";

// Whole card is the link. Pass href = null when no page is linked.
export default function PopularEventCard({ href, image, title, description }) {
  const content = (
    <>
      <div className="relative aspect-[3/2] overflow-hidden bg-gradient-to-br from-blue-50 to-slate-100">
        {image ? (
          <img
            src={resolveImageUrl(image)}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
          />
        ) : (
          // Placeholder until an image is uploaded
          <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-5xl font-semibold text-blue-800/25">
            {title?.charAt(0)}
          </span>
        )}
      </div>

      <div className="flex-1 px-5 py-4">
        <h3 className="text-lg font-semibold leading-snug text-gray-900 group-hover:text-blue-800">
          {title}
        </h3>
        {description && (
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-600">{description}</p>
        )}
      </div>
    </>
  );

  const base =
    "flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-left shadow-sm";

  return href ? (
    <Link
      href={href}
      className={`${base} group transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800`}
    >
      {content}
    </Link>
  ) : (
    <div className={base}>{content}</div>
  );
}

export function PopularEventGrid({ title, description, children }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
      <h2 className="text-2xl font-semibold text-gray-900 sm:text-[28px]">{title}</h2>
      {description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">{description}</p>}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-8">
        {children}
      </div>
    </section>
  );
}