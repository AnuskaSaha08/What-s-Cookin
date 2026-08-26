"use client";

import Link from "next/link";
import RecipeCard from "@/components/generate/RecipeCard";

export default function FavoritesList({
  recipes = [],
  activeCollection = "All",
  onUnsaveRecipe,
}) {
  const filteredRecipes = recipes.filter((r) => {
    if (activeCollection === "All") return true;
    return r.collection === activeCollection;
  });

  if (filteredRecipes.length === 0) {
    return (
      <div className="text-center py-16 bg-white border-2 border-dark rounded-2xl card-shadow space-y-4">
        <div className="w-20 h-20 bg-brand-yellow/30 border-2 border-dark rounded-2xl flex items-center justify-center mx-auto text-4xl">
          🔖
        </div>
        <div>
          <h3 className="text-xl font-serif font-bold mb-1 text-dark">No Saved Recipes Yet</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto font-medium">
            {activeCollection === "All"
              ? "You haven't bookmarked any recipes yet. Generate some recipes and click the heart icon on any card to save it to your personal collection!"
              : `No recipes saved under "${activeCollection}".`}
          </p>
        </div>
        <div className="pt-2">
          <Link
            href="/generate"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all"
            id="explore-recipes-cta"
          >
            <span>✨ Generate &amp; Discover Recipes</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredRecipes.map((recipe, index) => (
        <RecipeCard
          key={recipe.id || recipe.recipeName || index}
          recipe={recipe}
          index={index}
          isSaved={true}
          onSave={() => onUnsaveRecipe?.(recipe.id || recipe.recipeName)}
        />
      ))}
    </div>
  );
}
