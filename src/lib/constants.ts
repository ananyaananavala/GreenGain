export const MEAL_TYPES = ["Breakfast", "Lunch", "Dinner", "Snack"] as const;
export type MealType = (typeof MEAL_TYPES)[number];

export const TIME_BUCKETS = [
  "Under 15 min",
  "15-30 min",
  "30-45 min",
  "45-60 min",
  "60-90 min",
] as const;
export type TimeBucket = (typeof TIME_BUCKETS)[number];

// Upper bound (in minutes) for each bucket, used when filtering by "max time".
export const TIME_BUCKET_MAX_MINUTES: Record<TimeBucket, number> = {
  "Under 15 min": 15,
  "15-30 min": 30,
  "30-45 min": 45,
  "45-60 min": 60,
  "60-90 min": 90,
};

export const SERVING_OPTIONS = [1, 2, 3, 4, 5, 6] as const;
