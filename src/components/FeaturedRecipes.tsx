"use client";

import { fetchRecipes } from "@/lib/api";
import RecipeCollection from "./RecipeCollection";

export default function FeaturedRecipes() {
  return (
    <RecipeCollection
      fetchKey="featured"
      fetcher={async (clientId) => {
        const all = await fetchRecipes({ clientId });
        return all.filter((r) => r.featured).slice(0, 3);
      }}
      emptyTitle="No featured recipes yet"
      emptyMessage="Check back soon for hand-picked high-protein meals."
    />
  );
}
