"use client";

import { useState } from "react";

export default function PantryFilter({ pantryItems = [], setPantryItems }) {
  const [inputValue, setInputValue] = useState("");

  const addPantryItem = () => {
    const trimmed = inputValue.trim().toLowerCase();
    if (trimmed && !pantryItems.includes(trimmed)) {
      setPantryItems([...pantryItems, trimmed]);
      setInputValue("");
    }
  };

  const removePantryItem = (item) => {
    setPantryItems(pantryItems.filter((i) => i !== item));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addPantryItem();
    }
  };

  return (
    <div className="bg-white border-2 border-dark rounded-2xl p-5 card-shadow space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-yellow border-2 border-dark rounded-xl flex items-center justify-center text-xl">
            🥫
          </div>
          <div>
            <h3 className="text-lg font-bold">Items Already in Your Pantry</h3>
            <p className="text-xs text-gray-500">Items listed here will be subtracted from your shopping list</p>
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
          placeholder="e.g. Salt, Olive oil, Garlic, Soy sauce…"
          className="flex-1 px-3.5 py-2.5 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-orange"
        />
        <button
          onClick={addPantryItem}
          disabled={!inputValue.trim()}
          className="px-4 py-2.5 bg-dark text-white border-2 border-dark rounded-xl text-xs font-bold hover:bg-brand-orange disabled:opacity-40 transition-colors"
        >
          Subtract Item
        </button>
      </div>

      {/* Pantry Pills */}
      {pantryItems.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {pantryItems.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-cream border-2 border-dark rounded-full text-xs font-bold"
            >
              ✓ {item}
              <button
                onClick={() => removePantryItem(item)}
                className="w-4 h-4 flex items-center justify-center rounded-full bg-dark/10 hover:bg-red-500 hover:text-white text-dark/60 transition-colors text-[10px] font-bold"
              >
                ✕
              </button>
            </span>
          ))}
          <button
            onClick={() => setPantryItems([])}
            className="text-xs font-bold text-red-500 hover:underline px-2"
          >
            Clear Pantry
          </button>
        </div>
      )}
    </div>
  );
}
