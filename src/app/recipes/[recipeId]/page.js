"use client";

import { useState, useEffect, use, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Badge from "@/components/ui/Badge";
import CookingAssistant from "@/components/recipe-detail/CookingAssistant";
import NutritionPanel from "@/components/recipe-detail/NutritionPanel";
import RecipeActions from "@/components/recipe-detail/RecipeActions";
import RemixModal from "@/components/recipe-detail/RemixModal";
import ReviewSection from "@/components/recipe-detail/ReviewSection";
import RecommendationsSection from "@/components/recipe-detail/RecommendationsSection";
import { resolveRecipeFromSlug } from "@/lib/recipe-database";

function RecipeDetailContent({ params }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sourceParam = searchParams ? searchParams.get("source") : null;

  // Unwrap params using React.use() if needed in Next 15/16 App Router
  const resolvedParams = use(params);
  const recipeId = resolvedParams?.recipeId;

  const [recipe, setRecipe] = useState(() => resolveRecipeFromSlug(recipeId));
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [completedSteps, setCompletedSteps] = useState({});
  const [isRemixOpen, setIsRemixOpen] = useState(false);
  const [isCookingModeOpen, setIsCookingModeOpen] = useState(false);
  const [remixBadge, setRemixBadge] = useState("");
  const [backTarget, setBackTarget] = useState({
    path: "/",
    label: "Back to Home",
    navLabel: "Explore Recipes",
    navIcon: "🍲",
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const src = sourceParam || (
        document.referrer && document.referrer.includes("/meal-planner") ? "meal-planner" :
        document.referrer && document.referrer.includes("/leftovers") ? "leftovers" :
        document.referrer && document.referrer.includes("/community") ? "community" :
        document.referrer && document.referrer.includes("/generate") ? "generate" :
        document.referrer && document.referrer.includes("/favorites") ? "favorites" :
        document.referrer && document.referrer.includes("/dashboard") ? "dashboard" : "home"
      );

      if (src === "meal-planner" || src === "meal_planner") {
        setBackTarget({
          path: "/meal-planner",
          label: "Back to Meal Planner",
          navLabel: "Meal Planner",
          navIcon: "📅",
        });
      } else if (src === "leftovers") {
        setBackTarget({
          path: "/leftovers",
          label: "Back to Leftover Options",
          navLabel: "Leftover Optimizer",
          navIcon: "♻️",
        });
      } else if (src === "community") {
        setBackTarget({
          path: "/community",
          label: "Back to Community Hub",
          navLabel: "Community Hub",
          navIcon: "👥",
        });
      } else if (src === "generate") {
        setBackTarget({
          path: "/generate",
          label: "Back to Recipe Generator",
          navLabel: "Recipe Generator",
          navIcon: "✨",
        });
      } else if (src === "favorites") {
        setBackTarget({
          path: "/favorites",
          label: "Back to Favorite Recipes",
          navLabel: "Favorites",
          navIcon: "❤️",
        });
      } else if (src === "dashboard") {
        setBackTarget({
          path: "/dashboard",
          label: "Back to Dashboard",
          navLabel: "Dashboard",
          navIcon: "📊",
        });
      } else {
        setBackTarget({
          path: "/",
          label: "Back to Home",
          navLabel: "Explore Recipes",
          navIcon: "🍲",
        });
      }
    }
  }, [sourceParam]);

  useEffect(() => {
    if (recipeId) {
      const resolved = resolveRecipeFromSlug(recipeId);
      setRecipe(resolved);
      setCheckedIngredients({});
      setCompletedSteps({});
      setRemixBadge("");
    }
  }, [recipeId]);

  const toggleIngredient = (idx) => {
    setCheckedIngredients((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleStep = (idx) => {
    setCompletedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleRemixSuccess = (newRecipe, transformationType) => {
    setRecipe(newRecipe);
    setRemixBadge(transformationType);
    setCheckedIngredients({});
    setCompletedSteps({});
  };

  return (
    <main className="min-h-screen relative pb-16">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/15 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 py-8 max-w-5xl">
        {/* Back Link */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <button
            onClick={() => {
              if (typeof window !== "undefined" && document.referrer && window.history.length > 1) {
                router.back();
              } else {
                router.push(backTarget.path);
              }
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-dark rounded-xl text-xs font-bold hover:bg-brand-orange hover:text-white transition-all btn-shadow-sm"
            id="back-to-source-btn"
          >
            <span>&larr; {backTarget.label}</span>
          </button>
          <Link
            href={backTarget.path}
            className="text-xs font-bold text-gray-500 hover:text-brand-orange transition-colors flex items-center gap-1"
          >
            <span>{backTarget.navIcon}</span>
            <span>{backTarget.navLabel}</span>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="bg-white border-2 border-dark rounded-2xl overflow-hidden card-shadow mb-8">
          {/* Top Banner Accent */}
          <div className="h-3 bg-gradient-to-r from-brand-orange via-brand-yellow to-brand-green" />

          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge color="orange">{recipe.difficulty}</Badge>
              <span className="px-3 py-1 bg-cream border border-dark/20 rounded-full text-xs font-bold">
                ⏱️ Prep + Cook: {recipe.cookingTime} mins
              </span>
              <span className="px-3 py-1 bg-cream border border-dark/20 rounded-full text-xs font-bold">
                🍽️ Yields {recipe.servings} Servings
              </span>
              {remixBadge && (
                <span className="px-3 py-1 bg-brand-yellow text-dark border-2 border-dark rounded-full text-xs font-extrabold btn-shadow-sm">
                  ✨ Remixed: {remixBadge}
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-5xl font-serif font-bold text-dark mb-4 leading-tight">
              {recipe.recipeName}
            </h1>

            {/* Food Illustration Hero Banner */}
            <div className="w-full h-56 md:h-72 bg-gradient-to-br from-brand-yellow/30 via-cream to-brand-orange/20 border-2 border-dark rounded-xl flex flex-col items-center justify-center relative overflow-hidden my-6">
              <div className="text-7xl md:text-8xl animate-bounce" style={{ animationDuration: '3s' }}>
                🍳
              </div>
              <p className="text-xs font-extrabold text-dark/70 uppercase tracking-widest mt-2">
                AI Chef Created Recipe
              </p>
            </div>

            {/* Actions Bar */}
            <RecipeActions
              recipeName={recipe.recipeName}
              onOpenRemix={() => setIsRemixOpen(true)}
              onStartCooking={() => setIsCookingModeOpen(true)}
            />
          </div>
        </div>

        {/* Main Content Grid: Left (Ingredients + Steps), Right (Nutrition) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Left Column (2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Ingredients Section */}
            <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow">
              <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-dark/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-yellow border-2 border-dark rounded-xl flex items-center justify-center text-xl">
                    🛒
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Ingredients</h2>
                    <p className="text-xs text-gray-500">Check off items as you gather them</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-3 py-1 bg-cream border border-dark/20 rounded-full">
                  {Object.values(checkedIngredients).filter(Boolean).length} / {recipe.ingredients?.length || 0} gathered
                </span>
              </div>

              <ul className="space-y-2.5">
                {recipe.ingredients?.map((ing, idx) => (
                  <li
                    key={idx}
                    onClick={() => toggleIngredient(idx)}
                    className={`flex items-start gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      checkedIngredients[idx]
                        ? "bg-cream/60 border-dark/20 text-gray-400 line-through"
                        : "bg-white border-dark/20 hover:border-dark hover:bg-cream/30 text-dark"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checkedIngredients[idx])}
                      onChange={() => {}}
                      className="mt-0.5 w-4 h-4 accent-brand-orange cursor-pointer"
                    />
                    <span className="text-sm font-semibold leading-snug">{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step by Step Instructions */}
            <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow">
              <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-dark/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-orange/20 border-2 border-dark rounded-xl flex items-center justify-center text-xl">
                    👩‍🍳
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Step-by-Step Directions</h2>
                    <p className="text-xs text-gray-500">Click a step when completed</p>
                  </div>
                </div>

                {/* Step Progress & Cooking Mode Trigger */}
                <div className="flex items-center gap-3 text-right">
                  <button
                    onClick={() => setIsCookingModeOpen(true)}
                    className="px-3 py-1.5 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow-sm hover:bg-orange-600 transition-all"
                  >
                    👨‍🍳 Cooking Assistant Mode
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {recipe.steps?.map((step, idx) => (
                  <div
                    key={idx}
                    onClick={() => toggleStep(idx)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      completedSteps[idx]
                        ? "bg-brand-green/10 border-brand-green text-gray-500"
                        : "bg-cream/40 border-dark/20 hover:border-dark hover:bg-white text-dark"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`flex-shrink-0 w-7 h-7 rounded-full border-2 border-dark flex items-center justify-center text-xs font-extrabold ${
                          completedSteps[idx]
                            ? "bg-brand-green text-dark"
                            : "bg-brand-orange text-white"
                        }`}
                      >
                        {completedSteps[idx] ? "✓" : idx + 1}
                      </span>
                      <p className={`text-sm font-medium leading-relaxed mt-0.5 ${completedSteps[idx] ? "line-through" : ""}`}>
                        {step}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Nutrition + Reviews */}
          <div className="space-y-8">
            <NutritionPanel nutrition={recipe.nutrition} servings={recipe.servings} />
            <ReviewSection />
          </div>
        </div>

        {/* You Might Also Like */}
        <div className="border-t-2 border-dark/10 pt-8">
          <RecommendationsSection />
        </div>
      </div>

      {/* Remix Modal */}
      <RemixModal
        isOpen={isRemixOpen}
        onClose={() => setIsRemixOpen(false)}
        recipe={recipe}
        onRemixSuccess={handleRemixSuccess}
      />

      {/* Cooking Assistant Hands-Free Overlay */}
      <CookingAssistant
        isOpen={isCookingModeOpen}
        onClose={() => setIsCookingModeOpen(false)}
        recipeName={recipe.recipeName}
        steps={recipe.steps || []}
        ingredients={recipe.ingredients || []}
      />
    </main>
  );
}

export default function RecipeDetailPage({ params }) {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center font-bold">Loading Recipe…</div>}>
      <RecipeDetailContent params={params} />
    </Suspense>
  );
}
