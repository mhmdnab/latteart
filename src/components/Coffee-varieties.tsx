import Link from "next/link";
import { Button } from "@/components/ui/button";

const coffeeTypes = [
  {
    name: "Espresso-Based",
    description: "Rich lattes, cappuccinos, and our signature creations",
    features: ["Lattes", "Cappuccinos", "Macchiatos", "Signature Blends"],
  },
  {
    name: "Cold Coffee",
    description: "Refreshing iced coffees and cold brew options",
    features: ["Iced Coffee", "Cold Brew", "Frappés", "Iced Lattes"],
  },
  {
    name: "Traditional",
    description: "Classic filtered coffee and traditional brewing methods",
    features: ["Filtered Coffee", "French Press", "Pour Over", "Americano"],
  },
  {
    name: "Non-Coffee",
    description: "Delicious alternatives for non-coffee drinkers",
    features: ["Hot Chocolate", "Fresh Smoothies", "Iced Tea", "Herbal Teas"],
  },
];

export default function CoffeeVarieties() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-amber-900 to-orange-900 text-white">
      <div className="container mx-auto md:px-12 px-5">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Something for Everyone
          </h2>
          <div className="w-24 h-1 bg-amber-300 mx-auto mb-6"></div>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Whether you're a coffee connoisseur or prefer something different,
            we have the perfect drink for you
          </p>
        </div>

        {/* Coffee Types Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {coffeeTypes.map((type, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              <h3 className="text-2xl font-semibold mb-3 text-amber-300">
                {type.name}
              </h3>
              <p className="text-white/80 mb-4 leading-relaxed">
                {type.description}
              </p>
              <ul className="space-y-2">
                {type.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center space-x-2"
                  >
                    <div className="w-2 h-2 bg-amber-300 rounded-full"></div>
                    <span className="text-white/90 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        {/* <div className="text-center">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Experience Coffee Perfection?
          </h3>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Come visit us and experience the art of coffee like never before.
            Every drink is made to perfection and served with a smile.
          </p>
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
        </div> */}
      </div>
    </section>
  );
}
