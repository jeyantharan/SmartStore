"use client";

import { RotateCcw } from "lucide-react";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-4xl uppercase md:text-6xl">Something went wrong</h1>
      <p className="mt-4 max-w-md text-bone-muted">We couldn&apos;t load this page right now. Please try again in a moment.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-blood px-7 text-sm font-semibold uppercase tracking-wider text-snow hover:bg-blood-dark"
      >
        <RotateCcw className="h-4 w-4" /> Try again
      </button>
    </section>
  );
}
