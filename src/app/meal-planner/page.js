"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import MealPlanForm from "@/components/meal-planner/MealPlanForm";
import WeeklyPlanGrid from "@/components/meal-planner/WeeklyPlanGrid";
import { saveMealPlan, getActiveMealPlan } from "@/lib/firestore/users";

export default function MealPlannerPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [activePlan, setActivePlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saveStatus, setSaveStatus] = useState("");

  // Load active plan from localStorage or Cloud (Firestore)
  useEffect(() => {
    // 1. Read stored local active plan if present
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("active_meal_plan");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed && typeof parsed === "object" && Object.keys(parsed).length > 0) {
            setActivePlan(parsed);
          }
        } catch (e) {}
      }
    }

    // 2. If authenticated, fetch active plan from Firestore
    if (user?.uid) {
      async function loadPlan() {
        try {
          const planData = await getActiveMealPlan(user.uid);
          if (planData && planData.plan) {
            setActivePlan(planData.plan);
            if (typeof window !== "undefined") {
              localStorage.setItem("active_meal_plan", JSON.stringify(planData.plan));
            }
          }
        } catch (err) {
          console.warn("Firestore meal plan load warning:", err);
        }
      }
      loadPlan();
    }
  }, [user]);

  const handleGenerate = async (formData) => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/meal-plan/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.status === 429) {
        setError("Generation limit reached. Please wait a minute before generating again.");
        return;
      }

      if (!res.ok) throw new Error("Failed to generate meal plan");

      const generatedPlan = await res.json();
      setActivePlan(generatedPlan);
      if (typeof window !== "undefined") {
        localStorage.setItem("active_meal_plan", JSON.stringify(generatedPlan));
      }
    } catch (err) {
      console.error(err);
      setError("Failed to generate plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSavePlan = async () => {
    setSaveStatus("Saving...");
    if (activePlan && typeof window !== "undefined") {
      localStorage.setItem("active_meal_plan", JSON.stringify(activePlan));
    }
    if (user?.uid && activePlan) {
      try {
        await saveMealPlan(user.uid, { plan: activePlan });
        setSaveStatus("Saved to Cloud ✓");
      } catch (err) {
        console.warn("Save plan error:", err);
        setSaveStatus("Saved locally");
      }
    } else {
      setSaveStatus("Saved locally");
    }
    setTimeout(() => setSaveStatus(""), 3000);
  };

  const handleGenerateGroceryList = () => {
    router.push("/grocery-list");
  };

  return (
    <main className="min-h-screen relative pb-16">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/15 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-brand-green/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 py-8 max-w-6xl space-y-8">
        {/* Header */}
        <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-green border-2 border-dark rounded-xl flex items-center justify-center text-2xl btn-shadow-sm">
              🗓️
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-dark">
                AI Meal Planner &amp; Schedule
              </h1>
              <p className="text-xs md:text-sm text-gray-500 font-medium mt-0.5">
                Generate 7-day personalized meal calendars based on your goals &amp; budget
              </p>
            </div>
          </div>
          {saveStatus && (
            <span className="px-4 py-2 bg-brand-yellow border-2 border-dark rounded-full text-xs font-extrabold btn-shadow-sm animate-pulse">
              {saveStatus}
            </span>
          )}
        </div>

        {/* Error message if any */}
        {error && (
          <div className="p-4 bg-red-50 border-2 border-red-300 rounded-xl text-xs font-bold text-red-600 flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Form setup */}
        <MealPlanForm onGenerate={handleGenerate} loading={loading} />

        {/* 7-Day Weekly Grid */}
        <WeeklyPlanGrid
          plan={activePlan}
          onSavePlan={handleSavePlan}
          onGenerateGroceryList={handleGenerateGroceryList}
        />
      </div>
    </main>
  );
}
