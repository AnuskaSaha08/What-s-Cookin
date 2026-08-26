export default function Loading() {
  return (
    <div className="container mx-auto px-6 py-12 max-w-6xl space-y-6">
      <div className="h-24 bg-white border-2 border-dark/10 rounded-2xl p-6 skeleton-shimmer" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-64 bg-white border-2 border-dark/10 rounded-2xl p-5 skeleton-shimmer" />
        <div className="h-64 bg-white border-2 border-dark/10 rounded-2xl p-5 skeleton-shimmer" />
        <div className="h-64 bg-white border-2 border-dark/10 rounded-2xl p-5 skeleton-shimmer" />
      </div>
    </div>
  );
}
