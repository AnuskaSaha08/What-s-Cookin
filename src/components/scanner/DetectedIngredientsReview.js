"use client";

import { useState } from "react";

export default function DetectedIngredientsReview({
  detectedList = [],
  warning = null,
  onConfirm,
  onCancel,
}) {
  const [items, setItems] = useState(
    detectedList.map((i) => i.toLowerCase().trim())
  );
  const [newItem, setNewItem] = useState("");

  const handleRemove = (itemToRemove) => {
    setItems(items.filter((i) => i !== itemToRemove));
  };

  const handleAdd = () => {
    const trimmed = newItem.trim().toLowerCase();
    if (trimmed && !items.includes(trimmed)) {
      setItems([...items, trimmed]);
      setNewItem("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-brand-green/30 border-2 border-dark rounded-xl flex items-center justify-center text-xl">
          🔍
        </div>
        <div>
          <h3 className="text-lg font-bold">Review Detected Ingredients</h3>
          <p className="text-xs text-gray-500">
            Verify AI findings — edit or add any missed items below
          </p>
        </div>
      </div>

      {/* Warning message if any */}
      {warning && (
        <div className="p-3.5 bg-yellow-50 border-2 border-yellow-300 rounded-xl text-xs font-bold text-yellow-800 flex items-center gap-2">
          <span>⚠️</span>
          <span>{warning}</span>
        </div>
      )}

      {/* Quick Add Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Missed something? Type item & press Enter…"
          className="flex-1 px-3.5 py-2.5 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-orange"
        />
        <button
          onClick={handleAdd}
          disabled={!newItem.trim()}
          className="px-4 py-2.5 bg-dark text-white border-2 border-dark rounded-xl text-xs font-bold hover:bg-brand-orange disabled:opacity-40 transition-colors"
        >
          Add
        </button>
      </div>

      {/* Detected Items Pills */}
      <div className="bg-cream/50 border-2 border-dark/10 rounded-xl p-4 min-h-[100px]">
        {items.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {items.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border-2 border-dark rounded-full text-xs font-bold shadow-sm"
              >
                {item}
                <button
                  onClick={() => handleRemove(item)}
                  className="w-4 h-4 flex items-center justify-center rounded-full bg-dark/10 hover:bg-red-500 hover:text-white text-dark/60 transition-colors text-[10px] font-bold"
                  aria-label={`Remove ${item}`}
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 text-xs text-gray-400 font-medium">
            No ingredients selected. Type an item above or re-scan a clearer photo.
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="flex gap-3 pt-2">
        <button
          onClick={onCancel}
          className="flex-1 py-3 bg-cream border-2 border-dark rounded-xl text-xs font-bold hover:bg-gray-100 transition-colors"
        >
          Re-scan / Cancel
        </button>
        <button
          onClick={() => onConfirm(items)}
          disabled={items.length === 0}
          className="flex-1 py-3 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          Confirm &amp; Add ({items.length}) ✨
        </button>
      </div>
    </div>
  );
}
