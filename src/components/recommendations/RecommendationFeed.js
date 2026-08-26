"use client";

import { useState, useEffect } from "react";
import RecipeCard from "@/components/generate/RecipeCard";
import OnboardingModal from "./OnboardingModal";

function getTimeOfDaySignal() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) return { key: "morning", label: "🌄 Morning Breakfast & Smoothies", icon: "🍳" };
  if (hour >= 11 && hour < 16) return { key: "afternoon", label: "☀️ Afternoon Lunch Picks", icon: "🥗" };
  return { key: "evening", label: "🌙 Evening Comfort Dinners", icon: "🍲" };
}

const SAMPLE_RECS = [
  {
    recipeName: "Creamy Garlic Butter Mushroom Pasta",
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["8 oz fettuccine", "2 cups sliced mushrooms", "3 tbsp butter", "4 cloves garlic", "1/2 cup cream"],
    steps: ["Boil pasta", "Sauté mushrooms and garlic in butter", "Toss with cream sauce"],
    nutrition: { calories: 450, protein: 12, carbs: 54, fat: 20 },
  },
  {
    recipeName: "Spicy Tofu & Avocado Power Bowl",
    cookingTime: 15,
    difficulty: "Easy",
    servings: 1,
    ingredients: ["1 cup cooked quinoa", "200g firm tofu", "1 ripe avocado", "sriracha sauce", "edamame"],
    steps: ["Pan-sear tofu cubes", "Assemble quinoa, avocado slices, and edamame", "Drizzle sriracha"],
    nutrition: { calories: 380, protein: 22, carbs: 42, fat: 14 },
  },
  {
    recipeName: "Lemon Herb Grilled Chicken Bowl",
    cookingTime: 25,
    difficulty: "Medium",
    servings: 2,
    ingredients: ["2 chicken breasts", "1 lemon", "1 tbsp olive oil", "2 cups brown rice", "fresh parsley"],
    steps: ["Marinate chicken in lemon and olive oil", "Grill until golden", "Slice and serve over brown rice"],
    nutrition: { calories: 510, protein: 42, carbs: 46, fat: 12 },
  },
];

export default function RecommendationFeed() {
  const [timeSignal, setTimeSignal] = useState({ key: "evening", label: "🌙 Evening Comfort Dinners", icon: "🍲" });
  const [recipes, setRecipes] = useState(SAMPLE_RECS);
  const [loading, setLoading] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [userPrefs, setUserPrefs] = useState({ dietType: [], cuisine: ["Indian", "Italian"], goal: "Weight Loss" });

  useEffect(() => {
    const signal = getTimeOfDaySignal();
    setTimeSignal(signal);

    let activePrefs = { dietType: [], cuisine: ["Indian"], goal: "Weight Loss" };

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("user_kitchen_prefs");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed && typeof parsed === "object") {
            activePrefs = parsed;
          }
        } catch (e) {}
      }
    }

    setUserPrefs(activePrefs);
    fetchRecommendations(activePrefs, signal.key);
  }, []);

  const fetchRecommendations = async (prefsToUse = userPrefs, currentSignalKey = timeSignal.key) => {
    setLoading(true);
    try {
      const res = await fetch("/api/recipes/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          timeOfDay: currentSignalKey,
          userPreferences: prefsToUse,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.recipes && data.recipes.length > 0) {
          setRecipes(data.recipes);
        }
      }
    } catch (err) {
      console.warn("Recommendation API warning:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSavePreferences = (newPrefs) => {
    setUserPrefs(newPrefs);
    fetchRecommendations(newPrefs);
  };

  return (
    <section id="recommended" className="py-10">
      <div className="container mx-auto px-6 max-w-6xl space-y-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-yellow border-2 border-dark rounded-xl flex items-center justify-center text-xl btn-shadow-sm">
              {timeSignal.icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-serif font-bold text-dark">
                  Recommended For You
                </h2>
                <span className="px-2.5 py-0.5 bg-brand-orange text-white border border-dark rounded-full text-[10px] font-extrabold">
                  AI Smart Pick
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-0.5 flex flex-wrap items-center gap-1.5">
                <span>{timeSignal.label}</span>
                <span>&middot;</span>
                <span className="font-bold text-dark">
                  {userPrefs.cuisine?.length > 0 ? userPrefs.cuisine.join(", ") : "All Cuisines"}
                </span>
                {userPrefs.dietType?.length > 0 && (
                  <span className="px-2 py-0.5 bg-brand-green/30 text-dark border border-dark rounded-full text-[10px] font-extrabold">
                    🌱 {userPrefs.dietType.join(", ")}
                  </span>
                )}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOnboardingOpen(true)}
            className="px-4 py-2 bg-white border-2 border-dark rounded-xl text-xs font-bold hover:bg-brand-orange hover:text-white transition-all btn-shadow-sm flex items-center gap-1.5"
            id="customize-preferences-btn"
          >
            <span>Customize Preferences</span>
            <span>⚙️</span>
          </button>
        </div>

        {/* Recipe Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-64 bg-white border-2 border-dark/10 rounded-2xl p-5 skeleton-shimmer" />
            ))
          ) : (
            recipes.map((recipe, idx) => (
              <RecipeCard key={`${recipe.recipeName}-${idx}`} recipe={recipe} index={idx} source="home" />
            ))
          )}
        </div>
      </div>

      {/* Onboarding Preference Modal */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onSavePreferences={handleSavePreferences}
      />
    </section>
  );
}
