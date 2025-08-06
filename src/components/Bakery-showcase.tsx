import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BakeryShowcase() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-amber-900 to-orange-900 text-white">
      <div className="container mx-auto md:px-12 px-5 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6">
          Crafted with Care & Expertise
        </h2>
        <div className="w-24 h-1 bg-amber-300 mx-auto mb-8"></div>

        <div className="max-w-4xl mx-auto mb-12">
          <p className="text-xl text-white/90 leading-relaxed mb-6">
            We take pride in baking everything in-house, from our bagels to our
            croissants and everything in between. Our skilled bakers work
            tirelessly to create treats that are not only delicious but also
            beautiful to look at.
          </p>

          <p className="text-lg text-white/80 leading-relaxed">
            Whether you're in the mood for a classic pastry or something more
            unique, we have something for everyone. Stop by Latte Art today and
            discover the perfect treat to complement your coffee. With so many
            delicious options to choose from, you're sure to find something that
            will satisfy your cravings.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/menu">
            <Button
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 text-lg"
            >
              View Full Menu
            </Button>
          </Link>
          <Link href="/locations">
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-amber-900 px-8 py-3 text-lg bg-transparent"
            >
              Find a Location
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
