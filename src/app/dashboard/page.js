"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import StreakBadge from "@/components/dashboard/StreakBadge";
import GoalsSummary from "@/components/dashboard/GoalsSummary";
import CalorieTracker from "@/components/dashboard/CalorieTracker";
import CookingHistory from "@/components/dashboard/CookingHistory";
import { logCalories, getUserProfile } from "@/lib/firestore/users";

export default function DashboardPage() {
  const { user, updateUserDisplayName } = useAuth();

  const [userGoals, setUserGoals] = useState({
    goal: "Weight Loss",
    targetCal: 2000,
    weight: 72,
    targetWeight: 68,
  });

  useEffect(() => {
    const targetUid = user?.uid || "demo-user";
    async function fetchProfile() {
      try {
        const prof = await getUserProfile(targetUid);
        if (prof?.displayName) {
          updateUserDisplayName?.(prof.displayName);
        }
      } catch (e) {}
    }
    if (user?.uid) fetchProfile();
  }, [user?.uid]);

  const handleUpdateGoals = (newGoals) => {
    setUserGoals(newGoals);
  };

  const handleLogMeal = async (mealData) => {
    // If logged in, persist to Firestore
    if (user?.uid) {
      try {
        const todayStr = new Date().toISOString().split("T")[0];
        await logCalories(user.uid, todayStr, mealData);
      } catch (err) {
        console.warn("Firestore calorie log warning:", err);
      }
    }
  };

  if (!user) {
    return (
      <main className="min-h-screen relative flex items-center justify-center p-6 pb-16">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/15 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-brand-green/10 rounded-full blur-3xl -z-10" />

        <div className="bg-white border-2 border-dark rounded-2xl p-8 max-w-md w-full text-center card-shadow space-y-4">
          <div className="w-16 h-16 bg-brand-yellow/30 border-2 border-dark rounded-2xl flex items-center justify-center text-3xl mx-auto btn-shadow-sm">
            🔒
          </div>
          <h2 className="text-2xl font-serif font-bold text-dark">Sign In Required</h2>
          <p className="text-xs text-gray-500 font-medium leading-relaxed">
            Your personal Dashboard (calorie tracker, cooking streak, and fitness goals) is unlocked after you sign in to your What's Cookin account!
          </p>
          <div className="pt-2 flex flex-col gap-3">
            <Link
              href="/login"
              className="w-full py-3 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all text-center"
              id="dashboard-signin-btn"
            >
              Sign In to Access Dashboard &rarr;
            </Link>
            <Link
              href="/signup"
              className="w-full py-3 bg-cream border-2 border-dark rounded-xl text-xs font-bold hover:bg-white transition-all text-center"
            >
              Create Free Account
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const displayName = user?.displayName || "Chef";

  return (
    <main className="min-h-screen relative pb-16">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/15 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-brand-green/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 py-8 max-w-6xl space-y-8">
        {/* Welcome Header */}
        <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-brand-orange border-2 border-dark rounded-2xl flex items-center justify-center text-2xl text-white font-black btn-shadow-sm">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-dark">
                Welcome back, {displayName}! 👋
              </h1>
              <p className="text-xs md:text-sm text-gray-500 font-medium mt-0.5">
                Here's your nutritional summary, calorie tracker, and recent cooking activity.
              </p>
            </div>
          </div>
        </div>

        {/* Top Grid: Streak Badge + Goals Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <StreakBadge streakCount={5} />
          <GoalsSummary
            initialGoal={userGoals.goal}
            initialTargetCal={userGoals.targetCal}
            initialWeight={userGoals.weight}
            initialTargetWeight={userGoals.targetWeight}
            onUpdateGoals={handleUpdateGoals}
          />
        </div>

        {/* Calorie Tracker (Charts + Progress + Log Meal) */}
        <CalorieTracker
          targetCal={userGoals.targetCal}
          onLogMeal={handleLogMeal}
        />

        {/* Recent Cooking History */}
        <CookingHistory />
      </div>
    </main>
  );
}
