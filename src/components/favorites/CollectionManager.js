"use client";

import { useState } from "react";

export default function CollectionManager({
  collections = [],
  activeCollection = "All",
  onSelectCollection,
  onCreateCollection,
  onDeleteCollection,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newColName, setNewColName] = useState("");

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newColName.trim()) return;
    onCreateCollection?.(newColName.trim());
    setNewColName("");
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Header & Tabs bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Default "All Saved" Chip */}
          <button
            onClick={() => onSelectCollection("All")}
            className={`px-4 py-2 rounded-full border-2 text-xs font-bold transition-all ${
              activeCollection === "All"
                ? "bg-brand-orange text-white border-dark btn-shadow-sm"
                : "bg-white border-dark/20 text-dark hover:border-dark"
            }`}
            id="col-tab-all"
          >
            📚 All Saved Recipes
          </button>

          {/* Custom Collections Chips */}
          {collections.map((col) => (
            <div key={col.id} className="relative group inline-flex items-center">
              <button
                onClick={() => onSelectCollection(col.name)}
                className={`px-4 py-2 rounded-full border-2 text-xs font-bold transition-all ${
                  activeCollection === col.name
                    ? "bg-brand-yellow text-dark border-dark btn-shadow-sm"
                    : "bg-white border-dark/20 text-dark hover:border-dark"
                }`}
                id={`col-tab-${col.id}`}
              >
                📂 {col.name}
              </button>
              {/* Delete collection button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteCollection?.(col.id);
                }}
                className="ml-1 w-5 h-5 rounded-full bg-red-100 hover:bg-red-500 hover:text-white text-red-600 text-[10px] font-bold flex items-center justify-center opacity-80 hover:opacity-100 transition-all"
                title="Delete Collection"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Create Collection Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-cream border-2 border-dark rounded-full text-xs font-bold hover:bg-brand-orange hover:text-white transition-all flex items-center gap-1.5"
          id="create-collection-btn"
        >
          <span>+</span> New Collection
        </button>
      </div>

      {/* Create Collection Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/60 backdrop-blur-sm">
          <div className="bg-white border-2 border-dark rounded-2xl max-w-sm w-full p-6 card-shadow relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-xs font-bold w-7 h-7 rounded-full bg-cream border border-dark flex items-center justify-center"
            >
              ✕
            </button>
            <h3 className="text-lg font-bold mb-4">Create New Collection</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Collection Name</label>
                <input
                  type="text"
                  placeholder="e.g. Quick Weeknight Dinners"
                  value={newColName}
                  onChange={(e) => setNewColName(e.target.value)}
                  className="w-full px-3 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none"
                  required
                  autoFocus
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all"
              >
                Create Collection ✨
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
