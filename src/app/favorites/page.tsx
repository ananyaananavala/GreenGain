"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import RecipeCollection from "@/components/RecipeCollection";
import { fetchList } from "@/lib/api";

export default function FavoritesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
          <Heart className="h-6 w-6 text-rose-500" />
          Your favorite recipes
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          The recipes you love, all in one place.
        </p>
      </div>

      <RecipeCollection
        fetchKey="favorites"
        removeOnUnfavorite
        fetcher={(clientId) =>
          clientId ? fetchList("favorites", clientId) : Promise.resolve([])
        }
        emptyIcon={<Heart className="h-6 w-6" />}
        emptyTitle="No favorites yet"
        emptyMessage="Tap the heart on any recipe to save it here."
        emptyAction={
          <Link
            href="/"
            className="inline-flex rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Browse recipes
          </Link>
        }
      />
    </div>
  );
}
