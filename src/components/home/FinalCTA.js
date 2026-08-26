import Button from "@/components/ui/Button";

export default function FinalCTA() {
  return (
    <section className="container mx-auto px-6 py-20">
      <div className="bg-brand-orange border-2 border-dark rounded-2xl p-12 md:p-20 text-center card-shadow relative overflow-hidden noise-bg">
        <div className="absolute top-0 right-0 w-56 h-56 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-10 w-40 h-40 bg-dark/10 rounded-full blur-2xl"></div>
        <div className="relative z-10">
          <span className="inline-block px-4 py-1.5 bg-white/20 border border-white/40 rounded-full text-white text-xs font-bold uppercase tracking-widest mb-8">
            Start For Free
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
            Stop Wondering.<br />Start <span className="italic">Cooking</span>.
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-md mx-auto leading-relaxed">
            Join 12,000+ home cooks who turned their random ingredients into delicious meals using AI.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/generate" variant="secondary" size="lg">
              Get Started Free &rarr;
            </Button>
            <Button href="#features" variant="outline" size="lg">
              See the Menu
            </Button>
          </div>
          <p className="text-white/60 text-xs mt-6">
            No credit card required &middot; Free plan available &middot; Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
