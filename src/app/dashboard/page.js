"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import StreakBadge from "@/components/dashboard/StreakBadge";
import GoalsSummary from "@/components/dashboard/GoalsSummary";
import CalorieTracker from "@/components/dashboard/CalorieTracker";
import CookingHistory from "@/components/dashboard/CookingHistory";
import { logCalories, getCalorieLogs, getUserProfile, updateUserProfile } from "@/lib/firestore/users";

function getWeekDays() {
  const now = new Date();
  const currentDay = now.getDay(); // 0 = Sun, 1 = Mon, ...
  const distToMon = currentDay === 0 ? -6 : 1 - currentDay;
  const monday = new Date(now);
  monday.setDate(now.getDate() + distToMon);

  const days = [];
  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const dayShorts = ["M", "T", "W", "T", "F", "S", "S"];
  const todayStr = now.toISOString().split("T")[0];

  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const dateStr = d.toISOString().split("T")[0];
    days.push({
      short: dayShorts[i],
      full: dayNames[i],
      dateStr,
      isToday: dateStr === todayStr,
    });
  }
  return days;
}

export default function DashboardPage() {
  const { user, updateUserDisplayName } = useAuth();
  const uid = user?.uid || "demo-user";

  const [userGoals, setUserGoals] = useState({
    goal: "Weight Loss",
    targetCal: 2000,
    weight: 72,
    targetWeight: 68,
  });

  const [weeklyData, setWeeklyData] = useState([]);
  const [todayCalories, setTodayCalories] = useState(0);
  const [streakCount, setStreakCount] = useState(0);
  const [weekDaysStatus, setWeekDaysStatus] = useState([]);
  const [cookingHistory, setCookingHistory] = useState([]);

  // Load real-time goals, logs, and history
  const loadDashboardData = useCallback(async () => {
    const weekDays = getWeekDays();
    const todayStr = new Date().toISOString().split("T")[0];

    // 1. Goals
    let currentGoals = {
      goal: "Weight Loss",
      targetCal: 2000,
      weight: 72,
      targetWeight: 68,
    };

    if (typeof window !== "undefined") {
      try {
        const storedGoals = localStorage.getItem("user_goals_" + uid);
        if (storedGoals) {
          currentGoals = { ...currentGoals, ...JSON.parse(storedGoals) };
        }
      } catch (e) {}
    }

    if (user?.uid) {
      try {
        const prof = await getUserProfile(user.uid);
        if (prof?.displayName) updateUserDisplayName?.(prof.displayName);
        if (prof?.goals) {
          currentGoals = { ...currentGoals, ...prof.goals };
        }
      } catch (e) {}
    }

    setUserGoals(currentGoals);

    // 2. Calorie Logs (Weekly Breakdown & Today's Total)
    let logsMap = {};
    if (typeof window !== "undefined") {
      try {
        const storedLogs = localStorage.getItem("calorie_logs_" + uid);
        if (storedLogs) logsMap = JSON.parse(storedLogs);
      } catch (e) {}
    }

    if (user?.uid) {
      try {
        const firestoreLogs = await getCalorieLogs(user.uid);
        if (Array.isArray(firestoreLogs)) {
          firestoreLogs.forEach((entry) => {
            if (entry.dateId && entry.totalCalories !== undefined) {
              logsMap[entry.dateId] = entry.meals || [];
            }
          });
        }
      } catch (e) {}
    }

    // Build weekly data array for Chart
    const computedWeekly = weekDays.map((day) => {
      const dayMeals = logsMap[day.dateStr] || [];
      const cal = dayMeals.reduce((sum, m) => sum + (Number(m.calories) || 0), 0);
      return {
        day: day.full,
        dateStr: day.dateStr,
        calories: cal,
      };
    });

    setWeeklyData(computedWeekly);

    // Today's calories
    const todayEntry = computedWeekly.find((d) => d.dateStr === todayStr);
    const todayCalSum = todayEntry ? todayEntry.calories : 0;
    setTodayCalories(todayCalSum);

    // 3. Week days status & Streak calculation
    let currentStreak = 0;
    const daysWithStatus = weekDays.map((day) => {
      const dayEntry = computedWeekly.find((d) => d.dateStr === day.dateStr);
      const isCooked = dayEntry && dayEntry.calories > 0;
      return {
        short: day.short,
        full: day.full,
        cooked: isCooked,
      };
    });

    // Calculate active streak
    for (let i = daysWithStatus.length - 1; i >= 0; i--) {
      if (daysWithStatus[i].cooked) {
        currentStreak++;
      } else {
        const dayObj = weekDays[i];
        if (dayObj.isToday) continue;
        break;
      }
    }

    setStreakCount(currentStreak);
    setWeekDaysStatus(daysWithStatus);

    // 4. Cooking History
    let historyList = [];
    if (typeof window !== "undefined") {
      try {
        const storedHistory = localStorage.getItem("cooking_history_" + uid);
        if (storedHistory) {
          historyList = JSON.parse(storedHistory);
        }
      } catch (e) {}
    }

    setCookingHistory(historyList);
  }, [uid, user?.uid, updateUserDisplayName]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  // Handler for updating goals
  const handleUpdateGoals = async (newGoals) => {
    setUserGoals(newGoals);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("user_goals_" + uid, JSON.stringify(newGoals));
      } catch (e) {}
    }
    if (user?.uid) {
      try {
        await updateUserProfile(user.uid, { goals: newGoals });
      } catch (e) {}
    }
  };

  // Handler for logging a meal
  const handleLogMeal = async (mealData) => {
    const todayStr = new Date().toISOString().split("T")[0];
    const newMealItem = {
      id: mealData.name.toLowerCase().replace(/\s+/g, "-"),
      name: mealData.name,
      calories: Number(mealData.calories),
      category: mealData.category || "Lunch",
      time: 20,
      difficulty: "Easy",
      date: "Today, " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      loggedAt: new Date().toISOString(),
    };

    // 1. Update local storage logs
    if (typeof window !== "undefined") {
      try {
        const storedLogs = JSON.parse(localStorage.getItem("calorie_logs_" + uid) || "{}");
        const todayMeals = storedLogs[todayStr] || [];
        storedLogs[todayStr] = [...todayMeals, newMealItem];
        localStorage.setItem("calorie_logs_" + uid, JSON.stringify(storedLogs));

        // Update cooking history
        const storedHistory = JSON.parse(localStorage.getItem("cooking_history_" + uid) || "[]");
        const updatedHistory = [newMealItem, ...storedHistory.filter((h) => h.name !== newMealItem.name)].slice(0, 10);
        localStorage.setItem("cooking_history_" + uid, JSON.stringify(updatedHistory));
      } catch (e) {}
    }

    // 2. Persist to Firestore if user logged in
    if (user?.uid) {
      try {
        await logCalories(user.uid, todayStr, newMealItem);
      } catch (err) {
        console.warn("Firestore calorie log warning:", err);
      }
    }

    // 3. Reload dashboard state instantly
    await loadDashboardData();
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
          <StreakBadge streakCount={streakCount} weekDays={weekDaysStatus} />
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
          weeklyData={weeklyData}
          todayCalories={todayCalories}
          onLogMeal={handleLogMeal}
        />

        {/* Recent Cooking History */}
        <CookingHistory history={cookingHistory} />
      </div>
    </main>
  );
}
