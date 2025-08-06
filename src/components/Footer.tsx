import Image from "next/image";
import Link from "next/link";
import { Instagram, Music } from "lucide-react";
import logo from "../../public/images/latte-art-logo.png";
import { FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-800 py-12 border-t border-amber-900">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3 mb-6 md:mb-0">
            <Image
              src={logo}
              alt="Latte Art Coffee Shop"
              width={50}
              height={50}
              className="h-12 w-12"
            />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-amber-900">
                Latte Art
              </span>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="flex items-center space-x-6 mb-6 md:mb-0">
            <span className="text-gray-600 font-medium">Follow Us:</span>
            <Link
              href="https://instagram.com/latteart"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-700 hover:bg-amber-900 p-3 rounded-full transition-colors group"
            >
              <Instagram className="h-5 w-5 text-white group-hover:scale-110 transition-transform" />
              <span className="sr-only">Follow us on Instagram</span>
            </Link>
            <Link
              href="https://tiktok.com/@latteart"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-700 hover:bg-amber-900 p-3 rounded-full transition-colors group"
            >
              <FaTiktok className="h-5 w-5 text-white group-hover:scale-110 transition-transform" />
              <span className="sr-only">Follow us on TikTok</span>
            </Link>
          </div>

          {/* Quick Links */}
          <div className="flex items-center space-x-6 text-sm">
            <Link
              href="/menu"
              className="text-gray-600 hover:text-amber-900 transition-colors"
            >
              Menu
            </Link>
            <Link
              href="/locations"
              className="text-gray-600 hover:text-amber-900 transition-colors"
            >
              Locations
            </Link>
            <Link
              href="/coffee"
              className="text-gray-600 hover:text-amber-900 transition-colors"
            >
              Coffee
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 mt-8 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
            <p>
              This is an unofficial design concept created by{" "}
              <a className=" hover:text-amber-900" href="https://mhmdnab.dev">
                Mohamad Naboulsi
              </a>{" "}
              as a sample proposal. All rights to the logo and imagery belong to
              Latte Art
            </p>
            <p className="mt-2 md:mt-0">
              Serving exceptional coffee since 2003
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
