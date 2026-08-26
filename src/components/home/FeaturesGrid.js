import Image from "next/image";

export default function FeaturesGrid() {
  return (
    <section id="features" className="container mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-1 bg-brand-orange/10 border-2 border-brand-orange rounded-full text-xs font-bold uppercase tracking-widest text-brand-orange mb-4">
          What We Offer
        </span>
        <h2 className="text-4xl md:text-5xl font-serif font-bold">
          Everything a Cook<br />
          Could <span className="heading-underline">Ever Need</span>
        </h2>
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-auto">
        {/* Feature 1: AI Recipe Generator — Large card */}
        <div className="md:col-span-7 bg-white border-2 border-dark rounded-2xl p-8 card-shadow overflow-hidden relative noise-bg">
          <div className="relative z-10">
            <span className="inline-block px-3 py-1 bg-brand-orange text-white text-xs font-bold rounded-full mb-4">
              ⭐ Core Feature
            </span>
            <h3 className="text-3xl font-serif font-bold mb-3">
              Ingredient-Based<br />Recipe Generator
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 max-w-sm">
              Type what you have — eggs, onions, leftover rice — and our AI creates a complete, ready-to-cook recipe. No more staring at your pantry wondering what to make.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-brand-yellow border border-dark rounded-full text-xs font-bold">Full Ingredient List</span>
              <span className="px-3 py-1 bg-brand-yellow border border-dark rounded-full text-xs font-bold">Step-by-Step Guide</span>
              <span className="px-3 py-1 bg-brand-yellow border border-dark rounded-full text-xs font-bold">Difficulty Level</span>
              <span className="px-3 py-1 bg-brand-yellow border border-dark rounded-full text-xs font-bold">Cook Time</span>
            </div>
          </div>
          {/* Mock UI element */}
          <div className="mt-8 p-4 bg-cream border-2 border-dark rounded-xl relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex-1 bg-white border border-dark rounded-lg px-3 py-2 text-xs text-gray-400 font-medium">egg, onion, rice, tomato, garlic...</div>
              <button className="px-4 py-2 bg-brand-orange text-white text-xs font-bold rounded-lg border border-dark btn-shadow-sm">Generate &rarr;</button>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="px-2 py-1 bg-white border border-dark rounded-full text-[10px] font-bold">🥚 Egg</span>
              <span className="px-2 py-1 bg-white border border-dark rounded-full text-[10px] font-bold">🧅 Onion</span>
              <span className="px-2 py-1 bg-white border border-dark rounded-full text-[10px] font-bold">🍚 Rice</span>
              <span className="px-2 py-1 bg-white border border-dark rounded-full text-[10px] font-bold">🍅 Tomato</span>
              <span className="px-2 py-1 bg-brand-orange/10 border border-brand-orange text-brand-orange rounded-full text-[10px] font-bold">+ Add</span>
            </div>
          </div>
          {/* Decorative blobs */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-orange/10 rounded-full blur-2xl"></div>
        </div>

        {/* Feature 2: Fridge Scanner — Tall card */}
        <div className="md:col-span-5 bg-dark border-2 border-dark rounded-2xl overflow-hidden card-shadow relative">
          <Image
            src="/fridge_scan.png"
            alt="Fridge scanner feature"
            width={500}
            height={400}
            className="w-full h-56 object-cover opacity-80"
          />
          <div className="p-6">
            <span className="inline-block px-3 py-1 bg-brand-green text-dark text-xs font-bold rounded-full mb-3 border border-dark">📸 Vision AI</span>
            <h3 className="text-2xl font-serif font-bold text-white mb-2">Fridge Image Scanner</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Snap your fridge. Gemini Vision AI detects every ingredient automatically — vegetables, proteins, sauces, and more — then generates recipes instantly.
            </p>
            <div className="mt-4 p-3 bg-white/10 border border-white/20 rounded-xl">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide mb-2">Detected Ingredients</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 bg-brand-green/20 border border-brand-green/50 text-brand-green text-[10px] font-bold rounded-full">✓ Chicken</span>
                <span className="px-2 py-0.5 bg-brand-green/20 border border-brand-green/50 text-brand-green text-[10px] font-bold rounded-full">✓ Spinach</span>
                <span className="px-2 py-0.5 bg-brand-green/20 border border-brand-green/50 text-brand-green text-[10px] font-bold rounded-full">✓ Yogurt</span>
                <span className="px-2 py-0.5 bg-brand-green/20 border border-brand-green/50 text-brand-green text-[10px] font-bold rounded-full">✓ Garlic</span>
                <span className="px-2 py-0.5 bg-white/20 border border-white/30 text-white text-[10px] font-bold rounded-full">+ Edit</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 3: Nutrition Analyzer */}
        <div className="md:col-span-4 bg-brand-green border-2 border-dark rounded-2xl p-7 card-shadow">
          <span className="inline-block px-3 py-1 bg-dark text-white text-xs font-bold rounded-full mb-4">🔥 Nutrition</span>
          <h3 className="text-2xl font-serif font-bold mb-3">Nutrition Analyzer</h3>
          <p className="text-gray-700 text-sm leading-relaxed mb-5">
            Track calories, protein, fats, and carbs per recipe. Visual charts and daily goal tracking built right in.
          </p>
          {/* Fake donut chart visual */}
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 flex-shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#0F0F0F20" strokeWidth="3" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#FF5C00" strokeWidth="3" strokeDasharray="35 65" strokeLinecap="round" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#0F0F0F" strokeWidth="3" strokeDasharray="25 75" strokeDashoffset="-35" strokeLinecap="round" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#4ADE80" strokeWidth="3" strokeDasharray="20 80" strokeDashoffset="-60" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-[10px] font-extrabold text-center leading-tight">420<br /><span className="text-[8px] font-bold text-gray-600">kcal</span></p>
              </div>
            </div>
            <div className="flex flex-col gap-1.5 text-xs font-semibold">
              <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-sm bg-brand-orange border border-dark"></span>Protein 35g</div>
              <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-sm bg-dark border border-dark"></span>Carbs 48g</div>
              <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-sm bg-brand-green border border-dark"></span>Fat 12g</div>
            </div>
          </div>
        </div>

        {/* Feature 4: Meal Planner */}
        <div id="meal-planner" className="md:col-span-5 bg-brand-yellow border-2 border-dark rounded-2xl p-7 card-shadow">
          <span className="inline-block px-3 py-1 bg-dark text-white text-xs font-bold rounded-full mb-4">📅 Weekly Planner</span>
          <h3 className="text-2xl font-serif font-bold mb-3">AI Meal Planner</h3>
          <p className="text-gray-700 text-sm leading-relaxed mb-5">
            Get a full 7-day plan of breakfast, lunch, and dinner — tailored to your fitness goals, dietary needs, and calorie budget.
          </p>
          <div className="bg-white border-2 border-dark rounded-xl overflow-hidden">
            <div className="grid grid-cols-4 text-[10px] font-bold text-center border-b-2 border-dark">
              <div className="py-1.5 border-r border-dark bg-dark text-white">Meal</div>
              <div className="py-1.5 border-r border-dark">Mon</div>
              <div className="py-1.5 border-r border-dark">Tue</div>
              <div className="py-1.5">Wed</div>
            </div>
            <div className="grid grid-cols-4 text-[9px] text-center border-b border-dark/20">
              <div className="py-2 border-r border-dark/20 font-bold bg-cream">🌅 Breakfast</div>
              <div className="py-2 border-r border-dark/20">Oats</div>
              <div className="py-2 border-r border-dark/20">Smoothie</div>
              <div className="py-2">Eggs</div>
            </div>
            <div className="grid grid-cols-4 text-[9px] text-center border-b border-dark/20">
              <div className="py-2 border-r border-dark/20 font-bold bg-cream">☀️ Lunch</div>
              <div className="py-2 border-r border-dark/20">Dal Rice</div>
              <div className="py-2 border-r border-dark/20">Wrap</div>
              <div className="py-2">Salad</div>
            </div>
            <div className="grid grid-cols-4 text-[9px] text-center">
              <div className="py-2 border-r border-dark/20 font-bold bg-cream">🌙 Dinner</div>
              <div className="py-2 border-r border-dark/20">Chicken</div>
              <div className="py-2 border-r border-dark/20">Pasta</div>
              <div className="py-2">Stir Fry</div>
            </div>
          </div>
        </div>

        {/* Feature 5: Voice Chef */}
        <div className="md:col-span-3 bg-brand-purple/20 border-2 border-dark rounded-2xl p-7 card-shadow flex flex-col justify-between">
          <div>
            <span className="inline-block px-3 py-1 bg-brand-purple text-white text-xs font-bold rounded-full mb-4">🎙️ Hands-Free</span>
            <h3 className="text-2xl font-serif font-bold mb-3">Voice Chef Assistant</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Just speak — "Give me a spicy vegetarian dinner under 20 minutes" — and get your recipe hands-free while you cook.
            </p>
          </div>
          {/* Mic visual */}
          <div className="mt-6 flex justify-center">
            <div className="relative">
              <div className="w-16 h-16 bg-brand-purple border-2 border-dark rounded-full flex items-center justify-center card-shadow cursor-pointer hover:scale-105 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="24" height="24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2H3v2a9 9 0 0 0 8 8.94V23h2v-2.06A9 9 0 0 0 21 12v-2h-2z" /></svg>
              </div>
              {/* Pulse rings */}
              <div className="absolute inset-0 rounded-full border-2 border-brand-purple/50 animate-ping"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
