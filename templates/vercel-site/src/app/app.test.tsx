import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/font/google", () => ({ Figtree: () => ({ variable: "font-figtree" }) }));
vi.mock("@vercel/analytics/next", () => ({ Analytics: () => <i data-testid="analytics" /> }));
vi.mock("@vercel/speed-insights/next", () => ({ SpeedInsights: () => <i data-testid="speed" /> }));

import { pages, site } from "@/lib/site";
import ErrorPage from "./error";
import RootLayout from "./layout";
import { GET as llmsTxt } from "./llms.txt/route";
import NotFound from "./not-found";
import OpengraphImage from "./opengraph-image";
import Home from "./page";
import robots from "./robots";
import sitemap from "./sitemap";

afterEach(() => vi.unstubAllEnvs());

describe("pages", () => {
  it("shows the site name and description on the home page", () => {
    const html = renderToStaticMarkup(<Home />);
    expect(html).toContain(site.name);
    expect(html).toContain(site.description);
  });

  it("offers a way out of the 404 and error pages", () => {
    expect(renderToStaticMarkup(<NotFound />)).toContain('href="/"');
    expect(renderToStaticMarkup(<ErrorPage error={new Error("boom")} reset={() => {}} />)).toContain("Try again");
  });
});

describe("layout", () => {
  it("loads Vercel's analytics only on Vercel", () => {
    vi.stubEnv("VERCEL", "");
    expect(renderToStaticMarkup(<RootLayout>hello</RootLayout>)).not.toContain("analytics");

    vi.stubEnv("VERCEL", "1");
    const html = renderToStaticMarkup(<RootLayout>hello</RootLayout>);
    expect(html).toContain('data-testid="analytics"');
    expect(html).toContain('data-testid="speed"');
  });
});

describe("files for search engines and agents", () => {
  it("lists every page in the sitemap and points robots at it", () => {
    expect(sitemap()).toHaveLength(pages.length);
    expect(robots().sitemap).toBe(`${site.url}/sitemap.xml`);
  });

  it("describes the site in llms.txt", async () => {
    const text = await llmsTxt().text();
    expect(text).toContain(`# ${site.name}`);
    expect(text).toContain(`[Home](${site.url}/)`);
  });

  it("draws a social image", () => {
    expect(OpengraphImage().headers.get("content-type")).toBe("image/png");
  });
});
