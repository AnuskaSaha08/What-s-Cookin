import Hero from "@/components/home/Hero";
import TickerTape from "@/components/home/TickerTape";
import RecommendationFeed from "@/components/recommendations/RecommendationFeed";
import HowItWorks from "@/components/home/HowItWorks";
import FeaturesGrid from "@/components/home/FeaturesGrid";
import IngredientsSection from "@/components/home/IngredientsSection";
import RecipeRemix from "@/components/home/RecipeRemix";
import SocialProof from "@/components/home/SocialProof";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <TickerTape />
      <RecommendationFeed />
      <HowItWorks />
      <FeaturesGrid />
      <IngredientsSection />
      <RecipeRemix />
      <SocialProof />
      <FinalCTA />
    </main>
  );
}
