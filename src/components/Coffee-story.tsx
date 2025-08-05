import { Coffee, Globe, Award, Users } from "lucide-react";

export default function CoffeeStory() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="container mx-auto md:px-12 px-5">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-4">
            Our Coffee Philosophy
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto">
            At Latte Art, we take our coffee seriously. We believe that a great
            cup of coffee can transform your day.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed text-lg">
                At Latte Art, we take our coffee seriously. We believe that a
                great cup of coffee can transform your day, and that's why we
                offer specialty coffee made to the highest standards. Our coffee
                beans are sourced from all over the world and are roasted in
                small batches to ensure maximum freshness and flavor.
              </p>

              <p className="text-gray-700 leading-relaxed">
                Whether you prefer a rich and creamy latte, a refreshing iced
                coffee, or a traditional filtered coffee, we have something for
                everyone. Our baristas are trained to create the perfect cup of
                coffee every time, so you can trust that your drink will be made
                with care and expertise.
              </p>

              <p className="text-gray-700 leading-relaxed">
                If you're not a coffee drinker, don't worry – we have a wide
                selection of non-caffeinated beverages as well. From our creamy
                frappes to our fresh smoothies and refreshing iced tea, we have
                something to quench your thirst and satisfy your taste buds.
              </p>
            </div>

            {/* Quote */}
            <div className="bg-amber-600 text-white p-6 rounded-xl">
              <blockquote className="text-lg font-medium italic">
                "At Latte Art, we believe that every drink should be an
                experience. That's why we go above and beyond to make sure that
                every drink is made to perfection and served with a smile."
              </blockquote>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center group hover:shadow-xl transition-shadow">
              <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Globe className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-2">
                Global Sourcing
              </h3>
              <p className="text-gray-600">
                Premium beans from the world's finest coffee regions
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center group hover:shadow-xl transition-shadow">
              <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Coffee className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-2">
                Small Batch
              </h3>
              <p className="text-gray-600">
                Roasted in small batches for maximum freshness
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center group hover:shadow-xl transition-shadow">
              <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Award className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-2">
                Expert Craft
              </h3>
              <p className="text-gray-600">
                Trained baristas creating perfect cups every time
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center group hover:shadow-xl transition-shadow">
              <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Users className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-2">
                For Everyone
              </h3>
              <p className="text-gray-600">
                Coffee and non-coffee options for all tastes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
