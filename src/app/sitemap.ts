import type { MetadataRoute } from "next";
import { journal, labels, site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    ...Object.keys(labels).map((s) => `/labels/${s}/`),
    "/wedding/",
    "/price/",
    "/collection/",
    "/journal/",
    ...journal.map((p) => `/journal/${p.slug}/`),
    "/event/",
    "/b2b/",
    "/faq/",
    "/reservation/",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
