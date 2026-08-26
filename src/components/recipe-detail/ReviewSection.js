"use client";

import { useState } from "react";

const INITIAL_REVIEWS = [
  {
    id: 1,
    name: "Chef Ananya",
    rating: 5,
    date: "2 days ago",
    comment: "Turned out super flavorful! Used slightly extra garlic as recommended.",
  },
  {
    id: 2,
    name: "Rahul M.",
    rating: 4,
    date: "1 week ago",
    comment: "Great quick weeknight meal. Easy instructions and good macro balance.",
  },
];

export default function ReviewSection() {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const newRev = {
      id: Date.now(),
      name: name.trim() || "Cook",
      rating,
      date: "Just now",
      comment: comment.trim(),
    };

    setReviews([newRev, ...reviews]);
    setComment("");
    setName("");
  };

  const avgRating = (
    reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)
  ).toFixed(1);

  return (
    <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-yellow border-2 border-dark rounded-xl flex items-center justify-center text-xl">
            ⭐
          </div>
          <div>
            <h3 className="text-lg font-bold">Community Reviews</h3>
            <p className="text-xs text-gray-500">
              {reviews.length} review{reviews.length !== 1 ? "s" : ""} &middot; {avgRating} ★ average
            </p>
          </div>
        </div>
      </div>

      {/* Add Review Form */}
      <form onSubmit={handleSubmit} className="bg-cream border-2 border-dark/20 rounded-xl p-4 space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Leave a Review</p>
        
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-600">Rating:</span>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className="text-lg focus:outline-none transition-transform hover:scale-125"
            >
              {star <= rating ? "★" : "☆"}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input
            type="text"
            placeholder="Your Name (optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-3 py-2 bg-white border border-dark/20 rounded-lg text-xs font-medium focus:outline-none focus:border-dark"
          />
          <input
            type="text"
            placeholder="How did it turn out?"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="sm:col-span-2 px-3 py-2 bg-white border border-dark/20 rounded-lg text-xs font-medium focus:outline-none focus:border-dark"
          />
        </div>

        <button
          type="submit"
          disabled={!comment.trim()}
          className="px-4 py-2 bg-dark text-white border border-dark rounded-lg text-xs font-bold hover:bg-brand-orange disabled:opacity-40 transition-colors"
        >
          Post Review
        </button>
      </form>

      {/* Reviews List */}
      <div className="space-y-3">
        {reviews.map((rev) => (
          <div key={rev.id} className="p-3.5 bg-cream/40 border border-dark/10 rounded-xl">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-dark">{rev.name}</span>
              <span className="text-[10px] text-gray-400 font-medium">{rev.date}</span>
            </div>
            <div className="text-brand-orange text-xs mb-1">{"★".repeat(rev.rating)}</div>
            <p className="text-xs text-gray-700 font-medium">{rev.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
