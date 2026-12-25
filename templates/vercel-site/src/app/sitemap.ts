import type { MetadataRoute } from "next";
import { pages, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path }) => ({ url: new URL(path, site.url).href }));
}
