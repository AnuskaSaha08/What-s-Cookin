"use client";

import RecipeCard from "@/components/generate/RecipeCard";

export default function LeftoverResultsView({ recipes, recipe, userLeftovers = [] }) {
  const recipeList = Array.isArray(recipes)
    ? recipes
    : (recipe ? [recipe] : []);

  if (recipeList.length === 0) return null;

  return (
    <div className="space-y-6">
      {/* 100% Leftover Utilization Header */}
      <div className="bg-white border-2 border-dark rounded-2xl p-5 card-shadow flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-green border-2 border-dark rounded-xl flex items-center justify-center text-xl text-dark btn-shadow-sm">
            🌱
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold">Zero-Waste Transformation Options</h3>
              <span className="px-2.5 py-0.5 bg-brand-green text-dark border border-dark rounded-full text-xs font-extrabold">
                {recipeList.length} Options Created
              </span>
            </div>
            <p className="text-xs text-gray-500 font-medium">
              Engineered to make the best meal out of: <span className="font-bold text-dark">{userLeftovers.join(", ")}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Food Safety Warning Box */}
      <div className="p-4 bg-amber-50 border-2 border-amber-300 rounded-2xl flex items-start gap-3">
        <span className="text-xl">⚠️</span>
        <div className="text-xs text-amber-900 space-y-1">
          <p className="font-extrabold uppercase tracking-wider">Food Safety Advisory</p>
          <p className="font-medium leading-relaxed">
            Always ensure previously cooked foods are stored under 40°F (4°C) and consumed within 3–4 days.
            Reheat poultry, meats, and seafood thoroughly to an internal temperature of at least 165°F (74°C) before eating.
          </p>
        </div>
      </div>

      {/* Recipe Suggestion Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recipeList.map((rec, idx) => (
          <RecipeCard key={`${rec.recipeName}-${idx}`} recipe={rec} userIngredients={userLeftovers} index={idx} source="leftovers" />
        ))}
      </div>
    </div>
  );
}
