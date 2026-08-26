"use client";

import Link from "next/link";
import Badge from "@/components/ui/Badge";

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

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
            <p className="text-xs text-gray-500">Mon–Sun personalized meal schedule</p>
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

      {/* Grid Container (Scrollable on small screens) */}
      <div className="overflow-x-auto pb-4">
        <div className="min-w-[900px] grid grid-cols-7 gap-3">
          {DAYS_OF_WEEK.map((day) => {
            const dayMeals = plan[day] || {};

            const bName = typeof dayMeals.Breakfast === "object" ? dayMeals.Breakfast?.name : dayMeals.Breakfast;
            const bCal = (typeof dayMeals.Breakfast === "object" ? dayMeals.Breakfast?.cal : 350) || 350;

            const lName = typeof dayMeals.Lunch === "object" ? dayMeals.Lunch?.name : dayMeals.Lunch;
            const lCal = (typeof dayMeals.Lunch === "object" ? dayMeals.Lunch?.cal : 500) || 500;

            const dName = typeof dayMeals.Dinner === "object" ? dayMeals.Dinner?.name : dayMeals.Dinner;
            const dCal = (typeof dayMeals.Dinner === "object" ? dayMeals.Dinner?.cal : 550) || 550;

            const totalCal = bCal + lCal + dCal;

            return (
              <div
                key={day}
                className="bg-white border-2 border-dark rounded-2xl overflow-hidden card-shadow-sm flex flex-col justify-between"
              >
                {/* Day Header */}
                <div className="bg-brand-yellow/30 border-b-2 border-dark p-3 text-center">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-dark">{day}</h4>
                  <span className="text-[10px] font-bold text-gray-500">{totalCal} kcal total</span>
                </div>

                {/* Meals Column */}
                <div className="p-3 space-y-3 flex-1 flex flex-col justify-around">
                  {/* Breakfast */}
                  <div className="p-2.5 bg-cream/50 border border-dark/10 rounded-xl space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-brand-orange uppercase">🥣 Breakfast</span>
                      <span className="text-[9px] font-bold text-gray-400">{bCal} kcal</span>
                    </div>
                    <Link
                      href={`/recipes/${encodeURIComponent((bName || "Oatmeal").toLowerCase().replace(/\s+/g, "-"))}?source=meal-planner`}
                      className="text-xs font-bold text-dark hover:text-brand-orange line-clamp-2 leading-snug block"
                    >
                      {bName || "Healthy Breakfast"}
                    </Link>
                  </div>

                  {/* Lunch */}
                  <div className="p-2.5 bg-cream/50 border border-dark/10 rounded-xl space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-brand-green uppercase">🥗 Lunch</span>
                      <span className="text-[9px] font-bold text-gray-400">{lCal} kcal</span>
                    </div>
                    <Link
                      href={`/recipes/${encodeURIComponent((lName || "Salad").toLowerCase().replace(/\s+/g, "-"))}?source=meal-planner`}
                      className="text-xs font-bold text-dark hover:text-brand-orange line-clamp-2 leading-snug block"
                    >
                      {lName || "Nourishing Lunch"}
                    </Link>
                  </div>

                  {/* Dinner */}
                  <div className="p-2.5 bg-cream/50 border border-dark/10 rounded-xl space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-purple-600 uppercase">🍲 Dinner</span>
                      <span className="text-[9px] font-bold text-gray-400">{dCal} kcal</span>
                    </div>
                    <Link
                      href={`/recipes/${encodeURIComponent((dName || "Dinner").toLowerCase().replace(/\s+/g, "-"))}?source=meal-planner`}
                      className="text-xs font-bold text-dark hover:text-brand-orange line-clamp-2 leading-snug block"
                    >
                      {dName || "Satisfying Dinner"}
                    </Link>
                  </div>
                </div>

                {/* Day Footer */}
                <div className="p-2 bg-cream/30 border-t border-dark/10 text-center">
                  <Badge color="green">Complete</Badge>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
