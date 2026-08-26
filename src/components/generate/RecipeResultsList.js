"use client";

import { AnimatePresence, motion } from "framer-motion";
import RecipeCard from "./RecipeCard";

export default function RecipeResultsList({
  recipes,
  userIngredients,
  onSaveRecipe,
}) {
  if (!recipes || recipes.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-16"
      >
        <div className="w-24 h-24 bg-brand-yellow/20 border-2 border-dark rounded-2xl flex items-center justify-center mx-auto mb-6 text-5xl">
          🍳
        </div>
        <h3 className="text-xl font-serif font-bold mb-2">No recipes yet</h3>
        <p className="text-sm text-gray-500 max-w-sm mx-auto">
          Add some ingredients above and hit{" "}
          <span className="font-bold text-brand-orange">Generate Recipes</span>{" "}
          to see AI-crafted dishes appear here.
        </p>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Results header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-green/30 border-2 border-dark rounded-xl flex items-center justify-center text-xl">
            ✨
          </div>
          <div>
            <h2 className="text-lg font-bold">
              {recipes.length} Recipe{recipes.length !== 1 ? "s" : ""} Found
            </h2>
            <p className="text-xs text-gray-500">
              AI-generated based on your ingredients
            </p>
          </div>
        </div>
      </motion.div>

      {/* Cards Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key="results-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {recipes.map((recipe, index) => (
            <RecipeCard
              key={`${recipe.recipeName}-${index}`}
              recipe={recipe}
              userIngredients={userIngredients}
              index={index}
              onSave={onSaveRecipe}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
