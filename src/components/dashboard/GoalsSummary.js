"use client";

import { useState, useEffect } from "react";

export default function GoalsSummary({
  initialGoal = "Weight Loss",
  initialTargetCal = 2000,
  initialWeight = 72,
  initialTargetWeight = 68,
  onUpdateGoals,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [goal, setGoal] = useState(initialGoal);
  const [targetCal, setTargetCal] = useState(initialTargetCal);
  const [weight, setWeight] = useState(initialWeight);
  const [targetWeight, setTargetWeight] = useState(initialTargetWeight);

  useEffect(() => {
    setGoal(initialGoal);
    setTargetCal(initialTargetCal);
    setWeight(initialWeight);
    setTargetWeight(initialTargetWeight);
  }, [initialGoal, initialTargetCal, initialWeight, initialTargetWeight]);

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateGoals?.({
      goal,
      targetCal: Number(targetCal),
      weight: Number(weight),
      targetWeight: Number(targetWeight),
    });
    setIsEditing(false);
  };

  return (
    <div className="bg-white border-2 border-dark rounded-2xl p-5 card-shadow relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-yellow border-2 border-dark rounded-xl flex items-center justify-center text-xl">
            🎯
          </div>
          <div>
            <h3 className="text-lg font-bold">Fitness &amp; Diet Goals</h3>
            <p className="text-xs text-gray-500">Your current nutrition target</p>
          </div>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-3 py-1.5 bg-cream border-2 border-dark rounded-xl text-xs font-bold hover:bg-brand-orange hover:text-white transition-all"
        >
          {isEditing ? "Cancel" : "Edit Goals ✏️"}
        </button>
      </div>

      {/* View Mode */}
      {!isEditing ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-cream/60 border border-dark/10 rounded-xl">
            <p className="text-[10px] font-bold uppercase text-gray-400">Current Goal</p>
            <p className="text-sm font-extrabold text-brand-orange mt-0.5">{goal}</p>
          </div>
          <div className="p-3 bg-cream/60 border border-dark/10 rounded-xl">
            <p className="text-[10px] font-bold uppercase text-gray-400">Daily Target</p>
            <p className="text-sm font-extrabold text-dark mt-0.5">{targetCal} kcal</p>
          </div>
          <div className="p-3 bg-cream/60 border border-dark/10 rounded-xl">
            <p className="text-[10px] font-bold uppercase text-gray-400">Current Weight</p>
            <p className="text-sm font-extrabold text-dark mt-0.5">{weight} kg</p>
          </div>
          <div className="p-3 bg-cream/60 border border-dark/10 rounded-xl">
            <p className="text-[10px] font-bold uppercase text-gray-400">Target Weight</p>
            <p className="text-sm font-extrabold text-green-600 mt-0.5">{targetWeight} kg</p>
          </div>
        </div>
      ) : (
        /* Edit Mode Form */
        <form onSubmit={handleSave} className="space-y-4 pt-2 border-t border-dark/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Fitness Goal</label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full px-3 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-bold focus:outline-none"
              >
                <option value="Weight Loss">Weight Loss</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Muscle Gain">Muscle Gain</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Daily Calorie Target (kcal)</label>
              <input
                type="number"
                value={targetCal}
                onChange={(e) => setTargetCal(e.target.value)}
                className="w-full px-3 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-bold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Current Weight (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-3 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-bold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Target Weight (kg)</label>
              <input
                type="number"
                value={targetWeight}
                onChange={(e) => setTargetWeight(e.target.value)}
                className="w-full px-3 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-bold focus:outline-none"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all"
          >
            Save Updated Goals ✓
          </button>
        </form>
      )}
    </div>
  );
}
