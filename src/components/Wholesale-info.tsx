import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Building, Mail, Phone } from "lucide-react";

export default function WholesaleInfo() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-amber-900 to-orange-900 text-white">
      <div className="container mx-auto md:px-12 px-5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center bg-white/20 backdrop-blur-sm text-white rounded-full px-4 py-1 mb-6 border border-white/30">
            <Building className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Business Solutions</span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Wholesale Coffee Solutions
          </h2>
          <div className="w-24 h-1 bg-amber-300 mx-auto mb-8"></div>

          <p className="text-xl text-white/90 leading-relaxed mb-8">
            Additionally, our roastery also offers wholesale options for
            businesses and cafes looking to serve high-quality coffee to their
            customers. Bring the Latte Art experience to your establishment.
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-8 border border-white/20">
            <h3 className="text-2xl font-semibold mb-4">
              What We Offer Businesses:
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div>
                <h4 className="font-semibold text-amber-300 mb-2">
                  Premium Coffee Beans
                </h4>
                <p className="text-white/80">
                  Freshly roasted beans from our signature blends and single
                  origins
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-amber-300 mb-2">
                  Custom Roasting
                </h4>
                <p className="text-white/80">
                  Tailored roasting profiles to match your business needs
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-amber-300 mb-2">
                  Training & Support
                </h4>
                <p className="text-white/80">
                  Barista training and ongoing support for your team
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-amber-300 mb-2">
                  Flexible Delivery
                </h4>
                <p className="text-white/80">
                  Regular delivery schedules to keep your business stocked
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="mailto:info@latteartlb.com">
              <Button
                size="lg"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 text-lg"
              >
                <Mail className="h-5 w-5 mr-2" />
                Contact for Wholesale
              </Button>
            </Link>
            <p className="text-white/80">
              Email us at{" "}
              <Link
                href="mailto:info@latteartlb.com"
                className="text-amber-300 hover:underline"
              >
                info@latteartlb.com
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
