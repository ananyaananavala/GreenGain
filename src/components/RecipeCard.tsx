"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Bookmark, Clock, Users, Flame, Star } from "lucide-react";
import type { RecipeWithState } from "@/lib/types";
import { toggleFavorite, toggleSaved } from "@/lib/api";

const MEAL_COLORS: Record<string, string> = {
  Breakfast: "bg-amber-100 text-amber-800",
  Lunch: "bg-sky-100 text-sky-800",
  Dinner: "bg-violet-100 text-violet-800",
  Snack: "bg-rose-100 text-rose-800",
};

type Props = {
  recipe: RecipeWithState;
  clientId: string | null;
  /** Preferred serving size to carry into the detail page. */
  servings?: number;
  onToggleFavorite?: (recipeId: string, active: boolean) => void;
  onToggleSaved?: (recipeId: string, active: boolean) => void;
};

export default function RecipeCard({
  recipe,
  clientId,
  servings,
  onToggleFavorite,
  onToggleSaved,
}: Props) {
  const detailHref = servings
    ? `/recipes/${recipe.slug}?servings=${servings}`
    : `/recipes/${recipe.slug}`;
  const [isFavorite, setIsFavorite] = useState(recipe.isFavorite);
  const [isSaved, setIsSaved] = useState(recipe.isSaved);
  const [pending, setPending] = useState(false);

  async function handleFavorite() {
    if (!clientId || pending) return;
    setPending(true);
    const next = !isFavorite;
    setIsFavorite(next); // optimistic
    try {
      const active = await toggleFavorite(clientId, recipe.id);
      setIsFavorite(active);
      onToggleFavorite?.(recipe.id, active);
    } catch {
      setIsFavorite(!next); // revert
    } finally {
      setPending(false);
    }
  }

  async function handleSaved() {
    if (!clientId || pending) return;
    setPending(true);
    const next = !isSaved;
    setIsSaved(next); // optimistic
    try {
      const active = await toggleSaved(clientId, recipe.id);
      setIsSaved(active);
      onToggleSaved?.(recipe.id, active);
    } catch {
      setIsSaved(!next); // revert
    } finally {
      setPending(false);
    }
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md">
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              MEAL_COLORS[recipe.mealType] ?? "bg-slate-100 text-slate-700"
            }`}
          >
            {recipe.mealType}
          </span>
          {recipe.featured && (
            <span className="flex items-center gap-1 text-xs font-medium text-amber-600">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              Featured
            </span>
          )}
        </div>

        <Link href={detailHref} className="group/title">
          <h3 className="text-lg font-bold leading-snug text-slate-900 group-hover/title:text-brand-700">
            {recipe.name}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 text-sm text-slate-500">
          {recipe.description}
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <Stat icon={<Flame className="h-4 w-4" />} value={`${recipe.protein}g`} label="protein" highlight />
          <Stat icon={<Clock className="h-4 w-4" />} value={`${recipe.timeMinutes}m`} label="time" />
          <Stat icon={<Users className="h-4 w-4" />} value={`${recipe.baseServings}`} label="serves" />
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-slate-100 p-3">
        <button
          type="button"
          onClick={handleFavorite}
          disabled={!clientId || pending}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${
            isFavorite
              ? "bg-rose-500 text-white hover:bg-rose-600"
              : "bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-rose-600"
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
          {isFavorite ? "Favorited" : "Favorite"}
        </button>
        <button
          type="button"
          onClick={handleSaved}
          disabled={!clientId || pending}
          aria-pressed={isSaved}
          aria-label={isSaved ? "Remove from saved" : "Save for later"}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${
            isSaved
              ? "bg-brand-600 text-white hover:bg-brand-700"
              : "bg-slate-100 text-slate-600 hover:bg-brand-50 hover:text-brand-700"
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
          {isSaved ? "Saved" : "Save"}
        </button>
      </div>
    </article>
  );
}

function Stat({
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
      className={`rounded-xl px-2 py-2 ${
        highlight ? "bg-brand-50 text-brand-700" : "bg-slate-50 text-slate-600"
      }`}
    >
      <div className="flex items-center justify-center gap-1 font-semibold">
        {icon}
        {value}
      </div>
      <div className="text-[11px] uppercase tracking-wide text-slate-400">
        {label}
      </div>
    </div>
  );
}
