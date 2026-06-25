# 🌱 GreenGain

**Find high-protein vegetarian recipes that fit your schedule.**

GreenGain helps you discover protein-packed vegetarian meals by **meal type**,
**how much time** you have, and **how many people** you're feeding. Save the
recipes you love, bookmark others to cook later, and scale ingredient amounts to
any serving size.

> I started GreenGain because, after moving away to college, I realized how hard
> it is to find good vegetarian food with enough protein. This is the full-stack
> version of that idea.

---

## ✨ Features

- **Smart filtering** — search by keyword and filter recipes by meal type and cook time.
- **Real recipe detail pages** — full ingredient lists, step-by-step instructions, and nutrition (protein, calories, carbs, fat).
- **Serving scaler** — change the serving size and ingredient quantities update automatically.
- **Favorites & Save for later** — persisted in a database so your choices stick around.
- **Discover more (optional)** — pull extra vegetarian recipes from the Spoonacular API when an API key is provided.
- **Responsive, modern UI** — works great on phones and laptops.

## 🛠️ Tech stack

| Layer       | Technology                                  |
| ----------- | ------------------------------------------- |
| Framework   | [Next.js](https://nextjs.org) (App Router)  |
| Language    | TypeScript                                  |
| UI          | React 19 + Tailwind CSS v4 + lucide icons   |
| API         | Next.js Route Handlers (`/app/api/*`)       |
| Database    | SQLite (local) → PostgreSQL / Supabase (prod) |
| ORM         | [Prisma](https://www.prisma.io)             |
| Hosting     | [Vercel](https://vercel.com) (free tier)    |

## 🚀 Getting started (local development)

### Prerequisites

- [Node.js](https://nodejs.org) 18.18 or newer
- npm (comes with Node)

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Create your environment file
cp .env.example .env

# 3. Create the local database and load the recipes
npm run db:push
npm run db:seed

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Useful scripts

| Command            | What it does                                       |
| ------------------ | -------------------------------------------------- |
| `npm run dev`      | Start the development server                        |
| `npm run build`    | Build for production                                |
| `npm run start`    | Run the production build                            |
| `npm run db:push`  | Sync the database with the Prisma schema            |
| `npm run db:seed`  | Load the curated recipes into the database          |
| `npm run db:studio`| Open Prisma Studio to browse the database visually  |

## 🗂️ Project structure

```
prisma/
  schema.prisma      # Database models (Recipe, Favorite, SavedRecipe)
  seedData.ts        # The curated recipe dataset
  seed.ts            # Script that loads recipes into the database
src/
  app/
    page.tsx              # Home (hero + filters + featured)
    recipes/page.tsx      # Search results
    recipes/[slug]/page.tsx  # Recipe detail
    favorites/page.tsx    # Saved favorites
    saved/page.tsx        # Saved for later
    api/                  # Backend API route handlers
  components/             # React UI components
  lib/                    # Database client, types, helpers
```

## ☁️ Deployment (free)

GreenGain deploys for free on **Vercel** with a free **Supabase** Postgres database.

1. Push this repo to GitHub.
2. Create a free Postgres database on [Supabase](https://supabase.com) and copy its connection string.
3. In `prisma/schema.prisma`, change the datasource `provider` from `"sqlite"` to `"postgresql"`.
4. Import the repo on [Vercel](https://vercel.com) and add a `DATABASE_URL` environment variable (the Supabase connection string).
5. After the first deploy, run `npm run db:push` and `npm run db:seed` against the production database to create the tables and load recipes.

See the in-app comments in `prisma/schema.prisma` and `.env.example` for the exact connection-string format.

## 🔑 Optional: external recipe API

Set `SPOONACULAR_API_KEY` in your environment (get a free key at
[spoonacular.com/food-api](https://spoonacular.com/food-api)) to enable the
"Discover more" feature. The app works fully without it.

## 📄 License

Released under the MIT License. Recipes and nutrition values are approximate and
provided for general guidance.
