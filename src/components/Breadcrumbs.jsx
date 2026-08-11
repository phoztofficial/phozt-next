// src/components/Breadcrumbs.jsx
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

/**
 * Reusable breadcrumb trail for Next.js pages.
 *
 * Usage:
 * <Breadcrumbs
 *   items={[
 *     { label: 'Vendors', href: '/vendors' },
 *     { label: 'Photography', href: '/service/photography' },
 *     { label: vendorName }, // last item = current page, no href
 *   ]}
 * />
 *
 * - Automatically prepends "Home" (/) unless you pass showHome={false}.
 * - The last item is rendered as plain text (current page), not a link.
 * - Also renders a BreadcrumbList JSON-LD schema so Google can show
 *   the trail directly in search results.
 */
const Breadcrumbs = ({ items = [], showHome = true, className = '' }) => {
  if (!items.length) return null;

  const trail = showHome ? [{ label: 'Home', href: '/' }, ...items] : items;

  // Build JSON-LD schema. Only items with an href get a real "item" URL;
  // the current page (no href) still needs a position + name per spec.
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || '';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href && { item: `${siteUrl}${item.href}` }),
    })),
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className={`text-sm ${className}`}>
        <ol className="flex flex-wrap items-center gap-1 text-gray-500">
          {trail.map((item, index) => {
            const isLast = index === trail.length - 1;

            return (
              <li key={`${item.label}-${index}`} className="flex items-center gap-1">
                {index === 0 && showHome ? (
                  <Link
                    href={item.href}
                    className="flex items-center hover:text-gray-900 transition-colors"
                    aria-label="Home"
                  >
                    <Home className="w-4 h-4" />
                  </Link>
                ) : isLast || !item.href ? (
                  <span
                    className="text-gray-900 font-medium truncate max-w-[220px]"
                    aria-current="page"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="hover:text-gray-900 transition-colors truncate max-w-[220px]"
                  >
                    {item.label}
                  </Link>
                )}

                {!isLast && (
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
};

export default Breadcrumbs;