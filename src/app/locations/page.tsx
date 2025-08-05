import LocationsHero from "@/components/Locations-hero";
import LocationsList from "@/components/Locations-list";

export default function LocationsPage() {
  return (
    <div className="min-h-screen">
      <LocationsHero />
      <LocationsList />
    </div>
  );
}
