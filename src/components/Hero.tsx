import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-coffee-spread.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-black/40" />

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="backdrop-blur-md bg-white/10 border-2 border-amber-900 rounded-3xl p-6 md:p-8 shadow-2xl">
          <h1 className="text-4xl md:text-5xl text-white/90 font-bold mb-6 leading-tight">
            A Masterpiece in Every Cup
            {/* <br />
            <span className="block text-amber-900">Latte Art</span> */}
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/80 leading-relaxed max-w-2xl mx-auto">
            Experience the perfect blend of artisanal coffee, fresh pastries,
            and cozy atmosphere. Every cup tells a story, every bite creates a
            memory.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/menu">
              <Button
                size="lg"
                className="bg-amber-700 hover:bg-amber-900 text-white px-8 py-3 text-lg hover:cursor-pointer"
              >
                View Our Menu
              </Button>
            </Link>
            <Link href="/locations">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-amber-900 px-8 py-3 text-lg bg-transparent hover:cursor-pointer"
              >
                Find Locations
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
