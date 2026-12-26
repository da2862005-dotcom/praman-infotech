import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_CONFIG.hasConfiguredUrl) {
    return [];
  }

  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const routes = [
    "",
    "/services",
    "/portfolio",
    "/technologies",
    "/about",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
