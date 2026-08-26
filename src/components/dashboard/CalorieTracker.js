"use client";

import { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const SAMPLE_WEEKLY = [
  { day: "Mon", calories: 1850 },
  { day: "Tue", calories: 1920 },
  { day: "Wed", calories: 2100 },
  { day: "Thu", calories: 1750 },
  { day: "Fri", calories: 1980 },
  { day: "Sat", calories: 1650 },
  { day: "Sun", calories: 1450 },
];

export default function CalorieTracker({
  targetCal = 2000,
  onLogMeal,
}) {
  const [activeTab, setActiveTab] = useState("bar"); // "bar" or "line"
  const [weeklyData, setWeeklyData] = useState(SAMPLE_WEEKLY);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Today's calories calculation (using Sunday as today in sample data)
  const todayCalories = weeklyData[weeklyData.length - 1].calories;
  const pct = Math.min(Math.round((todayCalories / targetCal) * 100), 100);

  // Circular gauge SVG parameters
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (pct / 100) * circumference;

  // Log meal modal state
  const [mealName, setMealName] = useState("");
  const [mealCal, setMealCal] = useState("");
  const [category, setCategory] = useState("Lunch");

  const handleAddMeal = (e) => {
    e.preventDefault();
    if (!mealName || !mealCal) return;

    const calNum = Number(mealCal);

    // Update today's total in weekly data
    setWeeklyData((prev) =>
      prev.map((item, idx) =>
        idx === prev.length - 1
          ? { ...item, calories: item.calories + calNum }
          : item
      )
    );

    onLogMeal?.({ name: mealName, calories: calNum, category });
    setMealName("");
    setMealCal("");
    setIsModalOpen(false);
  };

  // Chart configuration
  const chartLabels = weeklyData.map((d) => d.day);
  const chartValues = weeklyData.map((d) => d.calories);

  const barData = {
    labels: chartLabels,
    datasets: [
      {
        label: "Calories (kcal)",
        data: chartValues,
        backgroundColor: chartValues.map((v) =>
          v > targetCal ? "#FF5C00" : "#4ADE80"
        ),
        borderColor: "#0F0F0F",
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const lineData = {
    labels: chartLabels,
    datasets: [
      {
        label: "Daily Calorie Intake",
        data: chartValues,
        borderColor: "#FF5C00",
        backgroundColor: "rgba(255, 92, 0, 0.15)",
        tension: 0.35,
        fill: true,
        pointBackgroundColor: "#0F0F0F",
        pointBorderColor: "#FF5C00",
        pointBorderWidth: 2,
        pointRadius: 5,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ${ctx.raw} kcal`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: "'Plus Jakarta Sans', sans-serif", weight: "bold" }, color: "#0F0F0F" },
      },
      y: {
        grid: { color: "#f0ece1" },
        ticks: { font: { family: "'Plus Jakarta Sans', sans-serif", weight: "bold" }, color: "#666" },
      },
    },
  };

  return (
    <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-orange/20 border-2 border-dark rounded-xl flex items-center justify-center text-xl">
            🔥
          </div>
          <div>
            <h3 className="text-lg font-bold">Daily Calorie Tracker</h3>
            <p className="text-xs text-gray-500">Track meal intake &amp; weekly trends</p>
          </div>
        </div>

        {/* Log Meal Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all flex items-center gap-2"
          id="log-meal-btn"
        >
          + Log a Meal
        </button>
      </div>

      {/* Main Grid: Gauge + Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        {/* Today's Gauge */}
        <div className="bg-cream/50 border-2 border-dark/10 rounded-xl p-5 text-center flex flex-col items-center justify-center">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Today's Progress</p>
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background ring */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="text-gray-200 stroke-current"
                strokeWidth="10"
                fill="transparent"
              />
              {/* Progress ring */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="text-brand-orange stroke-current transition-all duration-700 ease-out"
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-2xl font-extrabold text-dark">{todayCalories}</span>
              <span className="text-[10px] font-bold text-gray-500">/ {targetCal} kcal</span>
            </div>
          </div>
          <p className="text-xs font-bold text-gray-600 mt-2">
            {targetCal - todayCalories > 0
              ? `${targetCal - todayCalories} kcal remaining today`
              : `Goal reached! 🎉`}
          </p>
        </div>

        {/* Weekly Charts */}
        <div className="lg:col-span-2 space-y-3">
          {/* Chart View Toggle */}
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase text-gray-400">Weekly Breakdown</p>
            <div className="inline-flex p-1 bg-cream border border-dark/20 rounded-lg">
              <button
                onClick={() => setActiveTab("bar")}
                className={`px-3 py-1 text-xs font-bold rounded ${
                  activeTab === "bar" ? "bg-dark text-white" : "text-gray-600"
                }`}
              >
                Bar Chart
              </button>
              <button
                onClick={() => setActiveTab("line")}
                className={`px-3 py-1 text-xs font-bold rounded ${
                  activeTab === "line" ? "bg-dark text-white" : "text-gray-600"
                }`}
              >
                7-Day Trend
              </button>
            </div>
          </div>

          <div className="h-52 w-full">
            {activeTab === "bar" ? (
              <Bar data={barData} options={chartOptions} />
            ) : (
              <Line data={lineData} options={chartOptions} />
            )}
          </div>
        </div>
      </div>

      {/* Log Meal Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/60 backdrop-blur-sm">
          <div className="bg-white border-2 border-dark rounded-2xl max-w-sm w-full p-6 card-shadow relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-xs font-bold w-7 h-7 rounded-full bg-cream border border-dark flex items-center justify-center"
            >
              ✕
            </button>
            <h3 className="text-lg font-bold mb-4">Log a Meal</h3>
            <form onSubmit={handleAddMeal} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Meal Name</label>
                <input
                  type="text"
                  placeholder="e.g. Garlic Egg Fried Rice"
                  value={mealName}
                  onChange={(e) => setMealName(e.target.value)}
                  className="w-full px-3 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1">Calories (kcal)</label>
                  <input
                    type="number"
                    placeholder="420"
                    value={mealCal}
                    onChange={(e) => setMealCal(e.target.value)}
                    className="w-full px-3 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none"
                  >
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Dinner">Dinner</option>
                    <option value="Snack">Snack</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all"
              >
                Log Meal &amp; Update Tracker ✓
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
