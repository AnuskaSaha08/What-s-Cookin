"use client";

import { useState, useEffect } from "react";
import LeftoverInput from "@/components/leftovers/LeftoverInput";
import LeftoverResultsView from "@/components/leftovers/LeftoverResultsView";

export default function LeftoversPage() {
  const [leftovers, setLeftovers] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const savedLeftovers = JSON.parse(localStorage.getItem("last_leftovers_input") || "[]");
        const savedSuggestions = JSON.parse(localStorage.getItem("last_leftover_suggestions") || "[]");
        if (Array.isArray(savedLeftovers) && savedLeftovers.length > 0) {
          setLeftovers(savedLeftovers);
        }
        if (Array.isArray(savedSuggestions) && savedSuggestions.length > 0) {
          setSuggestions(savedSuggestions);
        }
      } catch (e) {}
    }
  }, []);

  const handleOptimize = async () => {
    if (leftovers.length === 0) return;
    setLoading(true);
    setError("");
    setSuggestions([]);

    try {
      const res = await fetch("/api/leftovers/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leftovers }),
      });

      if (res.status === 429) {
        setError("Too many requests. Please wait a moment before trying again.");
        return;
      }

      const result = await res.json();

      if (!res.ok) {
        setError(result?.error || "Unable to generate recipes from these leftovers. Try adjusting your input!");
        return;
      }

      const recipeList = Array.isArray(result?.recipes)
        ? result.recipes
        : (Array.isArray(result) ? result : [result]);

      setSuggestions(recipeList);

      if (typeof window !== "undefined" && recipeList.length > 0) {
        try {
          localStorage.setItem("last_leftovers_input", JSON.stringify(leftovers));
          localStorage.setItem("last_leftover_suggestions", JSON.stringify(recipeList));

          const existing = JSON.parse(localStorage.getItem("generated_recipes") || "[]");
          const updated = [
            ...recipeList,
            ...existing.filter((r) => !recipeList.some((g) => g.recipeName === r.recipeName)),
          ];
          localStorage.setItem("generated_recipes", JSON.stringify(updated.slice(0, 30)));
        } catch (e) {}
      }
    } catch (err) {
      console.error("Error in handleOptimize:", err);
      setError("Unable to generate recipes from these leftovers. Try adjusting your input!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative pb-16">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/15 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-brand-green/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 py-8 max-w-5xl space-y-8">
        {/* Header */}
        <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-green border-2 border-dark rounded-xl flex items-center justify-center text-2xl text-dark btn-shadow-sm">
              ♻️
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-dark">
                Leftover Food Optimizer
              </h1>
              <p className="text-xs md:text-sm text-gray-500 font-medium mt-0.5">
                Turn leftover meals and excess food items into delicious zero-waste dishes
              </p>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="space-y-4">
          <LeftoverInput leftovers={leftovers} setLeftovers={setLeftovers} />

          <button
            onClick={handleOptimize}
            disabled={leftovers.length === 0 || loading}
            className="w-full py-4 bg-brand-orange text-white border-2 border-dark rounded-xl text-sm font-bold btn-shadow hover:bg-orange-600 disabled:opacity-40 transition-all flex items-center justify-center gap-2"
            id="optimize-leftovers-btn"
          >
            {loading ? (
              <>
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>AI Chef is Transforming Your Leftovers…</span>
              </>
            ) : (
              <span>✨ Transform Leftovers into Recipes ({leftovers.length})</span>
            )}
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border-2 border-red-300 rounded-xl text-xs font-bold text-red-600 flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Results */}
        {suggestions.length > 0 && (
          <LeftoverResultsView recipes={suggestions} userLeftovers={leftovers} />
        )}
      </div>
    </main>
  );
}
