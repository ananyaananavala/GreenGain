import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RecipeView from "@/components/RecipeView";
import { getRecipeBySlug } from "@/lib/queries";

type Params = { slug: string };
type SearchParams = Record<string, string | string[] | undefined>;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await getRecipeBySlug(slug);
  if (!recipe) return { title: "Recipe not found" };
  return {
    title: recipe.name,
    description: recipe.description,
  };
}

export default async function RecipeDetailPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<SearchParams>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const recipe = await getRecipeBySlug(slug);

  if (!recipe) notFound();

  const servingsParam = Array.isArray(sp.servings) ? sp.servings[0] : sp.servings;
  const initialServings = servingsParam ? parseInt(servingsParam, 10) : undefined;

  return (
    <RecipeView
      recipe={recipe}
      initialServings={
        Number.isFinite(initialServings) ? initialServings : undefined
      }
    />
  );
}
