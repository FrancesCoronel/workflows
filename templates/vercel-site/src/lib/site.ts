import data from "@/data/site.json";

// The public address. Vercel sets VERCEL_PROJECT_PRODUCTION_URL to the project's
// production domain on every deployment, previews included, so canonical links,
// the sitemap and social images are right without any setup.
export function siteUrl(env: Record<string, string | undefined> = process.env): string {
  if (env.SITE_URL) return env.SITE_URL.replace(/\/+$/, "");
  if (env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const site = { ...data, url: siteUrl() };

// Every public page. The sitemap and llms.txt are built from this list.
export const pages = [{ path: "/", title: "Home", description: site.description }];
