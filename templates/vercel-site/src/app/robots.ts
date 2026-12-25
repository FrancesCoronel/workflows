import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Vercel adds noindex to preview deployments itself, so this only matters in production
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
