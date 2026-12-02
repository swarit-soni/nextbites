export default function RecipeLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-5 w-36 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="mt-6 space-y-3">
        <div className="h-6 w-32 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
        <div className="h-10 w-3/4 animate-pulse rounded-xl bg-stone-200 dark:bg-stone-800" />
        <div className="h-5 w-full animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      </div>
      <div className="mt-8 aspect-[16/9] w-full animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800" />
    </div>
  );
}
