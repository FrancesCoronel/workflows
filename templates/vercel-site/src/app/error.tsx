"use client";

import { Button } from "@/components/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <>
      <h1 className="text-4xl font-extrabold tracking-tight">Something went wrong</h1>
      <p className="mt-4 text-lg text-ink-muted">This page didn&apos;t load. Try again in a moment.</p>
      <Button onClick={reset} className="mt-8">
        Try again
      </Button>
    </>
  );
}
