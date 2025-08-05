import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CoffeeHero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/coffee-pouring.jpg"
          alt="Artisan coffee being poured with beautiful latte art"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="backdrop-blur-sm bg-black/20 rounded-3xl p-6 md:p-8 border border-white/20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Discover the Art of
            <span className="block text-amber-300">Extraordinary Coffee</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 leading-relaxed max-w-3xl mx-auto opacity-90">
            Where passion meets precision, and every cup tells a story of
            craftsmanship, quality, and dedication to the perfect coffee
            experience.
          </p>
          <Link href="/menu">
            <Button
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 text-lg"
            >
              Explore Our Coffee Menu
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
