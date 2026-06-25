import type { Ingredient, Recipe } from "./types";
import type { MealType, TimeBucket } from "./constants";

/** The raw shape stored in the database (list fields are JSON strings). */
export type RecipeRow = {
  id: string;
  slug: string;
  name: string;
  description: string;
  mealType: string;
  timeBucket: string;
  timeMinutes: number;
  baseServings: number;
  protein: number;
  calories: number;
  carbs: number;
  fat: number;
  ingredients: string;
  steps: string;
  tags: string;
  featured: boolean;
};

function safeParseArray<T>(value: string): T[] {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

/** Convert a database row into a fully typed, UI-ready recipe. */
export function parseRecipe(row: RecipeRow): Recipe {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    mealType: row.mealType as MealType,
    timeBucket: row.timeBucket as TimeBucket,
    timeMinutes: row.timeMinutes,
    baseServings: row.baseServings,
    protein: row.protein,
    calories: row.calories,
    carbs: row.carbs,
    fat: row.fat,
    ingredients: safeParseArray<Ingredient>(row.ingredients),
    steps: safeParseArray<string>(row.steps),
    tags: safeParseArray<string>(row.tags),
    featured: row.featured,
  };
}

/** Round a scaled quantity to a sensible, human-friendly precision. */
export function scaleQuantity(
  quantity: number,
  baseServings: number,
  desiredServings: number,
): number {
  if (baseServings <= 0) return quantity;
  const scaled = (quantity * desiredServings) / baseServings;
  // Keep up to two decimals but drop floating point noise.
  return Math.round(scaled * 100) / 100;
}

const FRACTIONS: Array<[number, string]> = [
  [0.25, "¼"],
  [0.33, "⅓"],
  [0.5, "½"],
  [0.66, "⅔"],
  [0.75, "¾"],
];

/** Format a number using common cooking fractions (e.g. 1.5 -> "1½"). */
export function formatQuantity(value: number): string {
  if (value === 0) return "";
  const whole = Math.floor(value);
  const remainder = Math.round((value - whole) * 100) / 100;

  let fraction = "";
  for (const [decimal, glyph] of FRACTIONS) {
    if (Math.abs(remainder - decimal) < 0.05) {
      fraction = glyph;
      break;
    }
  }

  if (fraction) {
    return whole > 0 ? `${whole}${fraction}` : fraction;
  }
  // No clean fraction: show a trimmed decimal.
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0+$/, "");
}

/** Build a display string for an ingredient at a given serving count. */
export function formatIngredient(
  ingredient: Ingredient,
  baseServings: number,
  desiredServings: number,
): string {
  if (ingredient.quantity === 0) {
    return ingredient.unit
      ? `${ingredient.name} (${ingredient.unit})`
      : ingredient.name;
  }
  const scaled = scaleQuantity(ingredient.quantity, baseServings, desiredServings);
  const qty = formatQuantity(scaled);
  const unit = ingredient.unit ? ` ${ingredient.unit}` : "";
  return `${qty}${unit} ${ingredient.name}`.trim();
}
