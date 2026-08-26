"use client";

import Link from "next/link";
import Badge from "@/components/ui/Badge";

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function parseMeal(meal) {
  if (!meal) return { title: "", description: "", cal: 400 };
  if (typeof meal === "object") {
    return {
      title: meal.name || meal.title || "Healthy Meal",
      description: meal.description || "",
      cal: meal.cal || 400,
    };
  }
  const str = String(meal).trim();
  const dashIndex = str.indexOf(" - ");
  if (dashIndex !== -1) {
    return {
      title: str.slice(0, dashIndex).trim(),
      description: str.slice(dashIndex + 3).trim(),
      cal: 400,
    };
  }
  return { title: str, description: "", cal: 400 };
}

export default function WeeklyPlanGrid({
  plan = null,
  onSavePlan,
  onGenerateGroceryList,
}) {
  const hasPlan = plan && typeof plan === "object" && Object.keys(plan).length > 0;

  if (!hasPlan) {
    return (
      <div className="bg-white border-2 border-dark rounded-2xl p-10 text-center card-shadow relative overflow-hidden">
        <div className="w-16 h-16 bg-brand-yellow border-2 border-dark rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 btn-shadow-sm">
          🗓️
        </div>
        <h3 className="text-xl font-serif font-bold text-dark mb-2">No Active Meal Plan Yet</h3>
        <p className="text-sm text-gray-500 max-w-md mx-auto mb-2 leading-relaxed font-medium">
          Configure your primary fitness goal, dietary preferences, budget, and cuisines above, then click <strong>"Generate 7-Day Plan ✨"</strong> to create your personalized weekly schedule.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="bg-white border-2 border-dark rounded-2xl p-4 card-shadow flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-green/30 border-2 border-dark rounded-xl flex items-center justify-center text-xl">
            📅
          </div>
          <div>
            <h3 className="text-lg font-bold">Your Active 7-Day Plan</h3>
            <p className="text-xs text-gray-500">Mon–Sun personalized horizontal meal schedule</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onSavePlan}
            className="px-4 py-2.5 bg-cream border-2 border-dark rounded-xl text-xs font-bold hover:bg-white transition-all"
            id="save-plan-btn"
          >
            💾 Save Plan
          </button>
          <button
            onClick={onGenerateGroceryList}
            className="px-5 py-2.5 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all flex items-center gap-2"
            id="grocery-cta-btn"
          >
            🛒 Generate Grocery List &rarr;
          </button>
        </div>
      </div>

      {/* Horizontal Day Cards List */}
      <div className="space-y-4">
        {DAYS_OF_WEEK.map((day) => {
          const dayMeals = plan[day] || {};

          const bMeal = parseMeal(dayMeals.Breakfast);
          const bCal = (typeof dayMeals.Breakfast === "object" ? dayMeals.Breakfast?.cal : 350) || 350;

          const lMeal = parseMeal(dayMeals.Lunch);
          const lCal = (typeof dayMeals.Lunch === "object" ? dayMeals.Lunch?.cal : 500) || 500;

          const dMeal = parseMeal(dayMeals.Dinner);
          const dCal = (typeof dayMeals.Dinner === "object" ? dayMeals.Dinner?.cal : 550) || 550;

          const totalCal = bCal + lCal + dCal;

          return (
            <div
              key={day}
              className="bg-white border-2 border-dark rounded-2xl overflow-hidden card-shadow p-5 flex flex-col lg:flex-row items-stretch gap-4 transition-all hover:border-brand-orange/60"
            >
              {/* Day Header Badge / Sidebar */}
              <div className="lg:w-44 flex-shrink-0 bg-brand-yellow/20 border-2 border-dark rounded-xl p-4 flex flex-col justify-between items-center text-center">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-500">
                    Day Schedule
                  </span>
                  <h4 className="text-xl font-serif font-bold text-dark mt-0.5">{day}</h4>
                </div>

                <div className="my-3 space-y-1.5 w-full">
                  <div className="px-3 py-1 bg-white border border-dark/30 rounded-full text-xs font-extrabold text-brand-orange shadow-sm inline-block">
                    🔥 {totalCal} kcal
                  </div>
                </div>

                <div>
                  <Badge color="green">Complete</Badge>
                </div>
              </div>

              {/* 3 Meals Horizontal Row Container */}
              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* Breakfast Card */}
                <div className="p-4 bg-amber-50/50 border-2 border-amber-200/80 rounded-xl flex flex-col justify-between space-y-3 hover:bg-amber-50 hover:border-brand-orange transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-extrabold text-amber-700 uppercase tracking-wide flex items-center gap-1.5">
                        🥣 Breakfast
                      </span>
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 bg-amber-100 border border-amber-300 rounded-full text-amber-800">
                        {bCal} kcal
                      </span>
                    </div>
                    <Link
                      href={`/recipes/${encodeURIComponent((bMeal.title || "Oatmeal").toLowerCase().replace(/\s+/g, "-"))}?source=meal-planner`}
                      className="text-sm font-bold text-dark hover:text-brand-orange leading-tight block mb-1"
                    >
                      {bMeal.title || "Healthy Breakfast"}
                    </Link>
                    {bMeal.description && (
                      <p className="text-xs text-gray-600 font-medium line-clamp-3 leading-relaxed">
                        {bMeal.description}
                      </p>
                    )}
                  </div>

                  <Link
                    href={`/recipes/${encodeURIComponent((bMeal.title || "Oatmeal").toLowerCase().replace(/\s+/g, "-"))}?source=meal-planner`}
                    className="text-[11px] font-bold text-brand-orange hover:underline inline-flex items-center gap-1 pt-1"
                  >
                    View Recipe &rarr;
                  </Link>
                </div>

                {/* Lunch Card */}
                <div className="p-4 bg-emerald-50/50 border-2 border-emerald-200/80 rounded-xl flex flex-col justify-between space-y-3 hover:bg-emerald-50 hover:border-brand-green transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-extrabold text-emerald-700 uppercase tracking-wide flex items-center gap-1.5">
                        🥗 Lunch
                      </span>
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 bg-emerald-100 border border-emerald-300 rounded-full text-emerald-800">
                        {lCal} kcal
                      </span>
                    </div>
                    <Link
                      href={`/recipes/${encodeURIComponent((lMeal.title || "Salad").toLowerCase().replace(/\s+/g, "-"))}?source=meal-planner`}
                      className="text-sm font-bold text-dark hover:text-brand-orange leading-tight block mb-1"
                    >
                      {lMeal.title || "Nourishing Lunch"}
                    </Link>
                    {lMeal.description && (
                      <p className="text-xs text-gray-600 font-medium line-clamp-3 leading-relaxed">
                        {lMeal.description}
                      </p>
                    )}
                  </div>

                  <Link
                    href={`/recipes/${encodeURIComponent((lMeal.title || "Salad").toLowerCase().replace(/\s+/g, "-"))}?source=meal-planner`}
                    className="text-[11px] font-bold text-brand-green hover:underline inline-flex items-center gap-1 pt-1"
                  >
                    View Recipe &rarr;
                  </Link>
                </div>

                {/* Dinner Card */}
                <div className="p-4 bg-purple-50/50 border-2 border-purple-200/80 rounded-xl flex flex-col justify-between space-y-3 hover:bg-purple-50 hover:border-purple-500 transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-extrabold text-purple-700 uppercase tracking-wide flex items-center gap-1.5">
                        🍲 Dinner
                      </span>
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 bg-purple-100 border border-purple-300 rounded-full text-purple-800">
                        {dCal} kcal
                      </span>
                    </div>
                    <Link
                      href={`/recipes/${encodeURIComponent((dMeal.title || "Dinner").toLowerCase().replace(/\s+/g, "-"))}?source=meal-planner`}
                      className="text-sm font-bold text-dark hover:text-brand-orange leading-tight block mb-1"
                    >
                      {dMeal.title || "Satisfying Dinner"}
                    </Link>
                    {dMeal.description && (
                      <p className="text-xs text-gray-600 font-medium line-clamp-3 leading-relaxed">
                        {dMeal.description}
                      </p>
                    )}
                  </div>

                  <Link
                    href={`/recipes/${encodeURIComponent((dMeal.title || "Dinner").toLowerCase().replace(/\s+/g, "-"))}?source=meal-planner`}
                    className="text-[11px] font-bold text-purple-600 hover:underline inline-flex items-center gap-1 pt-1"
                  >
                    View Recipe &rarr;
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

