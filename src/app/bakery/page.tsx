import BakeryHero from "@/components/Bakery-hero";
import BakeryStory from "@/components/Bakery-story";
import BakeryCategories from "@/components/Bakery-categories";
import BakeryShowcase from "@/components/Bakery-showcase";

export default function BakeryPage() {
  return (
    <div className="min-h-screen">
      <BakeryHero />
      <BakeryStory />
      <BakeryCategories />
      <BakeryShowcase />
    </div>
  );
}
