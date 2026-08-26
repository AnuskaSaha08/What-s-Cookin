"use client";

import { useState } from "react";

export default function RecipeActions({
  onSave,
  isSaved = false,
  onOpenRemix,
  onStartCooking,
  recipeName = "Recipe",
}) {
  const [saved, setSaved] = useState(isSaved);
  const [copied, setCopied] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState("");
  const [collections, setCollections] = useState(["Quick Dinners", "Healthy Picks", "Weekend Treats"]);

  const handleSave = () => {
    setSaved(!saved);
    onSave?.(!saved);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleAddToCollection = (colName) => {
    setSelectedCollection(colName);
    setCollectionOpen(false);
  };

  return (
    <div className="bg-white border-2 border-dark rounded-2xl p-4 card-shadow flex flex-wrap items-center justify-between gap-3">
      {/* Save, Cooking Mode & Remix Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Start Cooking Assistant */}
        <button
          onClick={onStartCooking}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all"
          id="action-cook-mode-btn"
        >
          <span>👨‍🍳 Start Cooking Mode</span>
        </button>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-dark text-xs font-bold transition-all ${
            saved
              ? "bg-brand-green text-dark btn-shadow-sm"
              : "bg-cream text-dark hover:bg-brand-orange/10"
          }`}
          id="action-save-btn"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={saved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          {saved ? "Saved in Favorites" : "Save to Favorites"}
        </button>

        {/* Remix Button */}
        <button
          onClick={onOpenRemix}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-yellow text-dark border-2 border-dark rounded-xl text-xs font-bold btn-shadow-sm hover:bg-yellow-400 transition-all"
          id="action-remix-btn"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
          </svg>
          Remix Recipe ✨
        </button>
      </div>

      {/* Collection & Share Buttons */}
      <div className="flex items-center gap-3 relative">
        {/* Add to Collection Dropdown */}
        <div className="relative">
          <button
            onClick={() => setCollectionOpen(!collectionOpen)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-cream border-2 border-dark rounded-xl text-xs font-bold hover:bg-white transition-all"
            id="action-collection-btn"
          >
            📂 {selectedCollection ? selectedCollection : "Add to Collection"} ▾
          </button>

          {collectionOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border-2 border-dark rounded-xl p-2 card-shadow z-20">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-2 py-1">
                Select Collection
              </p>
              {collections.map((col) => (
                <button
                  key={col}
                  onClick={() => handleAddToCollection(col)}
                  className={`w-full text-left px-3 py-2 text-xs font-bold rounded-lg transition-colors ${
                    selectedCollection === col
                      ? "bg-brand-orange text-white"
                      : "hover:bg-cream text-dark"
                  }`}
                >
                  {selectedCollection === col ? "✓ " : ""}{col}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Share Button */}
        <button
          onClick={handleShare}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-dark text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow-sm hover:bg-brand-orange transition-all"
          id="action-share-btn"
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
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
          {copied ? "Link Copied! ✓" : "Share"}
        </button>
      </div>
    </div>
  );
}
