import Link from "next/link";

export default function RecipeNotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:bg-amber-950 dark:text-amber-300">
        Recipe Not Found
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-stone-900 dark:text-white">
        We couldn&apos;t find that recipe
      </h1>
      <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
        It may have been removed or the link might be incorrect.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-600"
      >
        Browse All Recipes
      </Link>
    </div>
  );
}
