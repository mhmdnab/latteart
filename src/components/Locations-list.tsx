import { MapPin, Clock, Phone } from "lucide-react";
import Link from "next/link";

const locations = [
  {
    name: "Bliss Street",
    address: "Bliss Street, Hamra Beirut",
    hours: "Mon - Sun: 7 AM - 12 AM",
    phone: "+961 81 36 28 58",
    mapLink: "https://maps.app.goo.gl/cQvHG74YaS4ZMbp17", // You can replace with actual Google Maps link
    isNew: false,
  },
  {
    name: "Gemmayzeh",
    address: "Gouraud Street",
    hours: "Mon - Sun: 7 AM - 11 PM",
    phone: "+961 01 44 33 13",
    mapLink: "https://maps.app.goo.gl/kWqJjsExa2tqunBCA", // You can replace with actual Google Maps link
    isNew: true,
  },
  {
    name: "Jal El Dib",
    address: "Jal el Dib Main Street, next to Malak Al Tawouk",
    hours: "Mon - Sun: 7 AM - 11 PM",
    phone: "+961 70 87 11 55",
    mapLink: "https://maps.app.goo.gl/ZanQAeYTHocJSmLv7", // You can replace with actual Google Maps link
    isNew: false,
  },
  {
    name: "Kaslik",
    address: "Kaslik Main Street",
    hours: "Mon - Sun: 7 AM - 11 PM",
    phone: "+961 09 91 15 25",
    mapLink: "https://maps.app.goo.gl/N395NFQ6m4aAQJpWA", // You can replace with actual Google Maps link
    isNew: false,
  },
  {
    name: "Jounieh",
    address: "Jounieh Old Souk, across Bel Azur Hotel",
    hours: "Mon - Sun: 7 AM - 12 AM",
    phone: "+961 81 12 56 04",
    mapLink: "https://maps.app.goo.gl/9cfwatRzzVCbQ91g7", // You can replace with actual Google Maps link
    isNew: false,
  },
  {
    name: "Amchit Seaside Road",
    address: "Next to Total Station",
    hours: "Mon - Sun: 7 AM - 11 PM",
    phone: "+961 71 11 33 06",
    mapLink: "https://maps.app.goo.gl/w9SzYvF75oMKrpah9", // You can replace with actual Google Maps link
    isNew: false,
  },
  {
    name: "Tripoli",
    address: "Achier El Daya Road",
    hours: "Mon - Sun: 7 AM - 12 AM",
    phone: "+961 70 11 00 38",
    mapLink: "https://maps.app.goo.gl/8KcogLMpq6kGZohM9", // You can replace with actual Google Maps link
    isNew: true,
  },
  {
    name: "Beirut International Airport",
    address: "Beirut International Airport",
    hours: "24/7",
    phone: "+961 81 616 261",
    mapLink: "https://maps.app.goo.gl/ixRQgyDUHL5hqqyH8", // You can replace with actual Google Maps link
    isNew: false,
  },
  {
    name: "Drive-Thru: Halat, Amchit",
    address: "Halat, Amchit",
    hours: "Mon - Sun: 7 AM - 8 PM",
    phone: "+961 81 61 62 61",
    mapLink: "https://maps.app.goo.gl/w9SzYvF75oMKrpah9", // You can replace with actual Google Maps link
    isNew: false,
  },
];

export default function LocationsList() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto md:px-12 px-5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-amber-900 mb-2">
            Our Locations
          </h2>
          <p className="text-gray-600 mb-8">
            Find your nearest Latte Art coffee shop and enjoy our exceptional
            coffee experience.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locations.map((location, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <h3 className="text-xl font-semibold text-amber-900">
                    {location.name}
                  </h3>
                  {location.isNew && (
                    <span className="ml-3 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      New
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex items-start">
                    <MapPin className="h-4 w-4 text-amber-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700 text-sm">
                        {location.address}
                      </p>
                      <Link
                        href={location.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-600 hover:text-amber-700 text-sm hover:underline"
                      >
                        View on Map
                      </Link>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <Clock className="h-4 w-4 text-amber-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">
                      {location.hours}
                    </span>
                  </div>

                  <div className="flex items-center">
                    <Phone className="h-4 w-4 text-amber-600 mr-3 flex-shrink-0" />
                    <Link
                      href={`tel:${location.phone}`}
                      className="text-gray-700 hover:text-amber-600 text-sm transition-colors"
                    >
                      {location.phone}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-amber-50 rounded-xl p-6 border border-amber-100">
            <h3 className="text-xl font-semibold text-amber-900 mb-3 flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              General Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="font-medium text-amber-900">
                  Standard Hours:
                </div>
                <div className="text-gray-600">
                  7:00 AM - 11:00 PM / 12:00 AM
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="font-medium text-amber-900">
                  Airport Open Hours:
                </div>
                <div className="text-gray-600">Open 24/7</div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="font-medium text-amber-900">Drive-Thru:</div>
                <div className="text-gray-600">7:00 AM - 8:00 PM</div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="font-medium text-amber-900">Holiday Hours:</div>
                <div className="text-gray-600">
                  May vary, please check our social media
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
