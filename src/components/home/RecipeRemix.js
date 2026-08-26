export default function RecipeRemix() {
  return (
    <section className="container mx-auto px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Recipe Remix */}
        <div className="bg-dark text-white border-2 border-dark rounded-2xl p-8 card-shadow relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-orange/20 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <span className="inline-block px-3 py-1 bg-brand-orange text-white text-xs font-bold rounded-full mb-6 border border-white/20">
              🔀 AI Remix
            </span>
            <h3 className="text-3xl font-serif font-bold mb-4">Transform Any Recipe Into Something New</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Got a recipe you love? Remix it. Make it Vegan, cut the calories, or boost the protein — with one click.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-white/10 border border-white/20 rounded-xl hover:bg-white/15 transition-colors cursor-pointer">
                <span className="text-xl">🌱</span>
                <div>
                  <p className="text-sm font-bold">Vegan Version</p>
                  <p className="text-xs text-gray-400">Swap meat & dairy for plant-based alternatives</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/10 border border-white/20 rounded-xl hover:bg-white/15 transition-colors cursor-pointer">
                <span className="text-xl">⚡</span>
                <div>
                  <p className="text-sm font-bold">Low-Calorie Version</p>
                  <p className="text-xs text-gray-400">Lighter methods, reduced oils, same great taste</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-brand-orange/20 border border-brand-orange/50 rounded-xl hover:bg-brand-orange/30 transition-colors cursor-pointer">
                <span className="text-xl">💪</span>
                <div>
                  <p className="text-sm font-bold">High-Protein Version</p>
                  <p className="text-xs text-gray-400">Added protein sources, optimized macros</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cooking Assistant Mode */}
        <div className="bg-cream border-2 border-dark rounded-2xl p-8 card-shadow relative overflow-hidden">
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-green/20 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <span className="inline-block px-3 py-1 bg-brand-green border border-dark text-dark text-xs font-bold rounded-full mb-6">
              👨‍🍳 Step-by-Step
            </span>
            <h3 className="text-3xl font-serif font-bold mb-4">Cooking Assistant Mode</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Follow every step in real time. Built-in timers, voice guidance, and progress tracking — optimized for one-hand mobile use while you cook.
            </p>
            {/* Step UI mock */}
            <div className="bg-white border-2 border-dark rounded-xl p-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-brand-green border border-dark rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">✓</div>
                <p className="text-sm text-gray-400 line-through">Heat oil in a pan over medium heat</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-dark text-white border border-dark rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">2</div>
                <div className="w-full">
                  <p className="text-sm font-bold">Add onions and sauté until golden</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-brand-orange/20 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-orange rounded-full w-2/3"></div>
                    </div>
                    <span className="text-xs font-bold text-brand-orange">4:12</span>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 opacity-40">
                <div className="w-6 h-6 bg-dark/20 border border-dark/30 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">3</div>
                <p className="text-sm">Add spices and cook for 2 minutes</p>
              </div>
            </div>
            {/* Progress */}
            <div className="mt-4 flex items-center justify-between">
              <p className="text-xs font-bold text-gray-500">Step 2 of 7</p>
              <div className="flex gap-1.5">
                <button className="px-4 py-2 bg-dark text-white text-xs font-bold rounded-lg border border-dark btn-shadow-sm">Next Step &rarr;</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
