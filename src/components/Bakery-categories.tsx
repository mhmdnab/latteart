import { Croissant, Cookie, Sandwich, Cake } from "lucide-react";

const bakeryCategories = [
  {
    icon: Sandwich,
    title: "Fresh Bagels",
    description:
      "From classic plain to everything bagels, topped with labneh, cream cheese, or savory combinations",
    items: [
      "Plain Bagels",
      "Everything Bagels",
      "Zaatar Bagels",
      "Sesame Bagels",
    ],
  },
  {
    icon: Croissant,
    title: "Artisan Croissants",
    description:
      "Buttery, flaky croissants baked fresh daily with sweet and savory filling options",
    items: [
      "Plain Croissant",
      "Chocolate Croissant",
      "Almond Croissant",
      "Cheese Croissant",
    ],
  },
  {
    icon: Cookie,
    title: "Cookies & Brownies",
    description:
      "Indulgent treats including our famous layered creations and unique flavor combinations",
    items: [
      "Choco-Red Velvet Brownie",
      "Cookies n' Cream Brookie",
      "Classic Brownies",
      "Specialty Cookies",
    ],
  },
  {
    icon: Cake,
    title: "Sweet Pastries",
    description:
      "Delicate pastries and desserts perfect for pairing with your favorite coffee drink",
    items: ["Muffins", "Tarts", "Éclairs", "Seasonal Specials"],
  },
];

export default function BakeryCategories() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto md:px-12 px-5">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-4">
            What We Bake
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From savory breakfast options to sweet afternoon treats, we have
            something for every craving
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {bakeryCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-xl hover:shadow-lg transition-all duration-300 border border-amber-100"
              >
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mb-6 shadow-md">
                  <IconComponent className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-2xl font-semibold text-amber-900 mb-4">
                  {category.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {category.description}
                </p>
                <ul className="space-y-2">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
