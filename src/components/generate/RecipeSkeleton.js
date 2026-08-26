"use client";

export default function RecipeSkeleton({ count = 3 }) {
  return (
    <div>
      {/* Skeleton header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl skeleton-shimmer border-2 border-dark/10" />
        <div className="space-y-2">
          <div className="w-32 h-5 rounded-lg skeleton-shimmer" />
          <div className="w-48 h-3 rounded-lg skeleton-shimmer" />
        </div>
      </div>

      {/* Skeleton cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={`skeleton-${i}`}
            className="bg-white border-2 border-dark/10 rounded-2xl overflow-hidden"
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            {/* Accent bar */}
            <div className="h-2 skeleton-shimmer" />

            <div className="p-5 space-y-4">
              {/* Title + save */}
              <div className="flex items-start justify-between">
                <div className="w-3/4 h-6 rounded-lg skeleton-shimmer" />
                <div className="w-9 h-9 rounded-full skeleton-shimmer" />
              </div>

              {/* Badges */}
              <div className="flex gap-2">
                <div className="w-16 h-6 rounded-full skeleton-shimmer" />
                <div className="w-20 h-6 rounded-full skeleton-shimmer" />
                <div className="w-24 h-6 rounded-full skeleton-shimmer" />
              </div>

              {/* Match bar */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <div className="w-24 h-3 rounded-lg skeleton-shimmer" />
                  <div className="w-8 h-3 rounded-lg skeleton-shimmer" />
                </div>
                <div className="h-2.5 rounded-full skeleton-shimmer" />
              </div>

              {/* Missing ingredients */}
              <div className="space-y-1.5">
                <div className="w-28 h-2.5 rounded-lg skeleton-shimmer" />
                <div className="flex gap-1">
                  <div className="w-16 h-5 rounded-full skeleton-shimmer" />
                  <div className="w-14 h-5 rounded-full skeleton-shimmer" />
                  <div className="w-18 h-5 rounded-full skeleton-shimmer" />
                </div>
              </div>

              {/* Nutrition stats */}
              <div className="pt-4 border-t border-dark/5">
                <div className="grid grid-cols-4 gap-2">
                  {Array.from({ length: 4 }).map((_, j) => (
                    <div key={`nutr-${j}`} className="flex flex-col items-center gap-1">
                      <div className="w-8 h-4 rounded skeleton-shimmer" />
                      <div className="w-10 h-2.5 rounded skeleton-shimmer" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Loading message */}
      <div className="text-center mt-8">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-brand-yellow/20 border-2 border-dark/10 rounded-full">
          <div className="w-5 h-5 border-2 border-brand-orange border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-bold text-gray-600">
            Our AI chef is crafting recipes for you…
          </span>
        </div>
      </div>
    </div>
  );
}
