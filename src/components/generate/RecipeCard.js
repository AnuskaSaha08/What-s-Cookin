"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Badge from "@/components/ui/Badge";

const PANTRY_STAPLES = new Set([
  "salt", "black pepper", "pepper", "oil", "cooking oil", "olive oil", "vegetable oil", 
  "sesame oil", "mustard oil", "ghee", "butter", "water", "garlic", "onion", 
  "ginger", "ginger-garlic paste", "turmeric", "chili powder", "red chili powder", 
  "cumin", "garam masala", "coriander", "paprika", "herbs", "curry leaves", 
  "mustard seeds", "cumin seeds"
]);

function computeMatch(userIngredients = [], recipeIngredients = []) {
  const userList = userIngredients.map((i) => i.toLowerCase().trim()).filter(Boolean);
  if (userList.length === 0 || recipeIngredients.length === 0) {
    return { percentage: 100, missing: [], matched: 0, total: 0 };
  }

  // 1. Calculate how many of the user's input ingredients are used in the recipe
  let userMatchedCount = 0;
  for (const ui of userList) {
    const uiWords = ui.split(/\s+/).filter((w) => w.length > 2);
    const isMatched = recipeIngredients.some((ri) => {
      const riLower = ri.toLowerCase();
      return riLower.includes(ui) || uiWords.some((w) => riLower.includes(w));
    });
    if (isMatched) userMatchedCount++;
  }

  const percentage = Math.min(100, Math.round((userMatchedCount / userList.length) * 100));

  // 2. Identify missing non-staple ingredients
  const missing = [];
  for (const ri of recipeIngredients) {
    const riLower = ri.toLowerCase();
    const isUserMatched = userList.some((ui) => {
      const uiWords = ui.split(/\s+/).filter((w) => w.length > 2);
      return riLower.includes(ui) || uiWords.some((w) => riLower.includes(w));
    });

    if (!isUserMatched) {
      const cleanName = ri
        .replace(/^[\d\/\.\s]+(cup|cups|tbsp|tsp|oz|lb|g|kg|ml|l|cloves?|pieces?|slices?|whole|cans?|tablespoons?|teaspoons?|head|bunch)?\s*/i, "")
        .trim()
        .toLowerCase();
      
      const isStaple = [...PANTRY_STAPLES].some((staple) => cleanName.includes(staple));
      if (!isStaple && cleanName.length > 0) {
        // Capitalize for display
        missing.push(cleanName.charAt(0).toUpperCase() + cleanName.slice(1));
      }
    }
  }

  return { percentage, missing, matched: userMatchedCount, total: userList.length };
}

const difficultyColors = {
  Easy: "green",
  Medium: "yellow",
  Hard: "orange",
};

export default function RecipeCard({
  recipe,
  userIngredients = [],
  index = 0,
  onSave,
  isSaved = false,
  source = "home",
}) {
  const [saved, setSaved] = useState(isSaved);
  const match = computeMatch(userIngredients, recipe.ingredients || []);

  const handleSave = () => {
    setSaved(!saved);
    onSave?.(recipe, !saved);
  };

  const recipeSlug = recipe.recipeName ? encodeURIComponent(recipe.recipeName.toLowerCase().replace(/\s+/g, "-")) : "demo-1";
  const recipeLink = `/recipes/${recipeSlug}?source=${source}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.12, ease: "easeOut" }}
      className="bg-white border-2 border-dark rounded-2xl overflow-hidden card-shadow flex flex-col"
    >
      {/* Card Header — Color accent bar */}
      <div className="h-2 bg-gradient-to-r from-brand-orange via-brand-yellow to-brand-green" />

      <div className="p-5 flex flex-col flex-1">
        {/* Top row: name + save */}
        <div className="flex items-start justify-between mb-3">
          <Link href={recipeLink} className="hover:text-brand-orange transition-colors">
            <h3 className="text-lg font-serif font-bold leading-tight pr-2">
              {recipe.recipeName}
            </h3>
          </Link>
          <button
            onClick={handleSave}
            className={`flex-shrink-0 w-9 h-9 rounded-full border-2 border-dark flex items-center justify-center transition-all ${
              saved
                ? "bg-brand-orange text-white btn-shadow-sm"
                : "bg-cream hover:bg-brand-orange/10"
            }`}
            aria-label={saved ? "Unsave recipe" : "Save recipe"}
            id={`save-recipe-${index}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill={saved ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        {/* Meta badges row */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <Badge color={difficultyColors[recipe.difficulty] || "dark"}>
            {recipe.difficulty}
          </Badge>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-cream border border-dark/20 rounded-full text-xs font-bold">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {recipe.cookingTime} min
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-cream border border-dark/20 rounded-full text-xs font-bold">
            🍽️ {recipe.servings} servings
          </span>
        </div>

        {/* Ingredient Match % */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-gray-500">
              Ingredient Match
            </span>
            <span
              className={`text-sm font-extrabold ${
                match.percentage >= 80
                  ? "text-green-600"
                  : match.percentage >= 50
                    ? "text-yellow-600"
                    : "text-red-500"
              }`}
            >
              {match.percentage}%
            </span>
          </div>
          <div className="h-2.5 bg-cream border border-dark/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${match.percentage}%` }}
              transition={{ duration: 0.8, delay: index * 0.12 + 0.3, ease: "easeOut" }}
              className={`h-full rounded-full ${
                match.percentage >= 80
                  ? "bg-brand-green"
                  : match.percentage >= 50
                    ? "bg-brand-yellow"
                    : "bg-brand-orange"
              }`}
            />
          </div>
        </div>

        {/* Missing Ingredients Chips */}
        {match.missing.length > 0 && (
          <div className="mb-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">
              Missing Ingredients
            </p>
            <div className="flex flex-wrap gap-1">
              {match.missing.slice(0, 4).map((item) => (
                <span
                  key={item}
                  className="px-2 py-0.5 bg-red-50 border border-red-200 rounded-full text-[10px] font-bold text-red-500"
                >
                  {item}
                </span>
              ))}
              {match.missing.length > 4 && (
                <span className="px-2 py-0.5 bg-gray-100 border border-gray-200 rounded-full text-[10px] font-bold text-gray-500">
                  +{match.missing.length - 4} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Nutrition quick stats (pushed to bottom) */}
        <div className="mt-auto pt-4 border-t border-dark/10 space-y-3">
          <div className="grid grid-cols-4 gap-2 text-center">
            <div>
              <p className="text-sm font-extrabold text-brand-orange">
                {recipe.nutrition?.calories || "—"}
              </p>
              <p className="text-[10px] font-bold text-gray-400">kcal</p>
            </div>
            <div>
              <p className="text-sm font-extrabold text-blue-500">
                {recipe.nutrition?.protein || "—"}g
              </p>
              <p className="text-[10px] font-bold text-gray-400">protein</p>
            </div>
            <div>
              <p className="text-sm font-extrabold text-yellow-600">
                {recipe.nutrition?.carbs || "—"}g
              </p>
              <p className="text-[10px] font-bold text-gray-400">carbs</p>
            </div>
            <div>
              <p className="text-sm font-extrabold text-purple-500">
                {recipe.nutrition?.fat || "—"}g
              </p>
              <p className="text-[10px] font-bold text-gray-400">fat</p>
            </div>
          </div>

          <Link
            href={recipeLink}
            className="block w-full py-2 bg-cream border border-dark/20 rounded-xl text-xs font-bold text-center text-dark hover:bg-dark hover:text-white transition-all"
          >
            View Recipe &amp; Directions &rarr;
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
