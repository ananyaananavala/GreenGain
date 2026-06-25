"use client";

import Link from "next/link";
import { Bookmark } from "lucide-react";
import RecipeCollection from "@/components/RecipeCollection";
import { fetchList } from "@/lib/api";

export default function SavedPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
          <Bookmark className="h-6 w-6 text-brand-600" />
          Saved for later
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Recipes you&apos;re planning to make soon.
        </p>
      </div>

      <RecipeCollection
        fetchKey="saved"
        removeOnUnsave
        fetcher={(clientId) =>
          clientId ? fetchList("saved", clientId) : Promise.resolve([])
        }
        emptyIcon={<Bookmark className="h-6 w-6" />}
        emptyTitle="Nothing saved yet"
        emptyMessage="Tap the bookmark on any recipe to plan it for later."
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
