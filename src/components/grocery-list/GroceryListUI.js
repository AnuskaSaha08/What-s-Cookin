"use client";

import { useState } from "react";

const CATEGORY_META = {
  Produce: { icon: "🥦", color: "bg-brand-green/20" },
  Dairy: { icon: "🧀", color: "bg-brand-yellow/30" },
  Proteins: { icon: "🍗", color: "bg-brand-orange/20" },
  Spices: { icon: "🧂", color: "bg-purple-100" },
  Staples: { icon: "🌾", color: "bg-amber-100" },
};

export default function GroceryListUI({
  categorizedItems = {},
  checkedMap = {},
  onToggleItem,
  onAddCustomItem,
}) {
  const [newItem, setNewItem] = useState("");
  const [newCat, setNewCat] = useState("Produce");
  const [copied, setCopied] = useState(false);

  const allItems = Object.values(categorizedItems).flat();
  const checkedCount = allItems.filter((i) => checkedMap[i.name]).length;
  const totalCount = allItems.length;
  const progressPct = totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0;

  // Calculate estimated total cost
  const totalEstimatedCost = allItems.reduce(
    (sum, item) => sum + (checkedMap[item.name] ? 0 : item.estPrice || 2.5),
    0
  ).toFixed(2);

  const handleAddCustom = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    onAddCustomItem?.(newItem.trim(), newCat);
    setNewItem("");
  };

  const handleCopyList = () => {
    let formatted = "🛒 WHAT'S COOKIN' GROCERY LIST\n\n";
    Object.entries(categorizedItems).forEach(([cat, items]) => {
      if (items.length > 0) {
        formatted += `--- ${cat.toUpperCase()} ---\n`;
        items.forEach((item) => {
          const isDone = checkedMap[item.name] ? "[x]" : "[ ]";
          formatted += `${isDone} ${item.name} (~$${item.estPrice})\n`;
        });
        formatted += "\n";
      }
    });

    if (navigator.clipboard) {
      navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="space-y-6">
      {/* Action & Progress Header */}
      <div className="bg-white border-2 border-dark rounded-2xl p-5 card-shadow space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold">Shopping Checklist</h3>
              <span className="px-2.5 py-0.5 bg-brand-yellow text-dark border border-dark rounded-full text-xs font-extrabold">
                Est. Total: ${totalEstimatedCost}
              </span>
            </div>
            <p className="text-xs text-gray-500 font-medium mt-0.5">
              {checkedCount} of {totalCount} items checked off
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCopyList}
              className="px-4 py-2.5 bg-dark text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-brand-orange transition-all"
              id="copy-list-btn"
            >
              {copied ? "List Copied! ✓" : "📋 Copy Shopping List"}
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1">
          <div className="h-3 bg-cream border-2 border-dark rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-green rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Add Custom Item Field */}
      <form onSubmit={handleAddCustom} className="bg-white border-2 border-dark rounded-2xl p-4 card-shadow flex flex-wrap sm:flex-nowrap gap-2">
        <input
          type="text"
          placeholder="+ Add custom item to list (e.g. Almond Milk)…"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          className="flex-1 px-3.5 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none"
        />
        <select
          value={newCat}
          onChange={(e) => setNewCat(e.target.value)}
          className="px-3 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-bold focus:outline-none"
        >
          <option value="Produce">🥦 Produce</option>
          <option value="Dairy">🧀 Dairy</option>
          <option value="Proteins">🍗 Proteins</option>
          <option value="Spices">🧂 Spices</option>
          <option value="Staples">🌾 Staples</option>
        </select>
        <button
          type="submit"
          disabled={!newItem.trim()}
          className="px-4 py-2 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold hover:bg-orange-600 disabled:opacity-40 transition-colors"
        >
          Add Item
        </button>
      </form>

      {/* Categorized Aisles List */}
      <div className="space-y-4">
        {Object.entries(categorizedItems).map(([cat, items]) => {
          if (!items || items.length === 0) return null;
          const meta = CATEGORY_META[cat] || { icon: "📦", color: "bg-cream" };
          const catChecked = items.filter((i) => checkedMap[i.name]).length;

          return (
            <div
              key={cat}
              className="bg-white border-2 border-dark rounded-2xl overflow-hidden card-shadow"
            >
              {/* Category Header */}
              <div className={`px-5 py-3 border-b-2 border-dark flex items-center justify-between ${meta.color}`}>
                <div className="flex items-center gap-2">
                  <span className="text-xl">{meta.icon}</span>
                  <h4 className="text-base font-serif font-bold text-dark">{cat}</h4>
                </div>
                <span className="text-xs font-extrabold text-dark/70">
                  {catChecked} / {items.length} bought
                </span>
              </div>

              {/* Items List */}
              <div className="p-4 divide-y divide-dark/10">
                {items.map((item) => {
                  const isChecked = Boolean(checkedMap[item.name]);
                  return (
                    <div
                      key={item.name}
                      onClick={() => onToggleItem?.(item.name)}
                      className={`py-2.5 flex items-center justify-between gap-3 cursor-pointer transition-all ${
                        isChecked ? "opacity-40 line-through" : "hover:text-brand-orange"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}}
                          className="w-4 h-4 accent-brand-orange cursor-pointer"
                        />
                        <span className="text-xs font-bold text-dark">{item.name}</span>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-cream border border-dark/20 rounded-full text-gray-500">
                        ~${item.estPrice}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
