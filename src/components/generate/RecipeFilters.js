"use client";

import { useState } from "react";

const CUISINES = [
  { label: "Indian", emoji: "🇮🇳" },
  { label: "Italian", emoji: "🇮🇹" },
  { label: "Mexican", emoji: "🇲🇽" },
  { label: "Chinese", emoji: "🇨🇳" },
  { label: "Thai", emoji: "🇹🇭" },
  { label: "Mediterranean", emoji: "🫒" },
  { label: "Japanese", emoji: "🇯🇵" },
  { label: "American", emoji: "🇺🇸" },
];

const DIETS = [
  "Vegetarian",
  "Vegan",
  "Gluten-Free",
  "Keto",
  "Dairy-Free",
  "High-Protein",
];

const SPICE_LEVELS = [
  { label: "Mild", emoji: "🫑", value: "Mild" },
  { label: "Medium", emoji: "🌶️", value: "Medium" },
  { label: "Hot", emoji: "🔥", value: "Hot" },
];

export default function RecipeFilters({ filters, setFilters }) {
  const [isExpanded, setIsExpanded] = useState(true);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const toggleDiet = (diet) => {
    setFilters((prev) => {
      const current = prev.dietType || [];
      if (current.includes(diet)) {
        return { ...prev, dietType: current.filter((d) => d !== diet) };
      }
      return { ...prev, dietType: [...current, diet] };
    });
  };

  const activeFiltersCount = [
    filters.cuisine,
    filters.dietType?.length > 0,
    filters.spiceLevel,
    filters.maxTime && filters.maxTime !== 60,
    filters.maxCalories,
  ].filter(Boolean).length;

  return (
    <div className="bg-white border-2 border-dark rounded-2xl overflow-hidden card-shadow">
      {/* Header / Toggle */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-cream/50 transition-colors"
        id="filters-toggle"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-purple/20 border-2 border-dark rounded-xl flex items-center justify-center text-xl">
            ⚙️
          </div>
          <div className="text-left">
            <h2 className="text-lg font-bold">Filters</h2>
            <p className="text-xs text-gray-500">
              Customize your recipe preferences
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {activeFiltersCount > 0 && (
            <span className="px-2 py-0.5 bg-brand-orange text-white text-xs font-bold rounded-full border-2 border-dark">
              {activeFiltersCount}
            </span>
          )}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </button>

      {/* Filter Body */}
      <div
        className={`transition-all duration-300 ease-in-out ${isExpanded ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"} overflow-hidden`}
      >
        <div className="px-6 pb-6 space-y-6 border-t-2 border-dark/10 pt-5">
          {/* Cuisine Type */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
              Cuisine Type
            </label>
            <div className="flex flex-wrap gap-2">
              {CUISINES.map(({ label, emoji }) => (
                <button
                  key={label}
                  onClick={() =>
                    updateFilter("cuisine", filters.cuisine === label ? "" : label)
                  }
                  className={`px-3 py-1.5 rounded-full border-2 text-xs font-bold transition-all ${
                    filters.cuisine === label
                      ? "bg-brand-orange text-white border-dark btn-shadow-sm"
                      : "bg-cream border-dark/20 hover:border-dark hover:bg-white"
                  }`}
                  id={`cuisine-${label.toLowerCase()}`}
                >
                  {emoji} {label}
                </button>
              ))}
            </div>
          </div>

          {/* Dietary Preferences */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
              Dietary Preferences
            </label>
            <div className="flex flex-wrap gap-2">
              {DIETS.map((diet) => (
                <button
                  key={diet}
                  onClick={() => toggleDiet(diet)}
                  className={`px-3 py-1.5 rounded-full border-2 text-xs font-bold transition-all ${
                    filters.dietType?.includes(diet)
                      ? "bg-brand-green text-dark border-dark btn-shadow-sm"
                      : "bg-cream border-dark/20 hover:border-dark hover:bg-white"
                  }`}
                  id={`diet-${diet.toLowerCase()}`}
                >
                  {filters.dietType?.includes(diet) ? "✓ " : ""}
                  {diet}
                </button>
              ))}
            </div>
          </div>

          {/* Spice Level + Cooking Time Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Spice Level */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
                Spice Level
              </label>
              <div className="flex gap-2">
                {SPICE_LEVELS.map(({ label, emoji, value }) => (
                  <button
                    key={value}
                    onClick={() =>
                      updateFilter(
                        "spiceLevel",
                        filters.spiceLevel === value ? "" : value
                      )
                    }
                    className={`flex-1 py-2.5 rounded-xl border-2 text-xs font-bold transition-all text-center ${
                      filters.spiceLevel === value
                        ? "bg-brand-orange text-white border-dark btn-shadow-sm"
                        : "bg-cream border-dark/20 hover:border-dark"
                    }`}
                    id={`spice-${value.toLowerCase()}`}
                  >
                    {emoji}
                    <br />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Cooking Time Slider */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
                Max Cooking Time:{" "}
                <span className="text-brand-orange text-sm">
                  {filters.maxTime || 60} min
                </span>
              </label>
              <input
                type="range"
                min="5"
                max="120"
                step="5"
                value={filters.maxTime || 60}
                onChange={(e) =>
                  updateFilter("maxTime", parseInt(e.target.value))
                }
                className="neo-range w-full mt-2"
                id="cooking-time-slider"
              />
              <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-1">
                <span>5 min</span>
                <span>60 min</span>
                <span>120 min</span>
              </div>
            </div>
          </div>

          {/* Calorie Target */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
              Calorie Target (per serving)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min="100"
                max="2000"
                step="50"
                value={filters.maxCalories || ""}
                onChange={(e) =>
                  updateFilter(
                    "maxCalories",
                    e.target.value ? parseInt(e.target.value) : ""
                  )
                }
                placeholder="e.g. 500"
                className="w-40 px-4 py-2.5 bg-cream border-2 border-dark rounded-xl text-sm font-bold placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                id="calorie-input"
              />
              <span className="text-xs font-bold text-gray-400">kcal</span>
            </div>
          </div>

          {/* Clear All Filters */}
          {activeFiltersCount > 0 && (
            <button
              onClick={() =>
                setFilters({
                  cuisine: "",
                  dietType: [],
                  spiceLevel: "",
                  maxTime: 60,
                  maxCalories: "",
                })
              }
              className="text-xs font-bold text-red-500 hover:text-red-700 transition-colors"
              id="clear-filters-btn"
            >
              ✕ Clear All Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
