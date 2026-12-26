import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_CONFIG.hasConfiguredUrl
    ? SITE_CONFIG.url.replace(/\/$/, "")
    : "";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(baseUrl ? { sitemap: `${baseUrl}/sitemap.xml` } : {}),
  };
}
