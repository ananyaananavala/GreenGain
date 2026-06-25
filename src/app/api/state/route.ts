import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// Returns whether a single recipe is favorited / saved by the given client.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const clientId = searchParams.get("clientId");
  const recipeId = searchParams.get("recipeId");

  if (!clientId || !recipeId) {
    return NextResponse.json({ isFavorite: false, isSaved: false });
  }

  const [favorite, saved] = await Promise.all([
    prisma.favorite.findUnique({
      where: { clientId_recipeId: { clientId, recipeId } },
    }),
    prisma.savedRecipe.findUnique({
      where: { clientId_recipeId: { clientId, recipeId } },
    }),
  ]);

  return NextResponse.json({
    isFavorite: Boolean(favorite),
    isSaved: Boolean(saved),
  });
}
