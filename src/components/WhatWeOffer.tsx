import Image from "next/image";
import { Coffee, Utensils, Car, Truck, Store, Clock } from "lucide-react";
import Link from "next/link";

const offerings = [
  {
    icon: Coffee,
    title: "Premium Coffee",
    description:
      "Specialty coffee drinks from classic favorites like cappuccinos and lattes to our own signature creations, plus non-coffee beverages.",
  },
  {
    icon: Utensils,
    title: "Fresh Pastries",
    description:
      "Delicious pastries and snacks made fresh daily using high-quality ingredients to complement your drink perfectly.",
  },
  {
    icon: Store,
    title: "Dine-In Experience",
    description:
      "Cozy and welcoming locations providing the perfect ambiance to relax and enjoy your drink with friends or colleagues.",
  },
  {
    icon: Car,
    title: "Drive-Thru Service",
    description:
      "Quick and convenient drive-thru service for when you're on the go but don't want to compromise on quality.",
  },
  {
    icon: Truck,
    title: "Delivery & Takeaway",
    description:
      "Enjoy our coffee and treats wherever you are with our reliable delivery and takeaway services.",
  },
  {
    icon: Clock,
    title: "Flexible Hours",
    description:
      "Extended hours across our locations to serve you whenever you need your coffee fix throughout the day.",
  },
];

export default function WhatWeOffer() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto md:px-12 px-5">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-4">
            What We Offer
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto">
            A unique and immersive coffee experience that sets us apart from
            traditional coffee shops
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/images/hero-coffee-spread.jpg"
                alt="Latte Art coffee and food spread"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-amber-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-bold text-sm">Premium Quality</span>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6 order-1 lg:order-2">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed text-lg">
                At Latte Art, we offer a unique and immersive coffee experience
                that sets us apart from traditional coffee shops. We source the
                highest quality coffee beans from premium coffee-growing regions
                around the world, and our expert baristas take great care in
                preparing each cup with precision and artistry.
              </p>

              <p className="text-gray-700 leading-relaxed">
                Our menu features a diverse range of specialty coffee drinks,
                from classic favorites like cappuccinos and lattes to our own
                signature creations. We also offer a variety of non-coffee
                beverages, such as hot chocolate and fresh smoothies, to cater
                to every taste.
              </p>

              <p className="text-gray-700 leading-relaxed">
                In addition to our coffee and beverage options, we also offer a
                range of delicious pastries and snacks to complement your drink.
                All of our pastries are made fresh daily using high-quality
                ingredients, ensuring a delicious and satisfying treat.
              </p>
            </div>

            {/* Call to Action */}
            <div className="pt-4">
              <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-r-lg">
                <p className="text-amber-800 font-medium">
                  "At Latte Art, we believe that coffee is more than just a
                  drink; it's an experience. Visit us today and discover why we
                  are the go-to destination for specialty coffee in Lebanon."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offerings.map((offering, index) => {
            const IconComponent = offering.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 border border-amber-100"
              >
                <div className="bg-white rounded-full w-14 h-14 flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg transition-shadow">
                  <IconComponent className="h-7 w-7 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-amber-900 mb-3">
                  {offering.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {offering.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-amber-900 text-white py-12 px-8 rounded-2xl">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-amber-100 mb-6 max-w-2xl mx-auto">
              Whether you're catching up with friends or taking a break from
              work, we offer dine-in, takeaway, drive-thru, and delivery
              services so you can enjoy our coffee and treats no matter where
              you are.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={"/locations"}
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Find a Location
              </Link>
              <Link
                href={"/menu"}
                className="border-2 border-amber-100 text-amber-100 hover:bg-amber-100 hover:text-amber-900 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                View Menu
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
