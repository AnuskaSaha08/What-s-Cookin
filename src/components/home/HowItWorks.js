export default function HowItWorks() {
  return (
    <section id="how-it-works" className="container mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-1 bg-brand-purple/20 border-2 border-brand-purple rounded-full text-xs font-bold uppercase tracking-widest text-brand-purple mb-4">
          Simple Process
        </span>
        <h2 className="text-4xl md:text-5xl font-serif font-bold">
          From Fridge to Fork<br />in <span className="text-brand-orange">3 Steps</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        {/* Step 1 */}
        <div className="bg-brand-yellow border-2 border-dark rounded-2xl p-8 card-shadow relative">
          <div className="w-14 h-14 bg-dark text-cream rounded-xl border-2 border-dark flex items-center justify-center font-serif font-bold text-2xl mb-6 btn-shadow">
            1
          </div>
          <h3 className="text-2xl font-serif font-bold mb-3">Tell Us What You Have</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Type your ingredients or snap a photo of your fridge. Our AI vision detects everything inside automatically.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-dark text-cream text-xs font-bold rounded-full">🥚 Eggs</span>
            <span className="px-3 py-1 bg-dark text-cream text-xs font-bold rounded-full">🧅 Onion</span>
            <span className="px-3 py-1 bg-dark text-cream text-xs font-bold rounded-full">🍅 Tomato</span>
            <span className="px-3 py-1 bg-white border border-dark text-xs font-bold rounded-full">+ 4 more</span>
          </div>
        </div>

        {/* Connector */}
        <div className="hidden md:flex items-center justify-center absolute top-1/2 left-[33%] -translate-y-1/2 -translate-x-1/2 w-12 z-10">
          <div className="w-full h-0.5 bg-dark border-t-2 border-dashed border-dark"></div>
          <svg className="absolute -right-2 text-dark" width="12" height="12" viewBox="0 0 12 12">
            <path d="M0 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
        </div>

        {/* Step 2 */}
        <div className="bg-brand-green border-2 border-dark rounded-2xl p-8 card-shadow md:mt-8 relative">
          <div className="w-14 h-14 bg-dark text-cream rounded-xl border-2 border-dark flex items-center justify-center font-serif font-bold text-2xl mb-6 btn-shadow">
            2
          </div>
          <h3 className="text-2xl font-serif font-bold mb-3">Set Your Preferences</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Choose cuisine, dietary filters, calorie target, spice level, and cooking time. The AI respects every constraint.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-2">
            <span className="px-3 py-1.5 bg-dark text-cream text-xs font-bold rounded-lg text-center">🥗 High Protein</span>
            <span className="px-3 py-1.5 bg-dark text-cream text-xs font-bold rounded-lg text-center">🌶️ Spicy</span>
            <span className="px-3 py-1.5 bg-dark text-cream text-xs font-bold rounded-lg text-center">⏱ Under 30 min</span>
            <span className="px-3 py-1.5 bg-dark text-cream text-xs font-bold rounded-lg text-center">🇮🇳 Indian</span>
          </div>
        </div>

        {/* Connector */}
        <div className="hidden md:flex items-center justify-center absolute top-1/2 left-[66%] -translate-y-1/2 -translate-x-1/2 w-12 z-10">
          <div className="w-full h-0.5 bg-dark border-t-2 border-dashed border-dark"></div>
          <svg className="absolute -right-2 text-dark" width="12" height="12" viewBox="0 0 12 12">
            <path d="M0 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
        </div>

        {/* Step 3 */}
        <div className="bg-brand-purple/20 border-2 border-dark rounded-2xl p-8 card-shadow relative">
          <div className="w-14 h-14 bg-dark text-cream rounded-xl border-2 border-dark flex items-center justify-center font-serif font-bold text-2xl mb-6 btn-shadow">
            3
          </div>
          <h3 className="text-2xl font-serif font-bold mb-3">Get Your Recipe</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Instantly receive a complete recipe with instructions, timers, full nutrition breakdown, and a step-by-step cooking guide.
          </p>
          <div className="mt-6 p-3 bg-white border-2 border-dark rounded-xl">
            <p className="text-xs font-bold text-brand-orange">🤖 AI Recipe Ready</p>
            <p className="font-bold text-sm mt-1">Masala Scrambled Eggs</p>
            <p className="text-xs text-gray-500 mt-0.5">6 steps &middot; 340 kcal &middot; ★★★★☆ Easy</p>
          </div>
        </div>
      </div>
    </section>
  );
}
