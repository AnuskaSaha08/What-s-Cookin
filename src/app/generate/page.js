"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import IngredientInput from "@/components/generate/IngredientInput";
import RecipeFilters from "@/components/generate/RecipeFilters";
import RecipeResultsList from "@/components/generate/RecipeResultsList";
import RecipeSkeleton from "@/components/generate/RecipeSkeleton";

export default function GeneratePage() {
  const { user } = useAuth();
  const [ingredients, setIngredients] = useState([]);
  const [filters, setFilters] = useState({
    cuisine: "",
    dietType: [],
    spiceLevel: "",
    maxTime: 60,
    maxCalories: "",
  });
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasGenerated, setHasGenerated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleGenerate = async () => {
    if (ingredients.length === 0) return;

    // Check if user is logged in before allowing recipe generation
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    setLoading(true);
    setError("");
    setRecipes([]);

    try {
      const res = await fetch("/api/recipes/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ingredients,
          filters: {
            ...filters,
            maxCalories: filters.maxCalories || undefined,
          },
          count: 3,
        }),
      });

      if (res.status === 429) {
        setError("You're generating too fast! Please wait a moment and try again.");
        return;
      }

      if (!res.ok) {
        throw new Error("Failed to generate recipes");
      }

      const data = await res.json();
      const generatedList = data.recipes || [];
      setRecipes(generatedList);
      setHasGenerated(true);

      if (typeof window !== "undefined" && Array.isArray(generatedList) && generatedList.length > 0) {
        try {
          const existing = JSON.parse(localStorage.getItem("generated_recipes") || "[]");
          const updated = [
            ...generatedList,
            ...existing.filter((r) => !generatedList.some((g) => g.recipeName === r.recipeName)),
          ];
          localStorage.setItem("generated_recipes", JSON.stringify(updated.slice(0, 30)));
        } catch (e) {}
      }
    } catch (err) {
      console.error("Generation error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveRecipe = (recipe, isSaving) => {
    console.log(isSaving ? "Saving:" : "Unsaving:", recipe.recipeName);
  };

  return (
    <main className="min-h-screen relative">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/15 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-40 left-0 w-80 h-80 bg-brand-green/10 rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-brand-purple/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-green/30 border-2 border-dark rounded-full text-xs font-bold btn-shadow-sm mb-5">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            AI-Powered Recipe Generator
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-3">
            What's in Your{" "}
            <span className="text-brand-orange italic">Kitchen</span>?
          </h1>
          <p className="text-gray-500 text-base max-w-lg mx-auto">
            Add your available ingredients, set your preferences, and let our AI
            chef create personalized recipes just for you.
          </p>

          {!user && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border-2 border-amber-300 rounded-xl text-xs font-bold text-amber-900">
              <span>🔒 Sign in required to generate & save recipes</span>
              <Link href="/login" className="text-brand-orange underline">
                Sign In &rarr;
              </Link>
            </div>
          )}
        </motion.div>

        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-3xl mx-auto space-y-5 mb-10"
        >
          <IngredientInput
            ingredients={ingredients}
            setIngredients={setIngredients}
          />
          <RecipeFilters filters={filters} setFilters={setFilters} />

          {/* Generate Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGenerate}
            disabled={ingredients.length === 0 || loading}
            className={`w-full py-4 rounded-xl border-2 border-dark text-base font-bold transition-all ${
              ingredients.length === 0 || loading
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-brand-orange text-white btn-shadow hover:bg-orange-600"
            }`}
            id="generate-recipes-btn"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Generating Recipes…
              </span>
            ) : (
              <span>
                ✨ Generate Recipes
                {ingredients.length > 0 && (
                  <span className="ml-2 text-sm opacity-80">
                    ({ingredients.length} ingredient
                    {ingredients.length !== 1 ? "s" : ""})
                  </span>
                )}
              </span>
            )}
          </motion.button>
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto mb-8"
          >
            <div className="flex items-center gap-3 px-5 py-4 bg-red-50 border-2 border-red-300 rounded-xl">
              <span className="text-xl">⚠️</span>
              <p className="text-sm font-bold text-red-600">{error}</p>
            </div>
          </motion.div>
        )}

        {/* Results Section */}
        <div className="max-w-5xl mx-auto">
          {loading && <RecipeSkeleton count={3} />}
          {!loading && hasGenerated && (
            <RecipeResultsList
              recipes={recipes}
              userIngredients={ingredients}
              onSaveRecipe={handleSaveRecipe}
            />
          )}
          {!loading && !hasGenerated && (
            <RecipeResultsList
              recipes={[]}
              userIngredients={ingredients}
              onSaveRecipe={handleSaveRecipe}
            />
          )}
        </div>
      </div>

      {/* Auth Required Modal */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white border-2 border-dark rounded-2xl max-w-md w-full p-6 card-shadow text-center space-y-5 relative">
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-cream border border-dark text-xs font-bold hover:bg-brand-orange hover:text-white transition-all"
            >
              ✕
            </button>

            <div className="w-14 h-14 bg-brand-yellow border-2 border-dark rounded-2xl flex items-center justify-center text-3xl mx-auto btn-shadow-sm">
              🔒
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-serif font-bold text-dark">Sign In Required to Cook</h3>
              <p className="text-xs text-gray-600 font-medium leading-relaxed">
                Please sign in or create an account to start cooking with our AI Chef, save your favorite recipes, and generate personalized meal plans!
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <Link
                href="/login"
                className="w-full py-3 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all text-center"
              >
                Sign In &rarr;
              </Link>
              <Link
                href="/signup"
                className="w-full py-3 bg-cream border-2 border-dark rounded-xl text-xs font-bold hover:bg-gray-100 transition-all text-center"
              >
                Create Free Account
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
