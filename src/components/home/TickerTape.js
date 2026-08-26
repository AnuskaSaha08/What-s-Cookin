export default function TickerTape() {
  const items = [
    "🍱 AI Recipe Generator",
    "📸 Fridge Scanner",
    "📅 Smart Meal Planner",
    "🛒 Grocery List Builder",
    "🔥 Nutrition Analyzer",
    "🎙️ Voice Chef Assistant",
    "♻️ Leftover Optimizer",
    "🔀 Recipe Remix"
  ];

  return (
    <div className="border-y-2 border-dark bg-brand-orange py-3 overflow-hidden">
      <div className="marquee-track animate-marquee">
        <div className="flex items-center gap-10 px-6 text-white font-bold text-sm uppercase tracking-wide whitespace-nowrap">
          {items.map((item, index) => (
            <span key={`ticker-1-${index}`} className="flex items-center gap-10">
              <span>{item}</span>
              <span>&middot;</span>
            </span>
          ))}
          {/* Duplicate for seamless loop */}
          {items.map((item, index) => (
            <span key={`ticker-2-${index}`} className="flex items-center gap-10">
              <span>{item}</span>
              <span>&middot;</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
