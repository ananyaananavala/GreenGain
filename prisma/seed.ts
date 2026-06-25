import { PrismaClient } from "@prisma/client";
import { seedRecipes } from "./seedData";

const prisma = new PrismaClient();

async function main() {
  console.log(`Seeding ${seedRecipes.length} recipes...`);

  for (const recipe of seedRecipes) {
    const data = {
      name: recipe.name,
      description: recipe.description,
      mealType: recipe.mealType,
      timeBucket: recipe.timeBucket,
      timeMinutes: recipe.timeMinutes,
      baseServings: recipe.baseServings,
      protein: recipe.protein,
      calories: recipe.calories,
      carbs: recipe.carbs,
      fat: recipe.fat,
      ingredients: JSON.stringify(recipe.ingredients),
      steps: JSON.stringify(recipe.steps),
      tags: JSON.stringify(recipe.tags),
      featured: recipe.featured ?? false,
    };

    // Upsert by slug so the seed is safe to run repeatedly.
    await prisma.recipe.upsert({
      where: { slug: recipe.slug },
      create: { slug: recipe.slug, ...data },
      update: data,
    });
  }

  const count = await prisma.recipe.count();
  console.log(`Done. Database now contains ${count} recipes.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
