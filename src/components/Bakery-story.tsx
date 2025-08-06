import Image from "next/image";

export default function BakeryStory() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="container mx-auto md:px-12 px-5">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-4">
            Our In-House Bakery
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto">
            Where all of our delicious baked goods are made fresh daily using
            only the finest ingredients
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/images/bakery-bagel.jpg"
                alt="Delicious loaded bagel sandwich with fresh ingredients"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-amber-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-bold text-sm">Made Fresh Daily</span>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6 order-1 lg:order-2">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed text-lg">
                Our in-house bakery is where all of our delicious baked goods
                are made fresh daily using only the finest ingredients. We take
                pride in crafting the perfect balance of flavors in each and
                every one of our treats.
              </p>

              <p className="text-gray-700 leading-relaxed">
                Our menu features a wide variety of sweet and savory baked goods
                to satisfy any craving. Our freshly baked bagels are a customer
                favorite, with options ranging from classic plain to zaatar
                bagels. Pair your bagel with labneh, cream cheeses, or turkey &
                cheese for the ultimate breakfast experience.
              </p>

              <p className="text-gray-700 leading-relaxed">
                For those with a sweet tooth, we offer a variety of muffins,
                cookies, and brownies. Our layered cookie and brownie creations
                are especially popular, featuring unique flavor combinations
                that are sure to please. Don't miss out on our best-selling
                Choco-Red Velvet Brownie or everyone's favorite, the Cookies n'
                Cream Brookie.
              </p>
            </div>

            {/* Highlight Box */}
            <div className="bg-amber-600 text-white p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3">
                Our Baking Philosophy
              </h3>
              <p className="leading-relaxed">
                At Latte Art, we believe that the best baked goods start with
                the best ingredients. That's why we source only the finest
                ingredients to create our treats, made with care and attention
                to detail.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
