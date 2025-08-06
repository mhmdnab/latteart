import { Bean } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function RoasteryHero() {
  return (
    <section className="relative py-16 md:py-24 min-h-[70vh] flex items-center justify-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/roastery-hero.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 container mx-auto md:px-12 px-5 text-center text-white">
        <div className="backdrop-blur-sm bg-black/20 rounded-3xl p-6 md:p-8 border border-white/20 max-w-4xl mx-auto">
          <div className="inline-flex items-center justify-center bg-white/20 backdrop-blur-sm text-white rounded-full px-4 py-1 mb-6 border border-white/30">
            <Bean className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">
              Premium Sourcing • Expert Roasting
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Coffee
            <span className="block text-amber-300">Roastery</span>
          </h1>
          <p className="text-lg text-white/90 max-w-3xl mx-auto mb-8">
            Discover the art and science behind our exceptional coffee. From
            carefully selected beans to expert roasting techniques, every cup
            tells a story of quality and craftsmanship.
          </p>
          <Link href="/coffee">
            <Button
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 text-lg"
            >
              Learn About Our Coffee
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
