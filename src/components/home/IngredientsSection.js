export default function IngredientsSection() {
  return (
    <section id="ingredients" className="container mx-auto px-6 py-24">
      <div className="text-center mb-16 relative">
        <span className="inline-block px-4 py-1 bg-brand-green/30 border-2 border-brand-green rounded-full text-xs font-bold uppercase tracking-widest text-dark mb-4">
          Farm Fresh
        </span>
        <h2 className="text-4xl md:text-5xl font-serif font-bold relative inline-block">
          Any Ingredient.<br />
          Any <span className="text-brand-orange">Cuisine</span>.
          <svg className="absolute -bottom-4 left-0 w-full text-brand-orange" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" viewBox="0 0 300 20">
            <path d="M5 10 Q 75 2 150 10 Q 225 18 295 10" />
          </svg>
        </h2>
        <p className="text-gray-600 max-w-lg mx-auto mt-8 leading-relaxed">
          Our AI understands hundreds of ingredients across every cuisine type — from pantry staples to exotic produce.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl border-2 border-dark p-8 text-center card-shadow">
          <div className="w-24 h-24 bg-brand-yellow/30 border-2 border-dark rounded-2xl flex items-center justify-center mx-auto mb-6 text-5xl">
            🥬
          </div>
          <h3 className="text-2xl font-serif font-bold mb-4">Vegetables &<br />Proteins</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            From pantry staples like onions, garlic and tomatoes to proteins like chicken, lentils and tofu — the AI knows how to combine them into balanced, flavorful dishes.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <span className="px-2 py-1 bg-cream border border-dark rounded-full text-xs font-semibold">🧄 Garlic</span>
            <span className="px-2 py-1 bg-cream border border-dark rounded-full text-xs font-semibold">🧅 Onion</span>
            <span className="px-2 py-1 bg-cream border border-dark rounded-full text-xs font-semibold">🥦 Broccoli</span>
            <span className="px-2 py-1 bg-cream border border-dark rounded-full text-xs font-semibold">🍗 Chicken</span>
          </div>
        </div>

        {/* Card 2 (offset) */}
        <div className="bg-white rounded-2xl border-2 border-dark p-8 text-center card-shadow md:mt-10">
          <div className="w-24 h-24 bg-brand-orange/20 border-2 border-dark rounded-2xl flex items-center justify-center mx-auto mb-6 text-5xl">
            🌶️
          </div>
          <h3 className="text-2xl font-serif font-bold mb-4">Spices &<br />Seasonings</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Cumin, turmeric, paprika, garam masala — our AI understands spice profiles across Indian, Asian, Mexican, and Mediterranean cooking traditions.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <span className="px-2 py-1 bg-cream border border-dark rounded-full text-xs font-semibold">🟡 Turmeric</span>
            <span className="px-2 py-1 bg-cream border border-dark rounded-full text-xs font-semibold">🟠 Paprika</span>
            <span className="px-2 py-1 bg-cream border border-dark rounded-full text-xs font-semibold">🟤 Cumin</span>
            <span className="px-2 py-1 bg-cream border border-dark rounded-full text-xs font-semibold">🌿 Basil</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl border-2 border-dark p-8 text-center card-shadow">
          <div className="w-24 h-24 bg-brand-green/30 border-2 border-dark rounded-2xl flex items-center justify-center mx-auto mb-6 text-5xl">
            🥛
          </div>
          <h3 className="text-2xl font-serif font-bold mb-4">Dairy, Grains &<br />Pantry Staples</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Rice, pasta, flour, yogurt, cheese and oils — the AI transforms everyday pantry items into restaurant-quality meals you'd never expect.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <span className="px-2 py-1 bg-cream border border-dark rounded-full text-xs font-semibold">🍚 Rice</span>
            <span className="px-2 py-1 bg-cream border border-dark rounded-full text-xs font-semibold">🧀 Cheese</span>
            <span className="px-2 py-1 bg-cream border border-dark rounded-full text-xs font-semibold">🥛 Yogurt</span>
            <span className="px-2 py-1 bg-cream border border-dark rounded-full text-xs font-semibold">🌾 Flour</span>
          </div>
        </div>
      </div>
    </section>
  );
}
