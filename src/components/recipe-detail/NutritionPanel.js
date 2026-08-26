"use client";

import { useState } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

// Recommended daily values (standard 2000 kcal diet)
const DAILY_TARGETS = {
  calories: 2000,
  protein: 50,
  carbs: 275,
  fat: 78,
};

export default function NutritionPanel({ nutrition = {}, servings = 1 }) {
  const [multiplier, setMultiplier] = useState(1); // 1 = per serving, servings = full recipe

  const cal = Math.round((nutrition.calories || 0) * multiplier);
  const protein = Math.round((nutrition.protein || 0) * multiplier);
  const carbs = Math.round((nutrition.carbs || 0) * multiplier);
  const fat = Math.round((nutrition.fat || 0) * multiplier);

  const chartData = {
    labels: ["Protein (g)", "Carbs (g)", "Fat (g)"],
    datasets: [
      {
        data: [protein, carbs, fat],
        backgroundColor: ["#3B82F6", "#EAB308", "#A855F7"],
        borderColor: "#0F0F0F",
        borderWidth: 2,
        hoverOffset: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          font: {
            family: "'Plus Jakarta Sans', sans-serif",
            weight: "bold",
            size: 11,
          },
          color: "#0F0F0F",
          usePointStyle: true,
          padding: 14,
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => ` ${context.label}: ${context.raw}g`,
        },
      },
    },
    cutout: "68%",
  };

  // Percent of daily recommended intake (based on per serving)
  const calcPct = (val, target) => Math.min(Math.round(((val * multiplier) / target) * 100), 100);

  return (
    <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow">
      {/* Header & Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-green/30 border-2 border-dark rounded-xl flex items-center justify-center text-xl">
            📊
          </div>
          <div>
            <h3 className="text-lg font-bold">Nutritional Breakdown</h3>
            <p className="text-xs text-gray-500">Estimated macro & micronutrients</p>
          </div>
        </div>

        {/* Serving Toggle */}
        <div className="inline-flex p-1 bg-cream border-2 border-dark rounded-xl">
          <button
            onClick={() => setMultiplier(1)}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
              multiplier === 1
                ? "bg-brand-orange text-white border-2 border-dark btn-shadow-sm"
                : "text-gray-600 hover:text-dark"
            }`}
            id="toggle-per-serving"
          >
            Per Serving
          </button>
          <button
            onClick={() => setMultiplier(servings)}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
              multiplier === servings
                ? "bg-brand-orange text-white border-2 border-dark btn-shadow-sm"
                : "text-gray-600 hover:text-dark"
            }`}
            id="toggle-full-recipe"
          >
            Full Recipe ({servings}x)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Doughnut Chart */}
        <div className="relative h-56 flex items-center justify-center">
          <Doughnut data={chartData} options={chartOptions} />
          {/* Inner label inside doughnut */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-6">
            <span className="text-2xl font-extrabold text-brand-orange">{cal}</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Calories</span>
          </div>
        </div>

        {/* Macro Progress Bars */}
        <div className="space-y-4">
          {/* Calories */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-gray-600">Calories</span>
              <span className="text-brand-orange">{cal} / {DAILY_TARGETS.calories * (multiplier === 1 ? 1 : servings)} kcal ({calcPct(nutrition.calories || 0, DAILY_TARGETS.calories)}%)</span>
            </div>
            <div className="h-2.5 bg-cream border border-dark/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-orange rounded-full transition-all duration-500"
                style={{ width: `${calcPct(nutrition.calories || 0, DAILY_TARGETS.calories)}%` }}
              />
            </div>
          </div>

          {/* Protein */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-gray-600">Protein</span>
              <span className="text-blue-500">{protein}g / {DAILY_TARGETS.protein * (multiplier === 1 ? 1 : servings)}g ({calcPct(nutrition.protein || 0, DAILY_TARGETS.protein)}%)</span>
            </div>
            <div className="h-2.5 bg-cream border border-dark/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${calcPct(nutrition.protein || 0, DAILY_TARGETS.protein)}%` }}
              />
            </div>
          </div>

          {/* Carbs */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-gray-600">Carbohydrates</span>
              <span className="text-yellow-600">{carbs}g / {DAILY_TARGETS.carbs * (multiplier === 1 ? 1 : servings)}g ({calcPct(nutrition.carbs || 0, DAILY_TARGETS.carbs)}%)</span>
            </div>
            <div className="h-2.5 bg-cream border border-dark/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-yellow rounded-full transition-all duration-500"
                style={{ width: `${calcPct(nutrition.carbs || 0, DAILY_TARGETS.carbs)}%` }}
              />
            </div>
          </div>

          {/* Fat */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-gray-600">Fats</span>
              <span className="text-purple-500">{fat}g / {DAILY_TARGETS.fat * (multiplier === 1 ? 1 : servings)}g ({calcPct(nutrition.fat || 0, DAILY_TARGETS.fat)}%)</span>
            </div>
            <div className="h-2.5 bg-cream border border-dark/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-500 rounded-full transition-all duration-500"
                style={{ width: `${calcPct(nutrition.fat || 0, DAILY_TARGETS.fat)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
