import { Globe, Award, Heart } from "lucide-react";

export default function RoasteryStory() {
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
            At Latte Art, we take pride in our specialty coffee, and that starts
            with the highest quality beans
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-gray-700 leading-relaxed text-lg text-center">
              At Latte Art, we take pride in our specialty coffee, and that
              starts with the highest quality beans. We source our beans from
              farms all around the world, including some of the most renowned
              coffee-growing regions like Ethiopia, Brazil, Mexico, and
              Indonesia.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center group">
              <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                <Globe className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-amber-900 mb-2">
                Global Sourcing
              </h3>
              <p className="text-gray-600">
                We source our beans from the world's most renowned
                coffee-growing regions, ensuring exceptional quality and unique
                flavor profiles.
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                <Award className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-amber-900 mb-2">
                Premium Quality
              </h3>
              <p className="text-gray-600">
                Every bean is carefully selected for its superior quality,
                ensuring that each cup delivers an exceptional coffee
                experience.
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                <Heart className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-amber-900 mb-2">
                Crafted with Care
              </h3>
              <p className="text-gray-600">
                Our expert roasters bring out the unique characteristics of each
                bean, creating distinctive flavor profiles that coffee lovers
                appreciate.
              </p>
            </div>
          </div>

          {/* Philosophy Statement */}
          <div className="bg-amber-600 text-white p-8 rounded-xl text-center">
            <h3 className="text-2xl font-semibold mb-4">
              Our Roasting Philosophy
            </h3>
            <p className="text-lg leading-relaxed">
              At Latte Art, we believe that every cup of coffee is an
              opportunity to experience something new and unique. Try our
              different roasts and discover your new favorite coffee today.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
