"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import CollectionManager from "@/components/favorites/CollectionManager";
import FavoritesList from "@/components/favorites/FavoritesList";
import { getSavedRecipes, removeSavedRecipe, getCollections, createCollection, deleteCollection } from "@/lib/firestore/users";

export default function FavoritesPage() {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = JSON.parse(localStorage.getItem("saved_recipes") || "[]");
        return Array.isArray(saved) ? saved : [];
      } catch (e) {
        return [];
      }
    }
    return [];
  });
  const [collections, setCollections] = useState([]);
  const [activeCollection, setActiveCollection] = useState("All");

  // Load from Firestore if authenticated
  useEffect(() => {
    if (!user?.uid) return;

    async function loadData() {
      try {
        const saved = await getSavedRecipes(user.uid);
        if (saved && saved.length > 0) {
          setRecipes(saved);
        }
        const userCols = await getCollections(user.uid);
        if (userCols && userCols.length > 0) {
          setCollections(userCols);
        }
      } catch (err) {
        console.warn("Firestore favorites load warning:", err);
      }
    }

    loadData();
  }, [user]);

  const handleUnsave = async (recipeId) => {
    setRecipes((prev) => {
      const updated = prev.filter((r) => r.id !== recipeId && r.recipeName !== recipeId);
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("saved_recipes", JSON.stringify(updated));
        } catch (e) {}
      }
      return updated;
    });

    if (user?.uid) {
      try {
        await removeSavedRecipe(user.uid, recipeId);
      } catch (err) {
        console.warn("Unsave Firestore error:", err);
      }
    }
  };

  const handleCreateCollection = async (name) => {
    const newCol = { id: `col-${Date.now()}`, name };
    setCollections((prev) => [...prev, newCol]);

    if (user?.uid) {
      try {
        await createCollection(user.uid, name);
      } catch (err) {
        console.warn("Create collection Firestore error:", err);
      }
    }
  };

  const handleDeleteCollection = async (colId) => {
    setCollections((prev) => prev.filter((c) => c.id !== colId));
    if (activeCollection !== "All") {
      setActiveCollection("All");
    }

    if (user?.uid) {
      try {
        await deleteCollection(user.uid, colId);
      } catch (err) {
        console.warn("Delete collection Firestore error:", err);
      }
    }
  };

  return (
    <main className="min-h-screen relative pb-16">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/15 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-brand-green/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 py-8 max-w-6xl space-y-8">
        {/* Header */}
        <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-yellow border-2 border-dark rounded-xl flex items-center justify-center text-2xl btn-shadow-sm">
              🔖
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-dark">
                Saved Recipes &amp; Collections
              </h1>
              <p className="text-xs md:text-sm text-gray-500 font-medium mt-0.5">
                Organize your favorite AI-generated dishes into custom cookbook folders
              </p>
            </div>
          </div>
          <span className="px-4 py-2 bg-cream border-2 border-dark rounded-full text-xs font-bold">
            {recipes.length} Saved Recipe{recipes.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Collection Manager (Tabs & Creation) */}
        <CollectionManager
          collections={collections}
          activeCollection={activeCollection}
          onSelectCollection={setActiveCollection}
          onCreateCollection={handleCreateCollection}
          onDeleteCollection={handleDeleteCollection}
        />

        {/* Favorites Grid */}
        <FavoritesList
          recipes={recipes}
          activeCollection={activeCollection}
          onUnsaveRecipe={handleUnsave}
        />
      </div>
    </main>
  );
}
