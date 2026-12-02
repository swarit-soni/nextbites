export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-10 space-y-3">
        <div className="h-6 w-28 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
        <div className="h-10 w-80 max-w-full animate-pulse rounded-xl bg-stone-200 dark:bg-stone-800" />
        <div className="h-5 w-96 max-w-full animate-pulse rounded-lg bg-stone-200 dark:bg-stone-800" />
      </div>

      <div className="mb-8 h-28 animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800" />

      <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900"
          >
            <div className="aspect-[16/10] w-full animate-pulse bg-stone-200 dark:bg-stone-800" />
            <div className="space-y-3 p-5">
              <div className="h-4 w-20 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
              <div className="h-6 w-3/4 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
              <div className="h-4 w-full animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
              <div className="h-10 w-full animate-pulse rounded-xl bg-stone-200 dark:bg-stone-800" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
