"use client";

import { useState, useEffect } from "react";

const DIETS = ["Vegetarian", "Vegan", "Gluten-Free", "Keto", "Dairy-Free", "High-Protein"];
const CUISINES = ["Indian", "Italian", "Mexican", "Chinese", "Thai", "Mediterranean", "Japanese", "American"];
const GOALS = ["Weight Loss", "Maintenance", "Muscle Gain"];

export default function OnboardingModal({ isOpen, onClose, onSavePreferences }) {
  const [step, setStep] = useState(1);
  const [selectedDiets, setSelectedDiets] = useState([]);
  const [selectedCuisines, setSelectedCuisines] = useState(["Indian", "Italian"]);
  const [goal, setGoal] = useState("Weight Loss");

  useEffect(() => {
    if (isOpen && typeof window !== "undefined") {
      const stored = localStorage.getItem("user_kitchen_prefs");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed && typeof parsed === "object") {
            if (Array.isArray(parsed.dietType)) setSelectedDiets(parsed.dietType);
            if (Array.isArray(parsed.cuisine) && parsed.cuisine.length > 0) setSelectedCuisines(parsed.cuisine);
            if (parsed.goal) setGoal(parsed.goal);
          }
        } catch (e) {}
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const toggleDiet = (d) => {
    if (selectedDiets.includes(d)) {
      setSelectedDiets(selectedDiets.filter((item) => item !== d));
    } else {
      setSelectedDiets([...selectedDiets, d]);
    }
  };

  const toggleCuisine = (c) => {
    if (selectedCuisines.includes(c)) {
      setSelectedCuisines(selectedCuisines.filter((item) => item !== c));
    } else {
      setSelectedCuisines([...selectedCuisines, c]);
    }
  };

  const handleFinish = () => {
    const prefs = {
      dietType: selectedDiets,
      cuisine: selectedCuisines,
      goal,
    };
    if (typeof window !== "undefined") {
      localStorage.setItem("user_kitchen_prefs", JSON.stringify(prefs));
    }
    onSavePreferences?.(prefs);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white border-2 border-dark rounded-2xl max-w-md w-full p-6 card-shadow relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-cream border border-dark text-xs font-bold hover:bg-brand-orange hover:text-white transition-all"
        >
          ✕
        </button>

        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-extrabold uppercase tracking-wider text-brand-orange">
            Step {step} of 3
          </span>
          <div className="flex gap-1.5">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`w-5 h-2 rounded-full border border-dark transition-all ${
                  s === step ? "bg-brand-orange" : "bg-cream"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step 1: Diets */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-green/30 border-2 border-dark rounded-xl flex items-center justify-center text-xl">
                🥗
              </div>
              <div>
                <h3 className="text-lg font-serif font-bold">Dietary Restrictions</h3>
                <p className="text-xs text-gray-500">Select any diets you follow</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {DIETS.map((d) => (
                <button
                  key={d}
                  onClick={() => toggleDiet(d)}
                  className={`px-3 py-1.5 rounded-full border-2 text-xs font-bold transition-all ${
                    selectedDiets.includes(d)
                      ? "bg-brand-green text-dark border-dark btn-shadow-sm"
                      : "bg-cream border-dark/20 text-dark hover:border-dark"
                  }`}
                >
                  {selectedDiets.includes(d) ? "✓ " : ""}{d}
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full py-3 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all mt-4"
            >
              Next: Preferred Cuisines &rarr;
            </button>
          </div>
        )}

        {/* Step 2: Cuisines */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-yellow border-2 border-dark rounded-xl flex items-center justify-center text-xl">
                🍕
              </div>
              <div>
                <h3 className="text-lg font-serif font-bold">Favorite Cuisines</h3>
                <p className="text-xs text-gray-500">What flavors do you crave most?</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {CUISINES.map((c) => (
                <button
                  key={c}
                  onClick={() => toggleCuisine(c)}
                  className={`px-3 py-1.5 rounded-full border-2 text-xs font-bold transition-all ${
                    selectedCuisines.includes(c)
                      ? "bg-brand-yellow text-dark border-dark btn-shadow-sm"
                      : "bg-cream border-dark/20 text-dark hover:border-dark"
                  }`}
                >
                  {selectedCuisines.includes(c) ? "✓ " : ""}{c}
                </button>
              ))}
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 bg-cream border-2 border-dark rounded-xl text-xs font-bold hover:bg-gray-100"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 py-3 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all"
              >
                Next: Fitness Goal &rarr;
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Goal */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-orange/20 border-2 border-dark rounded-xl flex items-center justify-center text-xl">
                🎯
              </div>
              <div>
                <h3 className="text-lg font-serif font-bold">Primary Fitness Goal</h3>
                <p className="text-xs text-gray-500">Helps us tailor macro recommendations</p>
              </div>
            </div>

            <div className="space-y-2">
              {GOALS.map((g) => (
                <button
                  key={g}
                  onClick={() => setGoal(g)}
                  className={`w-full p-3 rounded-xl border-2 text-left font-bold text-xs transition-all ${
                    goal === g
                      ? "bg-brand-orange text-white border-dark btn-shadow-sm"
                      : "bg-cream border-dark/20 text-dark hover:border-dark"
                  }`}
                >
                  {goal === g ? "✓ " : ""}{g}
                </button>
              ))}
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setStep(2)}
                className="flex-1 py-3 bg-cream border-2 border-dark rounded-xl text-xs font-bold hover:bg-gray-100"
              >
                Back
              </button>
              <button
                onClick={handleFinish}
                className="flex-1 py-3 bg-brand-green text-dark border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-green-400 transition-all"
              >
                Save Preferences ✨
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
