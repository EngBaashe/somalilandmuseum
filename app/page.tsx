import { artifacts } from "@/app/collections/data";
import HeroSlider from "@/app/components/home/HeroSlider";
import StatsCounter from "@/app/components/home/StatsCounter";
import FeaturedArtifacts from "@/app/components/home/FeaturedArtifacts";
import ExploreMore from "@/app/components/home/ExploreMore";
import LazyVirtualTour from "@/app/components/home/LazyVirtualTour";
import NewsAndVisit from "@/app/components/home/NewsAndVisit";
import WelcomeSection from "@/app/components/home/WelcomeSection";
import BackgroundVideoSection from "@/app/components/home/BackgroundVideoSection";

// Explicit types
const heroImages: string[] = [
  "https://pub-23eefe47702c459aa85461cb882b09d1.r2.dev/museum_images/Somaliland_National_Museum.jpg",
  "https://pub-23eefe47702c459aa85461cb882b09d1.r2.dev/museum_images/hoygataariikhdasln.jpg",
];

interface Stat {
  icon: "FiAward" | "FiUsers" | "FiClock";
  value: number;
  labelKey: string;
  suffix: string;
}

const stats: Stat[] = [
  { icon: "FiAward", value: 5000, labelKey: "yearsHistory", suffix: "+" },
  { icon: "FiUsers", value: 25000, labelKey: "annualVisitors", suffix: "+" },
  { icon: "FiClock", value: 1200, labelKey: "artifactsDisplay", suffix: "" },
];

export default function HomePage() {
  const featured = artifacts.slice(0, 3).map((a) => ({
    id: a.slug,
    name: a.nameEn,
    category: a.category,
    image: a.image,
    description: a.description,
    era: a.era,
  }));

  return (
    <div className="overflow-x-hidden">
      <HeroSlider images={heroImages} />
      <WelcomeSection />
      <StatsCounter stats={stats} />
      <FeaturedArtifacts artifacts={featured} />
      <ExploreMore />
      <LazyVirtualTour />
      <NewsAndVisit />
            <BackgroundVideoSection />

    </div>
  );
}