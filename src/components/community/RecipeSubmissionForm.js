"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function RecipeSubmissionForm({ isOpen, onClose, onSubmitSuccess }) {
  const { user } = useAuth();
  const [recipeName, setRecipeName] = useState("");
  const [cookingTime, setCookingTime] = useState(25);
  const [servings, setServings] = useState(4);
  const [cuisine, setCuisine] = useState("Italian");
  const [ingredientsText, setIngredientsText] = useState("");
  const [stepsText, setStepsText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!recipeName.trim() || !ingredientsText.trim() || !stepsText.trim()) return;

    setLoading(true);

    const ingredients = ingredientsText
      .split("\n")
      .map((i) => i.trim())
      .filter(Boolean);

    const steps = stepsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const newRecipe = {
      id: `community-${Date.now()}`,
      recipeName,
      cookingTime: Number(cookingTime),
      servings: Number(servings),
      cuisine,
      ingredients,
      steps,
      author: {
        name: user?.displayName || user?.email?.split("@")[0] || "Chef Anon",
        avatar: user?.photoURL || "👨‍🍳",
        uid: user?.uid || "anon-id",
      },
      rating: 5.0,
      reviewsCount: 1,
      status: "pending", // Moderation status
      createdAt: new Date().toISOString(),
    };

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      onSubmitSuccess?.(newRecipe);
    }, 600);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setRecipeName("");
    setIngredientsText("");
    setStepsText("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white border-2 border-dark rounded-2xl max-w-lg w-full p-6 card-shadow relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-cream border-2 border-dark font-bold hover:bg-brand-orange hover:text-white transition-all text-xs"
        >
          ✕
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-brand-green border-2 border-dark rounded-full flex items-center justify-center text-3xl mx-auto btn-shadow">
              🎉
            </div>
            <h3 className="text-2xl font-serif font-bold text-dark">Recipe Submitted!</h3>
            <p className="text-xs text-gray-600 font-medium max-w-sm mx-auto leading-relaxed">
              Your recipe <strong>"{recipeName}"</strong> has been submitted to our community moderation queue with status <span className="px-2 py-0.5 bg-brand-yellow text-dark rounded-full font-bold">pending</span>. It will be published shortly!
            </p>
            <button
              onClick={handleResetAndClose}
              className="px-6 py-2.5 bg-dark text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-brand-orange transition-all"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b-2 border-dark/10">
              <div className="w-10 h-10 bg-brand-orange border-2 border-dark rounded-xl flex items-center justify-center text-xl text-white btn-shadow-sm">
                👨‍🍳
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold">Share Your Recipe</h3>
                <p className="text-xs text-gray-500">Publish your dish to the What's Cookin' community</p>
              </div>
            </div>

            {/* Recipe Title */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                Recipe Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Grandma's Secret Tuscan Chicken Pasta"
                value={recipeName}
                onChange={(e) => setRecipeName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>

            {/* Cuisine, Prep Time & Servings */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                  Cuisine
                </label>
                <select
                  value={cuisine}
                  onChange={(e) => setCuisine(e.target.value)}
                  className="w-full px-2.5 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-bold focus:outline-none"
                >
                  <option value="Italian">Italian</option>
                  <option value="Indian">Indian</option>
                  <option value="Mexican">Mexican</option>
                  <option value="Asian">Asian</option>
                  <option value="American">American</option>
                  <option value="Mediterranean">Mediterranean</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                  Prep Time (min)
                </label>
                <input
                  type="number"
                  min="5"
                  max="300"
                  value={cookingTime}
                  onChange={(e) => setCookingTime(e.target.value)}
                  className="w-full px-2.5 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-bold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                  Servings
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={servings}
                  onChange={(e) => setServings(e.target.value)}
                  className="w-full px-2.5 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-bold focus:outline-none"
                />
              </div>
            </div>

            {/* Ingredients (One per line) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                Ingredients (One item per line) *
              </label>
              <textarea
                required
                rows={3}
                placeholder="2 cups fettuccine pasta&#10;3 cloves garlic, minced&#10;1 tbsp olive oil"
                value={ingredientsText}
                onChange={(e) => setIngredientsText(e.target.value)}
                className="w-full p-3 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>

            {/* Step-by-Step Directions */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                Directions (One step per line) *
              </label>
              <textarea
                required
                rows={3}
                placeholder="Boil pasta according to package instructions.&#10;Sauté garlic in olive oil for 1 min.&#10;Toss pasta into skillet and serve hot."
                value={stepsText}
                onChange={(e) => setStepsText(e.target.value)}
                className="w-full p-3 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
            >
              {loading ? "Submitting…" : "Publish to Community Queue ✨"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
