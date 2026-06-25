import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type SpoonacularNutrient = { name: string; amount: number; unit: string };
type SpoonacularResult = {
  id: number;
  title: string;
  image?: string;
  readyInMinutes?: number;
  servings?: number;
  sourceUrl?: string;
  spoonacularSourceUrl?: string;
  nutrition?: { nutrients?: SpoonacularNutrient[] };
};

/**
 * "Discover more" pulls additional vegetarian recipes from the Spoonacular API.
 * It only activates when SPOONACULAR_API_KEY is set, so the core app stays
 * fully functional (and free) without any external dependency.
 */
export async function GET(request: Request) {
  const apiKey = process.env.SPOONACULAR_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ enabled: false, recipes: [] });
  }

  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";

  const url = new URL("https://api.spoonacular.com/recipes/complexSearch");
  url.searchParams.set("apiKey", apiKey);
  url.searchParams.set("diet", "vegetarian");
  url.searchParams.set("sort", "protein");
  url.searchParams.set("number", "12");
  url.searchParams.set("addRecipeNutrition", "true");
  if (query) url.searchParams.set("query", query);

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) {
      return NextResponse.json(
        { enabled: true, recipes: [], error: "Upstream API error" },
        { status: 502 },
      );
    }
    const data = (await res.json()) as { results?: SpoonacularResult[] };

    const recipes = (data.results ?? []).map((r) => {
      const protein = r.nutrition?.nutrients?.find((n) => n.name === "Protein");
      return {
        id: r.id,
        name: r.title,
        image: r.image ?? null,
        readyInMinutes: r.readyInMinutes ?? null,
        servings: r.servings ?? null,
        protein: protein ? `${Math.round(protein.amount)}${protein.unit}` : null,
        sourceUrl: r.sourceUrl ?? r.spoonacularSourceUrl ?? null,
      };
    });

    return NextResponse.json({ enabled: true, recipes });
  } catch {
    return NextResponse.json(
      { enabled: true, recipes: [], error: "Failed to reach recipe API" },
      { status: 502 },
    );
  }
}
