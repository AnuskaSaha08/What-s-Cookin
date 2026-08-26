"use client";

import Link from "next/link";
import Badge from "@/components/ui/Badge";

export default function CommunityRecipeCard({ recipe }) {
  const {
    id = "community-1",
    recipeName = "Community Special Recipe",
    cookingTime = 25,
    cuisine = "Italian",
    author = { name: "Chef Maria", avatar: "👩‍🍳" },
    rating = 4.9,
    reviewsCount = 14,
    ingredients = [],
  } = recipe;

  const slugKey = recipeName
    ? recipeName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
    : id;

  return (
    <div className="bg-white border-2 border-dark rounded-2xl p-5 card-shadow flex flex-col justify-between hover:translate-y-[-2px] transition-all">
      <div className="space-y-3">
        {/* Author Header & Cuisine */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xl">{author.avatar || "👨‍🍳"}</span>
            <span className="text-xs font-bold text-gray-700">{author.name}</span>
          </div>
          <Badge color="yellow">{cuisine}</Badge>
        </div>

        {/* Recipe Title */}
        <h3 className="text-lg font-serif font-bold text-dark leading-snug line-clamp-2">
          {recipeName}
        </h3>

        {/* Rating Stars & Time */}
        <div className="flex items-center justify-between text-xs font-bold text-gray-600 pt-1">
          <div className="flex items-center gap-1 text-brand-orange">
            <span>★</span>
            <span className="text-dark font-extrabold">{rating}</span>
            <span className="text-gray-400 font-medium">({reviewsCount})</span>
          </div>
          <span>⏱️ {cookingTime} mins</span>
        </div>

        {/* Sample Ingredients preview */}
        {ingredients.length > 0 && (
          <p className="text-xs text-gray-500 line-clamp-2 italic">
            Ingredients: {ingredients.slice(0, 3).join(", ")}…
          </p>
        )}
      </div>

      {/* View Recipe Button */}
      <div className="pt-4 mt-4 border-t border-dark/10">
        <Link
          href={`/recipes/${slugKey}?source=community`}
          className="w-full py-2.5 bg-cream border-2 border-dark rounded-xl text-xs font-bold hover:bg-brand-orange hover:text-white transition-colors flex items-center justify-center gap-1"
        >
          View Community Recipe &rarr;
        </Link>
      </div>
    </div>
  );
}
