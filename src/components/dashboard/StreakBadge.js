"use client";

const DEFAULT_DAYS = [
  { short: "M", full: "Mon", cooked: false },
  { short: "T", full: "Tue", cooked: false },
  { short: "W", full: "Wed", cooked: false },
  { short: "T", full: "Thu", cooked: false },
  { short: "F", full: "Fri", cooked: false },
  { short: "S", full: "Sat", cooked: false },
  { short: "S", full: "Sun", cooked: false },
];

export default function StreakBadge({ streakCount = 0, weekDays = DEFAULT_DAYS }) {
  const daysToRender = weekDays.length > 0 ? weekDays : DEFAULT_DAYS;

  return (
    <div className="bg-white border-2 border-dark rounded-2xl p-5 card-shadow flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Streak Count & Fire */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-brand-orange/20 border-2 border-dark rounded-xl flex items-center justify-center text-2xl animate-pulse">
          🔥
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-extrabold text-dark">{streakCount}-Day Streak!</h3>
            <span className="px-2 py-0.5 bg-brand-yellow text-dark text-[10px] font-extrabold rounded-full border border-dark">
              {streakCount > 0 ? "Active" : "Start Today"}
            </span>
          </div>
          <p className="text-xs text-gray-500 font-medium">
            {streakCount > 0
              ? `You've cooked or logged meals ${streakCount} day${streakCount !== 1 ? "s" : ""} in a row!`
              : "Log your first meal today to start your home cooking streak!"}
          </p>
        </div>
      </div>

      {/* Days of Week Tracker */}
      <div className="flex items-center gap-1.5 bg-cream border-2 border-dark/20 p-2 rounded-xl">
        {daysToRender.map((d, i) => (
          <div
            key={i}
            className={`w-7 h-7 rounded-lg border flex flex-col items-center justify-center transition-all ${
              d.cooked
                ? "bg-brand-green border-dark text-dark font-extrabold text-xs btn-shadow-sm"
                : "bg-white border-dark/20 text-gray-400 text-[10px] font-bold"
            }`}
            title={`${d.full}: ${d.cooked ? "Logged" : "Not yet"}`}
          >
            {d.cooked ? "✓" : d.short}
          </div>
        ))}
      </div>
    </div>
  );
}
