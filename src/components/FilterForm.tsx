"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, Utensils, Clock, Users, ArrowRight } from "lucide-react";
import { MEAL_TYPES, TIME_BUCKETS, SERVING_OPTIONS } from "@/lib/constants";

type Props = {
  initial?: {
    mealType?: string;
    time?: string;
    servings?: string;
    q?: string;
  };
  compact?: boolean;
};

export default function FilterForm({ initial, compact }: Props) {
  const router = useRouter();
  const [mealType, setMealType] = useState(initial?.mealType ?? "");
  const [time, setTime] = useState(initial?.time ?? "");
  const [servings, setServings] = useState(initial?.servings ?? "2");
  const [q, setQ] = useState(initial?.q ?? "");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (mealType) params.set("mealType", mealType);
    if (time) params.set("time", time);
    if (servings) params.set("servings", servings);
    if (q.trim()) params.set("q", q.trim());
    router.push(`/recipes?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full rounded-3xl border border-brand-100 bg-white/90 p-5 shadow-lg shadow-brand-900/5 backdrop-blur sm:p-6 ${
        compact ? "" : "mx-auto max-w-3xl"
      }`}
    >
      <div className="mb-4">
        <label className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
          <Search className="h-4 w-4 text-brand-600" />
          Search
        </label>
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try 'tofu', 'lentil', 'high-protein'..."
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-200"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field label="Meal type" icon={<Utensils className="h-4 w-4 text-brand-600" />}>
          <select
            value={mealType}
            onChange={(e) => setMealType(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 focus:border-brand-400 focus:ring-2 focus:ring-brand-200"
          >
            <option value="">Any meal</option>
            {MEAL_TYPES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Time" icon={<Clock className="h-4 w-4 text-brand-600" />}>
          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 focus:border-brand-400 focus:ring-2 focus:ring-brand-200"
          >
            <option value="">Any time</option>
            {TIME_BUCKETS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Servings" icon={<Users className="h-4 w-4 text-brand-600" />}>
          <select
            value={servings}
            onChange={(e) => setServings(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 focus:border-brand-400 focus:ring-2 focus:ring-brand-200"
          >
            {SERVING_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s} {s === 1 ? "person" : "people"}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <button
        type="submit"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
      >
        Find Recipes
        <ArrowRight className="h-5 w-5" />
      </button>
    </form>
  );
}

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
        {icon}
        {label}
      </label>
      {children}
    </div>
  );
}
