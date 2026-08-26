"use client";

import { useState } from "react";
import CommunityRecipeCard from "@/components/community/CommunityRecipeCard";
import RecipeSubmissionForm from "@/components/community/RecipeSubmissionForm";

const INITIAL_COMMUNITY_RECIPES = [
  {
    id: "community-1",
    recipeName: "Authentic Creamy Carbonara ala Roma",
    cookingTime: 20,
    cuisine: "Italian",
    author: { name: "Marco Rossi", avatar: "👨‍🍳" },
    rating: 4.9,
    reviewsCount: 38,
    ingredients: ["Spaghetti", "Guanciale", "Pecorino Romano", "Egg Yolks", "Black Pepper"],
  },
  {
    id: "community-2",
    recipeName: "Homestyle Shahi Paneer Butter Masala",
    cookingTime: 30,
    cuisine: "Indian",
    author: { name: "Ananya Sharma", avatar: "👩‍🍳" },
    rating: 4.9,
    reviewsCount: 52,
    ingredients: ["Paneer", "Tomatoes", "Cashew paste", "Kasoori Methi", "Butter"],
  },
  {
    id: "community-3",
    recipeName: "Crispy Birria Tacos with Consomé Dip",
    cookingTime: 45,
    cuisine: "Mexican",
    author: { name: "Carlos Mendez", avatar: "👨‍🍳" },
    rating: 5.0,
    reviewsCount: 64,
    ingredients: ["Shredded Beef", "Chihuahua Cheese", "Corn Tortillas", "Guajillo Chilis"],
  },
  {
    id: "community-4",
    recipeName: "Thai Spicy Basil Stir-fry (Pad Krapow)",
    cookingTime: 15,
    cuisine: "Asian",
    author: { name: "Somchai K.", avatar: "👨‍🍳" },
    rating: 4.8,
    reviewsCount: 29,
    ingredients: ["Minced Chicken", "Holy Basil", "Garlic & Birdseye Chili", "Fried Egg"],
  },
];

export default function CommunityPage() {
  const [recipes, setRecipes] = useState(INITIAL_COMMUNITY_RECIPES);
  const [search, setSearch] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [isSubmissionOpen, setIsSubmissionOpen] = useState(false);

  const filteredRecipes = recipes.filter((r) => {
    const matchesSearch = r.recipeName.toLowerCase().includes(search.toLowerCase());
    const matchesCuisine = selectedCuisine === "All" || r.cuisine === selectedCuisine;
    return matchesSearch && matchesCuisine;
  });

  const handleRecipeSubmitted = (newRecipe) => {
    // Optimistically add to top of list
    setRecipes([newRecipe, ...recipes]);
  };

  return (
    <main className="min-h-screen relative pb-16">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/15 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-brand-green/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 py-8 max-w-6xl space-y-8">
        {/* Header Banner */}
        <div className="bg-white border-2 border-dark rounded-2xl p-6 md:p-8 card-shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-brand-orange border-2 border-dark rounded-2xl flex items-center justify-center text-3xl text-white btn-shadow-sm">
              👥
            </div>
            <div>
              <h1 className="text-3xl font-serif font-bold text-dark">
                Chef Community Hub
              </h1>
              <p className="text-xs md:text-sm text-gray-500 font-medium mt-0.5">
                Explore family recipes and home-cooked creations shared by foodies around the world
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsSubmissionOpen(true)}
            className="px-6 py-3.5 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all flex items-center gap-2"
            id="share-recipe-btn"
          >
            <span>✨ Share Your Recipe</span>
          </button>
        </div>

        {/* Filters & Search */}
        <div className="bg-white border-2 border-dark rounded-2xl p-4 card-shadow flex flex-wrap items-center justify-between gap-4">
          <input
            type="text"
            placeholder="Search community recipes by title…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[240px] px-4 py-2.5 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none"
          />

          <div className="flex flex-wrap items-center gap-2">
            {["All", "Italian", "Indian", "Mexican", "Asian"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCuisine(cat)}
                className={`px-3 py-1.5 rounded-full border-2 text-xs font-bold transition-all ${
                  selectedCuisine === cat
                    ? "bg-brand-yellow text-dark border-dark btn-shadow-sm"
                    : "bg-cream border-dark/20 text-dark hover:border-dark"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Recipes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <CommunityRecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>

      {/* Recipe Submission Modal */}
      <RecipeSubmissionForm
        isOpen={isSubmissionOpen}
        onClose={() => setIsSubmissionOpen(false)}
        onSubmitSuccess={handleRecipeSubmitted}
      />
    </main>
  );
}
