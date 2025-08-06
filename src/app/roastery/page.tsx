import RoasteryHero from "@/components/Roastery-hero";
import RoasteryStory from "@/components/Roastery-story";
import CoffeeBeans from "@/components/Coffee-beans";
import RoasteryProcess from "@/components/Roastery-process";
import WholesaleInfo from "@/components/Wholesale-info";

export default function RoasteryPage() {
  return (
    <div className="min-h-screen">
      <RoasteryHero />
      <RoasteryStory />
      <CoffeeBeans />
      <RoasteryProcess />
      <WholesaleInfo />
    </div>
  );
}
