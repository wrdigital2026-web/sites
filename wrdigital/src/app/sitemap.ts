import type { MetadataRoute } from "next";
import { services, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/sobre`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/servicos`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/portfolio`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/contato`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.url}/politica-de-privacidade`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/termos-de-uso`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/politica-de-cookies`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${site.url}/servicos/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
