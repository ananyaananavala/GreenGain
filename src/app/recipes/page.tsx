import ResultsView from "@/components/ResultsView";

export const metadata = {
  title: "Recipes",
};

type SearchParams = Record<string, string | string[] | undefined>;

function pick(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value ?? undefined;
}

export default async function RecipesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const filters = {
    mealType: pick(sp.mealType),
    time: pick(sp.time),
    servings: pick(sp.servings),
    q: pick(sp.q),
  };

  return <ResultsView filters={filters} />;
}
