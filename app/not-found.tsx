import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:bg-amber-950 dark:text-amber-300">
        404 — Page Not Found
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-stone-900 sm:text-4xl dark:text-white">
        This page isn&apos;t on the menu
      </h1>
      <p className="mt-2 text-sm text-stone-600 sm:text-base dark:text-stone-400">
        The page you are looking for might have been moved or doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-600"
      >
        Explore All Recipes
      </Link>
    </div>
  );
}
