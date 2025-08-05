import Image from "next/image";
import { Coffee, MapPin, Heart, Award } from "lucide-react";

export default function About() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="container mx-auto md:px-12 px-5">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-4">
            Welcome to Latte Art
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-amber-700 max-w-2xl mx-auto">
            A specialty coffee concept that has been crafting exceptional
            experiences since 2003
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed">
                Welcome to Latte Art, a specialty coffee concept in Lebanon that
                has been serving the finest coffee since 2003. From our humble
                beginnings as a kiosk, we have successfully expanded to 10 prime
                locations across the country that offer dine-in, takeaway,
                drive-thru, and delivery services.
              </p>

              <p className="text-gray-700 leading-relaxed">
                At Latte Art, we are dedicated to providing an exceptional
                coffee experience that goes beyond traditional coffee shops. Our
                commitment to quality is reflected in every cup of coffee we
                serve, which is made using the highest quality beans sourced
                from premium coffee-growing regions around the world.
              </p>

              <p className="text-gray-700 leading-relaxed">
                We believe that coffee is more than just a beverage; it's an
                experience. That's why we offer a diverse range of options to
                suit any taste. Whether you're looking for a sweet treat to
                elevate your mood or a warm cup of freshly brewed specialty
                coffee that will transport you to the highest mountaintops,
                there's something for everyone at Latte Art.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600 mb-2">
                  2003
                </div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">
                  Founded
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600 mb-2">
                  10+
                </div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">
                  Locations
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/images/about-couple.jpg"
                alt="Happy customers enjoying Latte Art coffee"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-6 max-w-xs">
              <div className="flex items-center space-x-3">
                <div className="bg-amber-100 p-2 rounded-full">
                  <Heart className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    Customer Love
                  </div>
                  <div className="text-sm text-gray-600">
                    Every cup tells a story
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center group">
            <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
              <Coffee className="h-8 w-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-semibold text-amber-900 mb-2">
              Premium Quality
            </h3>
            <p className="text-gray-600">
              Our expert baristas take great care in preparing each cup with
              precision and artistry, ensuring every sip is flavorful and
              satisfying.
            </p>
          </div>

          <div className="text-center group">
            <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
              <MapPin className="h-8 w-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-semibold text-amber-900 mb-2">
              Convenient Locations
            </h3>
            <p className="text-gray-600">
              Our cozy and welcoming locations are the perfect place to relax
              and enjoy your favorite drink, with multiple service options
              available.
            </p>
          </div>

          <div className="text-center group">
            <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
              <Award className="h-8 w-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-semibold text-amber-900 mb-2">
              Complete Experience
            </h3>
            <p className="text-gray-600">
              We also offer a range of delicious pastries and snacks to pair
              with your drink, creating a complete coffee experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
