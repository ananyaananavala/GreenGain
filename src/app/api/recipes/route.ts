import { NextResponse } from "next/server";
import {
  getRecipes,
  getClientState,
  withClientState,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const mealType = searchParams.get("mealType") ?? undefined;
  const timeBucket = searchParams.get("time") ?? undefined;
  const query = searchParams.get("q") ?? undefined;
  const clientId = searchParams.get("clientId") ?? undefined;

  const recipes = await getRecipes({ mealType, timeBucket, query });
  const state = await getClientState(clientId);

  return NextResponse.json({ recipes: withClientState(recipes, state) });
}
