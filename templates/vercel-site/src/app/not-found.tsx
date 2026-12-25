import type { Metadata } from "next";
import { ButtonLink } from "@/components/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <h1 className="text-4xl font-extrabold tracking-tight">Page not found</h1>
      <p className="mt-4 text-lg text-ink-muted">This page moved, or it never existed.</p>
      <ButtonLink href="/" className="mt-8">
        Go home
      </ButtonLink>
    </>
  );
}
