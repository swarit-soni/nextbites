"use client";

import React, { useMemo, useState } from "react";
import type { Recipe } from "../data/recipes";
import { RecipeCard } from "./RecipeCard";

interface RecipeExplorerProps {
  recipes: Recipe[];
  cuisines: string[];
}

export function RecipeExplorer({ recipes, cuisines }: RecipeExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState<string>("All");

  const filteredRecipes = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return recipes.filter((recipe) => {
      const matchesCuisine =
        selectedCuisine === "All" || recipe.cuisine === selectedCuisine;

      if (!matchesCuisine) return false;
      if (!normalizedQuery) return true;

      return (
        recipe.title.toLowerCase().includes(normalizedQuery) ||
        recipe.description.toLowerCase().includes(normalizedQuery) ||
        recipe.cuisine.toLowerCase().includes(normalizedQuery) ||
        recipe.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [recipes, query, selectedCuisine]);

  const handleReset = () => {
    setQuery("");
    setSelectedCuisine("All");
  };

  return (
    <div className="space-y-8">
      {/* Search and Filter Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5 dark:border-stone-800 dark:bg-stone-900">
        <div className="relative">
          <svg
            className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-stone-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search recipes by name, ingredient, tag, or cuisine..."
            aria-label="Search recipes"
            className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pr-4 pl-11 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:bg-stone-900"
          />
        </div>

        {/* Cuisine Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Cuisine:
          </span>
          {["All", ...cuisines].map((cuisine) => {
            const isActive = selectedCuisine === cuisine;
            return (
              <button
                key={cuisine}
                type="button"
                onClick={() => setSelectedCuisine(cuisine)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-amber-500 text-white shadow-sm"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700"
                }`}
              >
                {cuisine}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between text-sm text-stone-600 dark:text-stone-400">
        <p>
          Showing{" "}
          <span className="font-semibold text-stone-900 dark:text-stone-100">
            {filteredRecipes.length}
          </span>{" "}
          {filteredRecipes.length === 1 ? "recipe" : "recipes"}
        </p>
        {(query || selectedCuisine !== "All") && (
          <button
            type="button"
            onClick={handleReset}
            className="font-medium text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Recipe Grid or Empty State */}
      {filteredRecipes.length > 0 ? (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center dark:border-stone-700 dark:bg-stone-900">
          <p className="text-lg font-semibold text-stone-900 dark:text-stone-100">
            No recipes match your search
          </p>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Try adjusting your search keywords or selecting a different cuisine.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
