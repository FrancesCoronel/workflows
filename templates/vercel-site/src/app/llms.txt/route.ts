import { pages, site } from "@/lib/site";

export const dynamic = "force-static";

// A plain-text map of the site for AI agents (llmstxt.org)
export function GET() {
  const links = pages.map((page) => `- [${page.title}](${new URL(page.path, site.url).href}): ${page.description}`);
  const body = [`# ${site.name}`, "", `> ${site.description}`, "", "## Pages", "", ...links, ""].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
