const coffeeBeans = [
  {
    name: "Ethiopia Yirgacheffe",
    origin: "Ethiopia",
    description:
      "Our Ethiopian Yirgacheffe is often rated as one of the world's highest quality Arabica coffee beans. It has a sweet flavor and aroma with a medium body that is sure to delight your senses.",
    flavorNotes: ["Sweet", "Floral", "Bright Acidity", "Medium Body"],
    color: "bg-yellow-100 border-yellow-300",
  },
  {
    name: "Yellow Bourbon",
    origin: "Brazil",
    description:
      "Primarily found in Brazil, our Yellow Bourbon is sweet and complex, offering hints of toffee nut, black cherry, and marzipan. It's a unique flavor profile that's sure to please any coffee lover.",
    flavorNotes: ["Toffee Nut", "Black Cherry", "Marzipan", "Sweet"],
    color: "bg-orange-100 border-orange-300",
  },
  {
    name: "Mexico El Jaguar",
    origin: "Mexico",
    description:
      "El Jaguar is grown in Siltepec, where it is harvested and processed by hand. You'll enjoy a balanced body and chocolaty and nutty flavors that are perfect for any time of day.",
    flavorNotes: ["Chocolate", "Nutty", "Balanced", "Hand-Processed"],
    color: "bg-amber-100 border-amber-300",
  },
  {
    name: "Sumatra Mandheling",
    origin: "Indonesia",
    description:
      "If you're looking for a creamy, sweet, and chocolaty experience with subtle earthy undertones, then Sumatra Mandheling is the coffee bean for you. This tropical Indonesian island is home to some of the world's most delicious coffee.",
    flavorNotes: ["Creamy", "Sweet", "Chocolaty", "Earthy"],
    color: "bg-green-100 border-green-300",
  },
];

export default function CoffeeBeans() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto md:px-12 px-5">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-4">
            Our Coffee Origins
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the unique characteristics and flavor profiles of our
            carefully selected coffee beans from around the world
          </p>
        </div>

        {/* Coffee Beans Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {coffeeBeans.map((bean, index) => (
            <div
              key={index}
              className={`${bean.color} p-8 rounded-xl border-2 hover:shadow-lg transition-all duration-300`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {bean.name}
                  </h3>
                  <p className="text-amber-700 font-medium">{bean.origin}</p>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                {bean.description}
              </p>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">
                  Flavor Notes:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {bean.flavorNotes.map((note, noteIndex) => (
                    <span
                      key={noteIndex}
                      className="bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700 shadow-sm"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
