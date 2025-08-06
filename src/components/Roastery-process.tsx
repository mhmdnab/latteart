import { Flame, Eye, Clock, CupSodaIcon as Cup } from "lucide-react";

const processSteps = [
  {
    icon: Eye,
    title: "Bean Selection",
    description:
      "We carefully select only the highest quality beans from renowned coffee-growing regions worldwide.",
  },
  {
    icon: Flame,
    title: "Expert Roasting",
    description:
      "Our skilled roasters bring out the unique characteristics of each bean through precise roasting techniques.",
  },
  {
    icon: Clock,
    title: "Perfect Timing",
    description:
      "Each roast is timed to perfection to achieve the optimal flavor profile and aroma for every bean variety.",
  },
  {
    icon: Cup,
    title: "Quality Testing",
    description:
      "Every batch is carefully tested to ensure it meets our high standards before reaching your cup.",
  },
];

export default function RoasteryProcess() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-50 to-amber-50">
      <div className="container mx-auto md:px-12 px-5">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-4">
            Our Roasting Process
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From bean selection to the perfect roast, every step is carefully
            crafted to deliver exceptional coffee
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform shadow-lg border-4 border-amber-200">
                    <IconComponent className="h-10 w-10 text-amber-600" />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-amber-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-amber-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
