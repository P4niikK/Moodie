import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://moodie.com.ar";
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/#productos`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/#suscripcion`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/#ciencia`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/#faq`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    ...products.map((p) => ({
      url: `${base}/#producto-${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8
    }))
  ];
}
