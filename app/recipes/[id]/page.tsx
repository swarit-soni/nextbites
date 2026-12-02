import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipeById, recipes } from "../../data/recipes";

interface RecipeDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: RecipeDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const recipe = getRecipeById(id);

  if (!recipe) {
    return {
      title: "Recipe Not Found",
    };
  }

  return {
    title: recipe.title,
    description: recipe.description,
    openGraph: {
      title: `${recipe.title} | NextBites`,
      description: recipe.description,
      images: [
        {
          url: recipe.imageUrl,
          width: 800,
          height: 500,
          alt: recipe.title,
        },
      ],
    },
  };
}

export function generateStaticParams() {
  return recipes.map((recipe) => ({
    id: recipe.id,
  }));
}

export default async function RecipeDetailPage({
  params,
}: RecipeDetailPageProps) {
  const { id } = await params;
  const recipe = getRecipeById(id);

  if (!recipe) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back Navigation */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 transition-colors hover:text-amber-600 dark:text-stone-400 dark:hover:text-amber-400"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to all recipes
      </Link>

      {/* Hero Section */}
      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
            {recipe.cuisine}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              recipe.difficulty === "Easy"
                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                : recipe.difficulty === "Medium"
                ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
            }`}
          >
            {recipe.difficulty}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl dark:text-white">
          {recipe.title}
        </h1>
        <p className="mt-3 text-base text-stone-600 sm:text-lg dark:text-stone-400">
          {recipe.description}
        </p>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-stone-900">
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
              Prep Time
            </p>
            <p className="mt-1 text-base font-bold text-stone-900 dark:text-stone-100">
              {recipe.prepMinutes} mins
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-stone-900">
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
              Cook Time
            </p>
            <p className="mt-1 text-base font-bold text-stone-900 dark:text-stone-100">
              {recipe.cookMinutes} mins
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-stone-900">
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
              Total Time
            </p>
            <p className="mt-1 text-base font-bold text-stone-900 dark:text-stone-100">
              {recipe.minutes} mins
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-stone-900">
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
              Servings
            </p>
            <p className="mt-1 text-base font-bold text-stone-900 dark:text-stone-100">
              {recipe.servings} servings
            </p>
          </div>
        </div>
      </header>

      {/* Recipe Image */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-sm dark:border-stone-800 dark:bg-stone-800">
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
          className="aspect-[16/9] w-full object-cover"
        />
      </div>

      {/* Tags */}
      <div className="mt-6 flex flex-wrap gap-2">
        {recipe.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Ingredients & Instructions */}
      <div className="mt-10 grid gap-8 md:grid-cols-5">
        {/* Ingredients */}
        <section className="md:col-span-2">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <h2 className="text-xl font-bold text-stone-900 dark:text-white">
              Ingredients
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-stone-700 dark:text-stone-300">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Nutrition */}
          <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <h2 className="text-lg font-bold text-stone-900 dark:text-white">
              Nutrition per serving
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg bg-stone-50 p-2.5 dark:bg-stone-800">
                <dt className="text-xs text-stone-500 dark:text-stone-400">
                  Calories
                </dt>
                <dd className="font-bold text-stone-900 dark:text-stone-100">
                  {recipe.nutrition.calories} kcal
                </dd>
              </div>
              <div className="rounded-lg bg-stone-50 p-2.5 dark:bg-stone-800">
                <dt className="text-xs text-stone-500 dark:text-stone-400">
                  Protein
                </dt>
                <dd className="font-bold text-stone-900 dark:text-stone-100">
                  {recipe.nutrition.protein}
                </dd>
              </div>
              <div className="rounded-lg bg-stone-50 p-2.5 dark:bg-stone-800">
                <dt className="text-xs text-stone-500 dark:text-stone-400">
                  Carbs
                </dt>
                <dd className="font-bold text-stone-900 dark:text-stone-100">
                  {recipe.nutrition.carbs}
                </dd>
              </div>
              <div className="rounded-lg bg-stone-50 p-2.5 dark:bg-stone-800">
                <dt className="text-xs text-stone-500 dark:text-stone-400">
                  Fat
                </dt>
                <dd className="font-bold text-stone-900 dark:text-stone-100">
                  {recipe.nutrition.fat}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Instructions */}
        <section className="md:col-span-3">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <h2 className="text-xl font-bold text-stone-900 dark:text-white">
              Instructions
            </h2>
            <ol className="mt-5 space-y-5">
              {recipe.instructions.map((step, index) => (
                <li key={index} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-0.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </article>
  );
}
