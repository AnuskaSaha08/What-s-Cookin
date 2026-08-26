"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import PantryFilter from "@/components/grocery-list/PantryFilter";
import GroceryListUI from "@/components/grocery-list/GroceryListUI";
import { getActiveMealPlan } from "@/lib/firestore/users";
import { extractGroceryListFromPlan } from "@/lib/recipe-database";

// Fallback ingredients if no active plan exists
const DEFAULT_FALLBACK_INGREDIENTS = [
  { name: "Fresh Basil & Parsley", category: "Produce", estPrice: 2.20 },
  { name: "Baby Spinach & Kale", category: "Produce", estPrice: 3.50 },
  { name: "Avocados (3 pack)", category: "Produce", estPrice: 3.99 },
  { name: "Garlic & Yellow Onions", category: "Produce", estPrice: 2.50 },
  { name: "Heavy Cream (16 oz)", category: "Dairy", estPrice: 3.20 },
  { name: "Greek Yogurt & Butter", category: "Dairy", estPrice: 4.50 },
  { name: "Feta & Cheddar Cheese", category: "Dairy", estPrice: 4.99 },
  { name: "Organic Tofu & Paneer", category: "Proteins", estPrice: 3.80 },
  { name: "Boneless Chicken Breasts", category: "Proteins", estPrice: 7.99 },
  { name: "Eggs (12 large)", category: "Proteins", estPrice: 3.49 },
  { name: "Sriracha & Soy Sauce", category: "Spices & Condiments", estPrice: 2.99 },
  { name: "Cumin, Paprika & Turmeric", category: "Spices & Condiments", estPrice: 3.20 },
  { name: "Basmati & Brown Rice", category: "Staples & Grains", estPrice: 4.20 },
  { name: "Fettuccine Pasta", category: "Staples & Grains", estPrice: 1.89 },
  { name: "Extra Virgin Olive Oil", category: "Staples & Grains", estPrice: 6.50 },
];

export default function GroceryListPage() {
  const { user } = useAuth();
  const [pantryItems, setPantryItems] = useState(["salt", "pepper"]);
  const [rawItems, setRawItems] = useState(DEFAULT_FALLBACK_INGREDIENTS);
  const [checkedMap, setCheckedMap] = useState({});
  const [hasPlanSource, setHasPlanSource] = useState(false);

  // Load active 7-day meal plan from localStorage or Firestore
  useEffect(() => {
    let loadedPlan = null;

    // 1. Try reading from localStorage
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("active_meal_plan");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed && typeof parsed === "object" && Object.keys(parsed).length > 0) {
            loadedPlan = parsed;
          }
        } catch (e) {}
      }
    }

    if (loadedPlan) {
      const extracted = extractGroceryListFromPlan(loadedPlan);
      if (extracted && extracted.length > 0) {
        setRawItems(extracted);
        setHasPlanSource(true);
      }
    }

    // 2. Fetch from Firestore if logged in
    if (user?.uid) {
      async function loadPlan() {
        try {
          const activePlanData = await getActiveMealPlan(user.uid);
          if (activePlanData?.plan) {
            const extracted = extractGroceryListFromPlan(activePlanData.plan);
            if (extracted && extracted.length > 0) {
              setRawItems(extracted);
              setHasPlanSource(true);
            }
          }
        } catch (err) {
          console.warn("Grocery list meal plan load warning:", err);
        }
      }
      loadPlan();
    }
  }, [user]);

  // Subtract pantry items
  const filteredItems = rawItems.filter((item) => {
    const itemNameLower = item.name.toLowerCase();
    return !pantryItems.some((pantryWord) => {
      const pWord = pantryWord.trim().toLowerCase();
      return pWord.length > 1 && itemNameLower.includes(pWord);
    });
  });

  // Group by category
  const categorizedItems = filteredItems.reduce((acc, item) => {
    const cat = item.category || "Staples & Grains";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  const handleToggleItem = (name) => {
    setCheckedMap((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleAddCustomItem = (name, category) => {
    const newItem = {
      name,
      category,
      estPrice: 2.99,
    };
    setRawItems((prev) => [...prev, newItem]);
  };

  return (
    <main className="min-h-screen relative pb-16">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/15 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-brand-green/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 py-8 max-w-5xl space-y-8">
        {/* Page Header */}
        <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-orange border-2 border-dark rounded-xl flex items-center justify-center text-2xl text-white btn-shadow-sm">
              🛒
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-dark">
                Smart Grocery List
              </h1>
              <p className="text-xs md:text-sm text-gray-500 font-medium mt-0.5">
                Aggregated from your active 7-day meal plan minus your pantry items
              </p>
            </div>
          </div>

          <Link
            href="/meal-planner"
            className="px-4 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-bold hover:bg-white transition-all flex items-center gap-2"
          >
            🗓️ View Meal Planner
          </Link>
        </div>

        {/* Source Status Banner */}
        {hasPlanSource ? (
          <div className="p-4 bg-brand-green/10 border-2 border-brand-green rounded-xl text-xs font-bold text-dark flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-base">✅</span>
              <span>
                Grocery list successfully generated from your <strong>Active 7-Day Meal Plan</strong> ({rawItems.length} unique ingredients gathered across Monday–Sunday)!
              </span>
            </div>
          </div>
        ) : (
          <div className="p-4 bg-brand-yellow/20 border-2 border-dark rounded-xl text-xs font-bold text-dark flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-base">💡</span>
              <span>
                Showing sample grocery items. Want your exact 7-day grocery list? Generate a schedule in Meal Planner!
              </span>
            </div>
            <Link
              href="/meal-planner"
              className="px-3 py-1.5 bg-brand-orange text-white border-2 border-dark rounded-lg text-xs font-extrabold hover:bg-orange-600 transition-all flex-shrink-0"
            >
              Generate Meal Plan &rarr;
            </Link>
          </div>
        )}

        {/* Pantry Subtraction Input */}
        <PantryFilter pantryItems={pantryItems} setPantryItems={setPantryItems} />

        {/* Categorized Grocery List */}
        <GroceryListUI
          categorizedItems={categorizedItems}
          checkedMap={checkedMap}
          onToggleItem={handleToggleItem}
          onAddCustomItem={handleAddCustomItem}
        />
      </div>
    </main>
  );
}
