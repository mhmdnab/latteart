import { MapPin } from "lucide-react";

export default function LocationsHero() {
  return (
    <section className="relative py-16 md:py-24 min-h-[60vh] flex items-center justify-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/locations-hero.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-amber-900/80" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="inline-flex items-center justify-center bg-white/20 backdrop-blur-sm text-white rounded-full px-4 py-1 mb-6 border border-white/30">
          <MapPin className="h-4 w-4 mr-2" />
          <span className="text-sm font-medium">
            10 Locations Across Lebanon
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Find a Latte Art Near You
        </h1>
        <p className="text-lg text-white/90 max-w-2xl mx-auto">
          Visit one of our cozy locations and experience the perfect blend of
          artisanal coffee, fresh pastries, and welcoming atmosphere.
        </p>
      </div>
    </section>
  );
}
