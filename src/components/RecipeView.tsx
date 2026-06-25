"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Heart,
  Bookmark,
  Clock,
  Users,
  Flame,
  Minus,
  Plus,
  Check,
} from "lucide-react";
import type { Recipe } from "@/lib/types";
import { formatIngredient } from "@/lib/recipes";
import { useClientId } from "@/lib/useClientId";
import { toggleFavorite, toggleSaved } from "@/lib/api";

const MEAL_COLORS: Record<string, string> = {
  Breakfast: "bg-amber-100 text-amber-800",
  Lunch: "bg-sky-100 text-sky-800",
  Dinner: "bg-violet-100 text-violet-800",
  Snack: "bg-rose-100 text-rose-800",
};

export default function RecipeView({
  recipe,
  initialServings,
}: {
  recipe: Recipe;
  initialServings?: number;
}) {
  const clientId = useClientId();
  const [servings, setServings] = useState(initialServings ?? recipe.baseServings);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [pending, setPending] = useState(false);

  // Load the saved/favorite state for this recipe once we know the client id.
  useEffect(() => {
    if (!clientId) return;
    let cancelled = false;
    fetch(`/api/state?clientId=${clientId}&recipeId=${recipe.id}`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) {
          setIsFavorite(Boolean(data.isFavorite));
          setIsSaved(Boolean(data.isSaved));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [clientId, recipe.id]);

  async function handleFavorite() {
    if (!clientId || pending) return;
    setPending(true);
    const next = !isFavorite;
    setIsFavorite(next);
    try {
      setIsFavorite(await toggleFavorite(clientId, recipe.id));
    } catch {
      setIsFavorite(!next);
    } finally {
      setPending(false);
    }
  }

  async function handleSaved() {
    if (!clientId || pending) return;
    setPending(true);
    const next = !isSaved;
    setIsSaved(next);
    try {
      setIsSaved(await toggleSaved(clientId, recipe.id));
    } catch {
      setIsSaved(!next);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Link
        href="/recipes"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to recipes
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.6fr_1fr]">
        {/* Main content */}
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                MEAL_COLORS[recipe.mealType] ?? "bg-slate-100 text-slate-700"
              }`}
            >
              {recipe.mealType}
            </span>
            {recipe.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {recipe.name}
          </h1>
          <p className="mt-3 text-lg text-slate-600">{recipe.description}</p>

          {/* Ingredients */}
          <section className="mt-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Ingredients</h2>
              <ServingsControl servings={servings} setServings={setServings} />
            </div>
            <ul className="mt-4 space-y-2">
              {recipe.ingredients.map((ing, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white px-4 py-2.5 text-slate-700"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <span>
                    {formatIngredient(ing, recipe.baseServings, servings)}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Steps */}
          <section className="mt-8">
            <h2 className="text-xl font-bold text-slate-900">Instructions</h2>
            <ol className="mt-4 space-y-4">
              {recipe.steps.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-slate-700">{step}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="grid grid-cols-3 gap-2 text-center">
              <Meta icon={<Flame className="h-4 w-4" />} value={`${recipe.protein}g`} label="protein" highlight />
              <Meta icon={<Clock className="h-4 w-4" />} value={`${recipe.timeMinutes}m`} label="time" />
              <Meta icon={<Users className="h-4 w-4" />} value={`${servings}`} label="serves" />
            </div>

            <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-slate-400">
              Nutrition per serving
            </h3>
            <dl className="mt-2 grid grid-cols-2 gap-2">
              <NutrientRow label="Calories" value={`${recipe.calories} kcal`} />
              <NutrientRow label="Protein" value={`${recipe.protein} g`} />
              <NutrientRow label="Carbs" value={`${recipe.carbs} g`} />
              <NutrientRow label="Fat" value={`${recipe.fat} g`} />
            </dl>

            <div className="mt-5 space-y-2">
              <button
                onClick={handleFavorite}
                disabled={!clientId || pending}
                className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50 ${
                  isFavorite
                    ? "bg-rose-500 text-white hover:bg-rose-600"
                    : "bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-600"
                }`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
                {isFavorite ? "Favorited" : "Add to favorites"}
              </button>
              <button
                onClick={handleSaved}
                disabled={!clientId || pending}
                className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50 ${
                  isSaved
                    ? "bg-brand-600 text-white hover:bg-brand-700"
                    : "bg-slate-100 text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                }`}
              >
                <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
                {isSaved ? "Saved for later" : "Save for later"}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ServingsControl({
  servings,
  setServings,
}: {
  servings: number;
  setServings: (n: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-slate-500">Servings</span>
      <div className="flex items-center rounded-lg border border-slate-200 bg-white">
        <button
          onClick={() => setServings(Math.max(1, servings - 1))}
          className="grid h-8 w-8 place-items-center text-slate-600 hover:text-brand-700 disabled:opacity-40"
          disabled={servings <= 1}
          aria-label="Decrease servings"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-8 text-center text-sm font-semibold text-slate-900">
          {servings}
        </span>
        <button
          onClick={() => setServings(Math.min(12, servings + 1))}
          className="grid h-8 w-8 place-items-center text-slate-600 hover:text-brand-700 disabled:opacity-40"
          disabled={servings >= 12}
          aria-label="Increase servings"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function Meta({
  icon,
  value,
  label,
  highlight,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl px-2 py-2.5 ${
        highlight ? "bg-brand-50 text-brand-700" : "bg-slate-50 text-slate-600"
      }`}
    >
      <div className="flex items-center justify-center gap-1 font-bold">
        {icon}
        {value}
      </div>
      <div className="text-[11px] uppercase tracking-wide text-slate-400">
        {label}
      </div>
    </div>
  );
}

function NutrientRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-slate-50 px-3 py-2">
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="font-semibold text-slate-900">{value}</dd>
    </div>
  );
}
