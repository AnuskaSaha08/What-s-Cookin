"use client";

import { useState } from "react";

const QUICK_LEFTOVERS = [
  "Cooked Rice",
  "Roast Chicken",
  "Boiled Potatoes",
  "Leftover Curry",
  "Cooked Pasta",
  "Grilled Veggies",
  "Half Onion & Tomatoes",
  "Stale Bread",
];

export default function LeftoverInput({ leftovers, setLeftovers }) {
  const [inputValue, setInputValue] = useState("");

  const addLeftover = (val) => {
    const trimmed = (val || inputValue).trim();
    if (trimmed && !leftovers.includes(trimmed)) {
      setLeftovers([...leftovers, trimmed]);
      setInputValue("");
    }
  };

  const removeLeftover = (item) => {
    setLeftovers(leftovers.filter((i) => i !== item));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addLeftover();
    }
  };

  return (
    <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-green/30 border-2 border-dark rounded-xl flex items-center justify-center text-xl">
            ♻️
          </div>
          <div>
            <h2 className="text-lg font-bold">Your Leftover Food Items</h2>
            <p className="text-xs text-gray-500">List cooked meals, open cans, or extra ingredients in your fridge</p>
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. 2 cups cooked rice, half roast chicken…"
          className="flex-1 px-4 py-3 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-orange"
        />
        <button
          onClick={() => addLeftover()}
          disabled={!inputValue.trim()}
          className="px-5 py-3 bg-dark text-white border-2 border-dark rounded-xl text-xs font-bold hover:bg-brand-orange disabled:opacity-40 transition-colors"
        >
          Add Leftover
        </button>
      </div>

      {/* Quick Suggestion Chips */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
          Tap Quick Leftovers:
        </p>
        <div className="flex flex-wrap gap-2">
          {QUICK_LEFTOVERS.map((chip) => (
            <button
              key={chip}
              onClick={() => addLeftover(chip)}
              className={`px-3 py-1.5 rounded-full border-2 text-xs font-bold transition-all ${
                leftovers.includes(chip)
                  ? "bg-brand-orange text-white border-dark btn-shadow-sm"
                  : "bg-cream border-dark/20 text-dark hover:border-dark"
              }`}
            >
              + {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Added Pills */}
      {leftovers.length > 0 && (
        <div className="pt-2 border-t border-dark/10">
          <div className="flex flex-wrap gap-2">
            {leftovers.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-yellow/30 border-2 border-dark rounded-full text-xs font-bold"
              >
                🍱 {item}
                <button
                  onClick={() => removeLeftover(item)}
                  className="w-4 h-4 flex items-center justify-center rounded-full bg-dark/10 hover:bg-red-500 hover:text-white text-dark/60 transition-colors text-[10px] font-bold"
                >
                  ✕
                </button>
              </span>
            ))}
            <button
              onClick={() => setLeftovers([])}
              className="px-3 py-1 text-xs font-bold text-red-500 hover:underline"
            >
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
