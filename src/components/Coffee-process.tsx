import { Bean, Flame, Droplets, Heart } from "lucide-react";

const processSteps = [
  {
    icon: Bean,
    title: "Premium Sourcing",
    description:
      "We carefully select the finest coffee beans from premium coffee-growing regions around the world.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Flame,
    title: "Small Batch Roasting",
    description:
      "Our beans are roasted in small batches to ensure maximum freshness and optimal flavor development.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Droplets,
    title: "Expert Brewing",
    description:
      "Our trained baristas use precision techniques to extract the perfect flavor from every bean.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Heart,
    title: "Served with Care",
    description:
      "Every cup is crafted with attention to detail and served with genuine care and expertise.",
    color: "bg-red-100 text-red-600",
  },
];

export default function CoffeeProcess() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto md:px-12 px-5">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-4">
            Our Coffee Journey
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From bean to cup, every step in our process is designed to deliver
            an extraordinary coffee experience
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div
                    className={`w-20 h-20 rounded-full ${step.color} flex items-center justify-center mx-auto group-hover:scale-110 transition-transform shadow-lg`}
                  >
                    <IconComponent className="h-10 w-10" />
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-amber-200 -translate-x-1/2"></div>
                  )}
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
