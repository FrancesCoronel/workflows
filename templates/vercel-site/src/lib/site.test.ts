import { expect, it } from "vitest";
import { siteUrl } from "./site";

it("prefers SITE_URL, then Vercel's production domain, then localhost", () => {
  const VERCEL_PROJECT_PRODUCTION_URL = "example.vercel.app";
  expect(siteUrl({ SITE_URL: "https://example.com/", VERCEL_PROJECT_PRODUCTION_URL })).toBe("https://example.com");
  expect(siteUrl({ VERCEL_PROJECT_PRODUCTION_URL })).toBe("https://example.vercel.app");
  expect(siteUrl({})).toBe("http://localhost:3000");
});
