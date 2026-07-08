import type { MetadataRoute } from "next";
import { categories, products } from "@/lib/products";
import { SITE_URL } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-07-03");

  const staticPages = [
    "",
    "/boutique",
    "/composer",
    "/blends",
    "/packs",
    "/promotions",
    "/faq",
    "/livraison",
    "/cgv",
    "/mentions-legales",
    "/confidentialite",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: (path === "" || path === "/boutique" || path === "/composer"
      ? "daily"
      : "monthly") as "daily" | "monthly",
    priority: path === "" ? 1 : path === "/boutique" || path === "/composer" ? 0.9 : 0.5,
  }));

  const categoryPages = categories.map((c) => ({
    url: `${SITE_URL}/categorie/${c.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productPages = products.map((p) => ({
    url: `${SITE_URL}/produit/${p.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...categoryPages, ...productPages];
}
