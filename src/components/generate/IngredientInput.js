"use client";

import { useState, useRef } from "react";
import FridgeScannerModal from "@/components/scanner/FridgeScannerModal";

export default function IngredientInput({ ingredients, setIngredients }) {
  const [inputValue, setInputValue] = useState("");
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const inputRef = useRef(null);

  const addIngredient = () => {
    const trimmed = inputValue.trim().toLowerCase();
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients((prev) => [...prev, trimmed]);
      setInputValue("");
      inputRef.current?.focus();
    }
  };

  const removeIngredient = (ingredient) => {
    setIngredients((prev) => prev.filter((i) => i !== ingredient));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addIngredient();
    }
    // Allow backspace to remove last ingredient when input is empty
    if (e.key === "Backspace" && inputValue === "" && ingredients.length > 0) {
      setIngredients((prev) => prev.slice(0, -1));
    }
  };

  const handleConfirmedScannedIngredients = (scannedList) => {
    setIngredients((prev) => {
      const newItems = scannedList
        .map((i) => i.toLowerCase().trim())
        .filter((i) => !prev.includes(i));
      return [...prev, ...newItems];
    });
  };

  return (
    <>
      <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-yellow border-2 border-dark rounded-xl flex items-center justify-center text-xl">
              🥘
            </div>
            <div>
              <h2 className="text-lg font-bold">Your Ingredients</h2>
              <p className="text-xs text-gray-500">
                Add what you have — we'll find the recipes
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsScannerOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-brand-orange text-white border-2 border-dark rounded-full text-xs font-bold btn-shadow-sm hover:bg-orange-600 transition-colors pulse-ring"
            id="scan-fridge-btn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
              <circle cx="12" cy="13" r="3" />
            </svg>
            Scan Fridge
          </button>
        </div>

        {/* Input Area */}
        <div className="flex gap-2 mb-4">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type an ingredient and press Enter…"
              className="w-full px-4 py-3 bg-cream border-2 border-dark rounded-xl text-sm font-medium placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-brand-orange transition-all"
              id="ingredient-input"
            />
          </div>
          <button
            onClick={addIngredient}
            disabled={!inputValue.trim()}
            className="px-5 py-3 bg-dark text-white border-2 border-dark rounded-xl text-sm font-bold btn-shadow-sm hover:bg-brand-orange transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-dark"
            id="add-ingredient-btn"
          >
            Add
          </button>
        </div>

        {/* Ingredient Pills */}
        {ingredients.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {ingredients.map((ingredient) => (
              <span
                key={ingredient}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cream border-2 border-dark rounded-full text-xs font-bold group hover:bg-brand-orange/10 transition-colors"
              >
                {ingredient}
                <button
                  onClick={() => removeIngredient(ingredient)}
                  className="w-4 h-4 flex items-center justify-center rounded-full bg-dark/10 hover:bg-red-500 hover:text-white text-dark/60 transition-all text-[10px] font-bold leading-none"
                  aria-label={`Remove ${ingredient}`}
                >
                  ✕
                </button>
              </span>
            ))}
            {ingredients.length > 0 && (
              <button
                onClick={() => setIngredients([])}
                className="px-3 py-1.5 text-xs font-bold text-red-500 hover:text-red-700 transition-colors"
              >
                Clear All
              </button>
            )}
          </div>
        )}

        {/* Empty state hint */}
        {ingredients.length === 0 && (
          <div className="text-center py-4">
            <p className="text-sm text-gray-400 font-medium">
              Try adding:{" "}
              {["chicken", "rice", "garlic", "onion"].map((suggestion, i) => (
                <button
                  key={suggestion}
                  onClick={() =>
                    setIngredients((prev) =>
                      prev.includes(suggestion) ? prev : [...prev, suggestion]
                    )
                  }
                  className="text-brand-orange hover:underline font-bold"
                >
                  {suggestion}
                  {i < 3 ? ", " : ""}
                </button>
              ))}
            </p>
          </div>
        )}
      </div>

      {/* Fridge Scanner Modal */}
      <FridgeScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onIngredientsConfirmed={handleConfirmedScannedIngredients}
      />
    </>
  );
}
