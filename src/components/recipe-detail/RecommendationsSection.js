"use client";

import Link from "next/link";
import Badge from "@/components/ui/Badge";

const SAMPLE_RECOMMENDATIONS = [
  {
    id: "rec-1",
    name: "Creamy Garlic Butter Mushroom Pasta",
    time: 20,
    difficulty: "Easy",
    calories: 450,
    cuisine: "Italian",
  },
  {
    id: "rec-2",
    name: "Spicy Tofu & Vegetable Stir Fry",
    time: 15,
    difficulty: "Easy",
    calories: 320,
    cuisine: "Asian",
  },
  {
    id: "rec-3",
    name: "Lemon Herb Grilled Chicken Rice Bowl",
    time: 25,
    difficulty: "Medium",
    calories: 510,
    cuisine: "Mediterranean",
  },
];

export default function RecommendationsSection() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-brand-orange/20 border-2 border-dark rounded-xl flex items-center justify-center text-lg">
          💡
        </div>
        <h3 className="text-xl font-serif font-bold">You Might Also Like</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {SAMPLE_RECOMMENDATIONS.map((item) => (
          <Link
            key={item.id}
            href={`/recipes/${item.id}?source=home`}
            className="bg-white border-2 border-dark rounded-xl p-4 card-shadow-sm hover:border-brand-orange transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <Badge color="yellow">{item.cuisine}</Badge>
                <span className="text-[10px] font-bold text-gray-400">⏱️ {item.time}m</span>
              </div>
              <h4 className="text-sm font-serif font-bold text-dark mb-2 line-clamp-2">
                {item.name}
              </h4>
            </div>
            <div className="flex items-center justify-between text-xs font-bold pt-3 border-t border-dark/10">
              <span className="text-brand-orange">{item.calories} kcal</span>
              <span className="text-dark font-extrabold hover:underline">View &rarr;</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
