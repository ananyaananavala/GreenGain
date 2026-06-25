import { Leaf, Flame, Clock, Sparkles } from "lucide-react";
import FilterForm from "@/components/FilterForm";
import FeaturedRecipes from "@/components/FeaturedRecipes";
import { prisma } from "@/lib/prisma";

// Rendered per-request so the build never depends on the database being
// populated (important for the very first production deploy).
export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Fall back gracefully if the database isn't reachable/seeded yet.
  const recipeCount = await prisma.recipe.count().catch(() => 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      {/* Hero */}
      <section className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
          <Leaf className="h-4 w-4" />
          100% vegetarian &middot; high protein
        </span>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Good veg food shouldn&apos;t be{" "}
          <span className="text-brand-600">hard to find.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          GreenGain helps you find protein-packed vegetarian meals that fit your
          schedule. Pick a meal, your time, and how many you&apos;re feeding &mdash;
          we&apos;ll do the rest.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
          <Pill icon={<Sparkles className="h-4 w-4" />}>
            {recipeCount > 0 ? recipeCount : "25+"} curated recipes
          </Pill>
          <Pill icon={<Flame className="h-4 w-4" />}>Up to 50g protein</Pill>
          <Pill icon={<Clock className="h-4 w-4" />}>From 5 minutes</Pill>
        </div>
      </section>

      {/* Filter form */}
      <section className="mt-10">
        <FilterForm />
      </section>

      {/* Featured */}
      <section className="mt-16">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Featured this week
            </h2>
            <p className="text-sm text-slate-500">
              Our favorite high-protein picks to get you started.
            </p>
          </div>
        </div>
        <FeaturedRecipes />
      </section>
    </div>
  );
}

function Pill({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-medium text-slate-700 shadow-sm ring-1 ring-slate-200">
      <span className="text-brand-600">{icon}</span>
      {children}
    </span>
  );
}
