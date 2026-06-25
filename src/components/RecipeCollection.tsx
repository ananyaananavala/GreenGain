"use client";

import { useCallback, useEffect, useState } from "react";
import type { RecipeWithState } from "@/lib/types";
import { useClientId } from "@/lib/useClientId";
import RecipeCard from "./RecipeCard";

type Props = {
  /** A value that, when changed, triggers a refetch (e.g. serialized filters). */
  fetchKey: string;
  /** Loads the recipes for the current client. */
  fetcher: (clientId: string | null) => Promise<RecipeWithState[]>;
  emptyIcon?: React.ReactNode;
  emptyTitle: string;
  emptyMessage: string;
  emptyAction?: React.ReactNode;
  /** Remove a card from the list when it is un-favorited (favorites page). */
  removeOnUnfavorite?: boolean;
  /** Remove a card from the list when it is un-saved (saved page). */
  removeOnUnsave?: boolean;
  /** Preferred serving size carried into each recipe's detail page. */
  servings?: number;
};

export default function RecipeCollection({
  fetchKey,
  fetcher,
  emptyIcon,
  emptyTitle,
  emptyMessage,
  emptyAction,
  removeOnUnfavorite,
  removeOnUnsave,
  servings,
}: Props) {
  const clientId = useClientId();
  const [recipes, setRecipes] = useState<RecipeWithState[] | null>(null);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setRecipes(null);
    setError(false);
    try {
      const data = await fetcher(clientId);
      setRecipes(data);
    } catch {
      setError(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clientId, fetchKey]);

  useEffect(() => {
    // Refetch whenever the filters (fetchKey) or client id change. `load`
    // resets to the loading skeleton synchronously, which is the intended UX.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
        <p className="font-semibold text-rose-700">Something went wrong.</p>
        <button
          onClick={load}
          className="mt-3 rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
        >
          Try again
        </button>
      </div>
    );
  }

  if (recipes === null) {
    return <SkeletonGrid />;
  }

  if (recipes.length === 0) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white/80 p-10 text-center">
        {emptyIcon && (
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
            {emptyIcon}
          </div>
        )}
        <h3 className="text-lg font-bold text-slate-900">{emptyTitle}</h3>
        <p className="mt-1.5 text-sm text-slate-500">{emptyMessage}</p>
        {emptyAction && <div className="mt-5">{emptyAction}</div>}
      </div>
    );
  }

  function handleFavoriteToggle(recipeId: string, active: boolean) {
    if (removeOnUnfavorite && !active) {
      setRecipes((prev) => prev?.filter((r) => r.id !== recipeId) ?? null);
    }
  }

  function handleSavedToggle(recipeId: string, active: boolean) {
    if (removeOnUnsave && !active) {
      setRecipes((prev) => prev?.filter((r) => r.id !== recipeId) ?? null);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          clientId={clientId}
          servings={servings}
          onToggleFavorite={handleFavoriteToggle}
          onToggleSaved={handleSavedToggle}
        />
      ))}
    </div>
  );
}

function SkeletonGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="h-64 animate-pulse rounded-2xl border border-slate-200/80 bg-white"
        >
          <div className="space-y-3 p-5">
            <div className="h-5 w-20 rounded-full bg-slate-200" />
            <div className="h-5 w-3/4 rounded bg-slate-200" />
            <div className="h-4 w-full rounded bg-slate-100" />
            <div className="h-4 w-2/3 rounded bg-slate-100" />
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="h-12 rounded-xl bg-slate-100" />
              <div className="h-12 rounded-xl bg-slate-100" />
              <div className="h-12 rounded-xl bg-slate-100" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
