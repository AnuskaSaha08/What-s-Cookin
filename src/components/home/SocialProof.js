export default function SocialProof() {
  return (
    <section className="container mx-auto px-6 py-16">
      <div className="bg-dark text-white border-2 border-dark rounded-2xl p-10 md:p-16 card-shadow relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-green/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-3 py-1 bg-brand-yellow text-dark text-xs font-bold rounded-full mb-6 border border-dark">
              ❤️ Loved by Cooks
            </span>
            <h2 className="text-4xl font-serif font-bold mb-4">"What's Cookin' changed how I think about leftovers."</h2>
            <p className="text-gray-400 leading-relaxed text-sm">
              Before this app, I'd throw away perfectly good ingredients because I didn't know what to do with them. Now I just snap my fridge and get 5 recipe options in seconds.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <div className="w-10 h-10 bg-brand-orange rounded-full border-2 border-white flex items-center justify-center text-white font-bold text-sm">A</div>
              <div>
                <p className="font-bold text-sm">Ananya R.</p>
                <p className="text-xs text-gray-400">Home Cook, Bangalore</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-5 bg-white/10 border border-white/20 rounded-xl">
              <p className="text-3xl font-extrabold text-brand-yellow">50K+</p>
              <p className="text-sm text-gray-400 mt-1">Recipes Generated</p>
            </div>
            <div className="p-5 bg-white/10 border border-white/20 rounded-xl">
              <p className="text-3xl font-extrabold text-brand-green">4.9★</p>
              <p className="text-sm text-gray-400 mt-1">Average Rating</p>
            </div>
            <div className="p-5 bg-white/10 border border-white/20 rounded-xl">
              <p className="text-3xl font-extrabold text-brand-orange">12K+</p>
              <p className="text-sm text-gray-400 mt-1">Active Cooks</p>
            </div>
            <div className="p-5 bg-white/10 border border-white/20 rounded-xl">
              <p className="text-3xl font-extrabold text-brand-purple">30%</p>
              <p className="text-sm text-gray-400 mt-1">Less Food Waste</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
