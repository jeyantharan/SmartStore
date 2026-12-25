export function ShopSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-6" aria-hidden>
      <div className="flex gap-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="h-11 w-24 animate-pulse rounded-full bg-ink-800" />
        ))}
      </div>
      <div className="mt-6 h-20 animate-pulse rounded-2xl bg-ink-800/60" />
      <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-[3/4] animate-pulse rounded-2xl bg-ink-800" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-ink-800" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-ink-800" />
          </div>
        ))}
      </div>
    </div>
  );
}
