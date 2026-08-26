"use client";

import { useState } from "react";

const GOALS = [
  { id: "Weight Loss", label: "🔥 Weight Loss", desc: "Calorie deficit with balanced macros" },
  { id: "Maintenance", label: "⚖️ Maintenance", desc: "Balanced daily energy intake" },
  { id: "Muscle Gain", label: "💪 Muscle Gain", desc: "High protein & surplus calories" },
];

const DIETS = ["Vegetarian", "Vegan", "Gluten-Free", "Keto", "Dairy-Free", "High-Protein"];
const BUDGETS = [
  { id: "$", label: "💵 Budget Friendly" },
  { id: "$$", label: "💳 Moderate" },
  { id: "$$$", label: "💎 Premium / Gourmet" },
];
const CUISINES = ["Indian", "Italian", "Mexican", "Chinese", "Thai", "Mediterranean", "Japanese", "American"];

export default function MealPlanForm({ onGenerate, loading }) {
  const [goal, setGoal] = useState("Weight Loss");
  const [selectedDiets, setSelectedDiets] = useState([]);
  const [budget, setBudget] = useState("$$");
  const [selectedCuisines, setSelectedCuisines] = useState(["Indian", "Italian"]);

  const toggleDiet = (diet) => {
    if (selectedDiets.includes(diet)) {
      setSelectedDiets(selectedDiets.filter((d) => d !== diet));
    } else {
      setSelectedDiets([...selectedDiets, diet]);
    }
  };

  const toggleCuisine = (c) => {
    if (selectedCuisines.includes(c)) {
      setSelectedCuisines(selectedCuisines.filter((item) => item !== c));
    } else {
      setSelectedCuisines([...selectedCuisines, c]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate?.({
      goals: goal,
      preferences: {
        dietType: selectedDiets,
        budget,
        cuisine: selectedCuisines,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b-2 border-dark/10">
        <div className="w-10 h-10 bg-brand-yellow border-2 border-dark rounded-xl flex items-center justify-center text-xl">
          ⚙️
        </div>
        <div>
          <h2 className="text-xl font-bold">Meal Planner Setup</h2>
          <p className="text-xs text-gray-500">Configure your parameters to generate a 7-day plan</p>
        </div>
      </div>

      {/* Fitness Goal */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          1. Select Primary Fitness Goal
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {GOALS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGoal(g.id)}
              className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                goal === g.id
                  ? "bg-brand-orange/10 border-brand-orange btn-shadow-sm"
                  : "bg-cream/50 border-dark/20 hover:border-dark hover:bg-white"
              }`}
            >
              <p className="text-sm font-extrabold text-dark">{g.label}</p>
              <p className="text-[10px] font-medium text-gray-500 mt-1">{g.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Dietary Restrictions */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          2. Dietary Restrictions (optional)
        </label>
        <div className="flex flex-wrap gap-2">
          {DIETS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => toggleDiet(d)}
              className={`px-3 py-1.5 rounded-full border-2 text-xs font-bold transition-all ${
                selectedDiets.includes(d)
                  ? "bg-brand-green text-dark border-dark btn-shadow-sm"
                  : "bg-cream border-dark/20 hover:border-dark"
              }`}
            >
              {selectedDiets.includes(d) ? "✓ " : ""}{d}
            </button>
          ))}
        </div>
      </div>

      {/* Budget Range */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          3. Budget Constraint
        </label>
        <div className="grid grid-cols-3 gap-3">
          {BUDGETS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBudget(b.id)}
              className={`py-2.5 px-3 rounded-xl border-2 text-xs font-bold text-center transition-all ${
                budget === b.id
                  ? "bg-brand-yellow border-dark btn-shadow-sm"
                  : "bg-cream border-dark/20 hover:border-dark"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Preferred Cuisines */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          4. Preferred Cuisines
        </label>
        <div className="flex flex-wrap gap-2">
          {CUISINES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => toggleCuisine(c)}
              className={`px-3 py-1.5 rounded-full border-2 text-xs font-bold transition-all ${
                selectedCuisines.includes(c)
                  ? "bg-brand-orange text-white border-dark btn-shadow-sm"
                  : "bg-cream border-dark/20 hover:border-dark"
              }`}
            >
              {selectedCuisines.includes(c) ? "✓ " : ""}{c}
            </button>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 bg-brand-orange text-white border-2 border-dark rounded-xl text-sm font-bold btn-shadow hover:bg-orange-600 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
        id="generate-plan-btn"
      >
        {loading ? (
          <>
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>AI Chef is Crafting Your 7-Day Plan…</span>
          </>
        ) : (
          <span>✨ Generate 7-Day Meal Plan</span>
        )}
      </button>
    </form>
  );
}
