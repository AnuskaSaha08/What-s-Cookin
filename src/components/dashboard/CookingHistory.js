"use client";

import Link from "next/link";
import Badge from "@/components/ui/Badge";

const SAMPLE_HISTORY = [
  {
    id: "spicy-garlic-butter-egg-fried-rice",
    name: "Spicy Garlic Butter Egg Fried Rice",
    date: "Today, 1:30 PM",
    time: 20,
    difficulty: "Easy",
    calories: 420,
  },
  {
    id: "creamy-garlic-butter-mushroom-pasta",
    name: "Creamy Garlic Butter Mushroom Pasta",
    date: "Yesterday",
    time: 25,
    difficulty: "Medium",
    calories: 480,
  },
  {
    id: "lemon-herb-grilled-chicken-rice-bowl",
    name: "Lemon Herb Grilled Chicken Rice Bowl",
    date: "2 days ago",
    time: 30,
    difficulty: "Easy",
    calories: 510,
  },
];

export default function CookingHistory({ history = SAMPLE_HISTORY }) {
  return (
    <div className="bg-white border-2 border-dark rounded-2xl p-5 card-shadow space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-green/30 border-2 border-dark rounded-xl flex items-center justify-center text-xl">
            🍳
          </div>
          <div>
            <h3 className="text-lg font-bold">Recent Cooking History</h3>
            <p className="text-xs text-gray-500">Meals you cooked &amp; logged recently</p>
          </div>
        </div>
        <Link href="/generate" className="text-xs font-bold text-brand-orange hover:underline">
          + Cook New Recipe
        </Link>
      </div>

      {/* History Items List */}
      {history && history.length > 0 ? (
        <div className="space-y-3">
          {history.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 bg-cream/40 border border-dark/10 rounded-xl flex items-center justify-between gap-3 hover:border-dark transition-all"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-serif font-bold text-dark">{item.name}</h4>
                  <Badge color="yellow">{item.difficulty || "Easy"}</Badge>
                </div>
                <p className="text-[10px] font-bold text-gray-400">
                  ⏱️ {item.time || 20} min &middot; 🔥 {item.calories} kcal &middot; {item.date}
                </p>
              </div>
              <Link
                href={`/recipes/${item.id || encodeURIComponent((item.name || "recipe").toLowerCase().replace(/\s+/g, "-"))}?source=dashboard`}
                className="flex-shrink-0 px-3 py-1.5 bg-white border border-dark rounded-lg text-xs font-bold text-dark hover:bg-dark hover:text-white transition-colors"
              >
                View &rarr;
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-6 text-center bg-cream/30 border border-dashed border-dark/20 rounded-xl space-y-2">
          <p className="text-xs font-bold text-gray-500">No cooked meals logged yet</p>
          <p className="text-[11px] text-gray-400 font-medium">
            Generate AI recipes or click <strong>"+ Log a Meal"</strong> above to track your cooking history!
          </p>
        </div>
      )}
    </div>
  );
}
