import CoffeeHero from "@/components/Coffee-hero";
import CoffeeStory from "@/components/Coffee-story";
import CoffeeProcess from "@/components/Coffee-process";
import CoffeeVarieties from "@/components/Coffee-varieties";

export default function CoffeePage() {
  return (
    <div className="min-h-screen">
      <CoffeeHero />
      <CoffeeStory />
      <CoffeeProcess />
      <CoffeeVarieties />
    </div>
  );
}
