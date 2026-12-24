import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Button, ButtonLink } from "./button";

it("defaults to a primary button that doesn't submit forms", () => {
  const html = renderToStaticMarkup(<Button>Go</Button>);
  expect(html).toContain('type="button"');
  expect(html).toContain("bg-accent");
});

it("takes a variant and layout classes", () => {
  const html = renderToStaticMarkup(<ButtonLink href="/a" variant="outline" className="mt-4">Go</ButtonLink>);
  expect(html).toContain('href="/a"');
  expect(html).toContain("border-ink");
  expect(html).toContain("mt-4");
});
