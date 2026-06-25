import type { MealType, TimeBucket } from "./constants";

export type Ingredient = {
  name: string;
  /** Quantity for the recipe's base serving count. 0 means "to taste". */
  quantity: number;
  unit: string;
};

/** A fully parsed recipe ready to render in the UI. */
export type Recipe = {
  id: string;
  slug: string;
  name: string;
  description: string;
  mealType: MealType;
  timeBucket: TimeBucket;
  timeMinutes: number;
  baseServings: number;
  protein: number;
  calories: number;
  carbs: number;
  fat: number;
  ingredients: Ingredient[];
  steps: string[];
  tags: string[];
  featured: boolean;
};

/** Recipe enriched with the current client's favorite / saved state. */
export type RecipeWithState = Recipe & {
  isFavorite: boolean;
  isSaved: boolean;
};
