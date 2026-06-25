import type { RecipeWithState } from "./types";

async function toggle(
  endpoint: "favorites" | "saved",
  clientId: string,
  recipeId: string,
): Promise<boolean> {
  const res = await fetch(`/api/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ clientId, recipeId }),
  });
  if (!res.ok) throw new Error(`Failed to update ${endpoint}`);
  const data = (await res.json()) as { active: boolean };
  return data.active;
}

export const toggleFavorite = (clientId: string, recipeId: string) =>
  toggle("favorites", clientId, recipeId);

export const toggleSaved = (clientId: string, recipeId: string) =>
  toggle("saved", clientId, recipeId);

export async function fetchRecipes(params: {
  mealType?: string;
  time?: string;
  q?: string;
  clientId?: string | null;
}): Promise<RecipeWithState[]> {
  const search = new URLSearchParams();
  if (params.mealType) search.set("mealType", params.mealType);
  if (params.time) search.set("time", params.time);
  if (params.q) search.set("q", params.q);
  if (params.clientId) search.set("clientId", params.clientId);

  const res = await fetch(`/api/recipes?${search.toString()}`);
  if (!res.ok) throw new Error("Failed to load recipes");
  const data = (await res.json()) as { recipes: RecipeWithState[] };
  return data.recipes;
}

export async function fetchList(
  endpoint: "favorites" | "saved",
  clientId: string,
): Promise<RecipeWithState[]> {
  const res = await fetch(`/api/${endpoint}?clientId=${encodeURIComponent(clientId)}`);
  if (!res.ok) throw new Error(`Failed to load ${endpoint}`);
  const data = (await res.json()) as { recipes: RecipeWithState[] };
  return data.recipes;
}
