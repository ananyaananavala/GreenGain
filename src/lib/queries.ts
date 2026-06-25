import "server-only";
import { prisma } from "./prisma";
import { parseRecipe, type RecipeRow } from "./recipes";
import type { Recipe, RecipeWithState } from "./types";

export type RecipeFilters = {
  mealType?: string;
  timeBucket?: string;
  query?: string;
};

/** Fetch recipes from the database, optionally filtered. */
export async function getRecipes(filters: RecipeFilters = {}): Promise<Recipe[]> {
  const where: Record<string, unknown> = {};

  if (filters.mealType) where.mealType = filters.mealType;
  if (filters.timeBucket) where.timeBucket = filters.timeBucket;

  if (filters.query && filters.query.trim()) {
    const q = filters.query.trim();
    where.OR = [
      { name: { contains: q } },
      { description: { contains: q } },
      { tags: { contains: q.toLowerCase() } },
    ];
  }

  const rows = await prisma.recipe.findMany({
    where,
    orderBy: [{ featured: "desc" }, { protein: "desc" }, { name: "asc" }],
  });

  return rows.map((row) => parseRecipe(row as RecipeRow));
}

/** Fetch a single recipe by its slug. */
export async function getRecipeBySlug(slug: string): Promise<Recipe | null> {
  const row = await prisma.recipe.findUnique({ where: { slug } });
  return row ? parseRecipe(row as RecipeRow) : null;
}

/** Return the sets of recipe ids the client has favorited / saved. */
export async function getClientState(
  clientId: string | undefined | null,
): Promise<{ favorites: Set<string>; saved: Set<string> }> {
  if (!clientId) {
    return { favorites: new Set(), saved: new Set() };
  }

  const [favorites, saved] = await Promise.all([
    prisma.favorite.findMany({ where: { clientId }, select: { recipeId: true } }),
    prisma.savedRecipe.findMany({ where: { clientId }, select: { recipeId: true } }),
  ]);

  return {
    favorites: new Set(favorites.map((f) => f.recipeId)),
    saved: new Set(saved.map((s) => s.recipeId)),
  };
}

/** Decorate recipes with the given client's favorite / saved flags. */
export function withClientState(
  recipes: Recipe[],
  state: { favorites: Set<string>; saved: Set<string> },
): RecipeWithState[] {
  return recipes.map((recipe) => ({
    ...recipe,
    isFavorite: state.favorites.has(recipe.id),
    isSaved: state.saved.has(recipe.id),
  }));
}

/** Fetch the client's favorited recipes (full objects). */
export async function getFavoriteRecipes(clientId: string): Promise<RecipeWithState[]> {
  const favorites = await prisma.favorite.findMany({
    where: { clientId },
    orderBy: { createdAt: "desc" },
    include: { recipe: true },
  });
  const saved = await prisma.savedRecipe.findMany({
    where: { clientId },
    select: { recipeId: true },
  });
  const savedSet = new Set(saved.map((s) => s.recipeId));

  return favorites.map((f) => ({
    ...parseRecipe(f.recipe as RecipeRow),
    isFavorite: true,
    isSaved: savedSet.has(f.recipeId),
  }));
}

/** Fetch the client's saved-for-later recipes (full objects). */
export async function getSavedRecipes(clientId: string): Promise<RecipeWithState[]> {
  const saved = await prisma.savedRecipe.findMany({
    where: { clientId },
    orderBy: { createdAt: "desc" },
    include: { recipe: true },
  });
  const favorites = await prisma.favorite.findMany({
    where: { clientId },
    select: { recipeId: true },
  });
  const favSet = new Set(favorites.map((f) => f.recipeId));

  return saved.map((s) => ({
    ...parseRecipe(s.recipe as RecipeRow),
    isFavorite: favSet.has(s.recipeId),
    isSaved: true,
  }));
}
