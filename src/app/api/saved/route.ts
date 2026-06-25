import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSavedRecipes } from "@/lib/queries";

export const dynamic = "force-dynamic";

// List the client's saved-for-later recipes.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const clientId = searchParams.get("clientId");
  if (!clientId) {
    return NextResponse.json({ recipes: [] });
  }
  const recipes = await getSavedRecipes(clientId);
  return NextResponse.json({ recipes });
}

// Toggle a recipe in the client's saved-for-later list.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const clientId: string | undefined = body?.clientId;
  const recipeId: string | undefined = body?.recipeId;

  if (!clientId || !recipeId) {
    return NextResponse.json(
      { error: "clientId and recipeId are required" },
      { status: 400 },
    );
  }

  const existing = await prisma.savedRecipe.findUnique({
    where: { clientId_recipeId: { clientId, recipeId } },
  });

  if (existing) {
    await prisma.savedRecipe.delete({ where: { id: existing.id } });
    return NextResponse.json({ active: false });
  }

  await prisma.savedRecipe.create({ data: { clientId, recipeId } });
  return NextResponse.json({ active: true });
}
