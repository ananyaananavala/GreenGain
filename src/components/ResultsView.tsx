"use client";

import { useState } from "react";
import { SlidersHorizontal, Search as SearchIcon } from "lucide-react";
import FilterForm from "@/components/FilterForm";
import RecipeCollection from "@/components/RecipeCollection";
import { fetchRecipes } from "@/lib/api";

export type ResultsFilters = {
  mealType?: string;
  time?: string;
  servings?: string;
  q?: string;
};

export default function ResultsView({ filters }: { filters: ResultsFilters }) {
  const [showFilters, setShowFilters] = useState(false);

  const servings = filters.servings ? parseInt(filters.servings, 10) : undefined;
  const fetchKey = JSON.stringify(filters);

  const activeChips = [
    filters.mealType,
    filters.time,
    filters.q ? `"${filters.q}"` : null,
  ].filter(Boolean) as string[];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Matching recipes</h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            {activeChips.length > 0 ? (
              activeChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700"
                >
                  {chip}
                </span>
              ))
            ) : (
              <span className="text-sm text-slate-500">Showing all recipes</span>
            )}
            {servings && (
              <span className="text-xs text-slate-400">
                · scaled for {servings} {servings === 1 ? "person" : "people"}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => setShowFilters((v) => !v)}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-brand-300 hover:text-brand-700"
        >
          <SlidersHorizontal className="h-4 w-4" />
          {showFilters ? "Hide filters" : "Edit filters"}
        </button>
      </div>

      {showFilters && (
        <div className="mb-8">
          <FilterForm initial={filters} compact />
        </div>
      )}

      <RecipeCollection
        fetchKey={fetchKey}
        servings={servings}
        fetcher={(clientId) =>
          fetchRecipes({
            mealType: filters.mealType,
            time: filters.time,
            q: filters.q,
            clientId,
          })
        }
        emptyIcon={<SearchIcon className="h-6 w-6" />}
        emptyTitle="No recipes match those filters"
        emptyMessage="Try widening your search — fewer filters or a different meal type or time."
      />
    </div>
  );
}
