import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
}

/**
 * Builds consistent page metadata.
 * Canonical and absolute Open Graph URLs are emitted only when
 * NEXT_PUBLIC_SITE_URL is configured (no invented production domain).
 */
export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
}: PageMetaOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = SITE_CONFIG.hasConfiguredUrl
    ? `${SITE_CONFIG.url}${normalizedPath}`
    : undefined;

  return {
    title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.name,
      title: ogTitle || `${title} | ${SITE_CONFIG.name}`,
      description: ogDescription || description,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle || `${title} | ${SITE_CONFIG.name}`,
      description: ogDescription || description,
    },
  };
}
