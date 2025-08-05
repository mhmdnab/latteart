"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import logo from "../../public/images/latte-art-logo.png";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "Bakery", href: "/bakery" },
  { name: "Coffee", href: "/coffee" },
  { name: "Menu", href: "/menu" },
  { name: "Roastery", href: "/roastery" },
  { name: "Franchise", href: "/franchise" },
  { name: "Locations", href: "/locations" },
  { name: "Blog", href: "/blog" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-20 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3">
          <Image
            src={logo}
            alt="Latte Art Coffee Shop"
            width={50}
            height={50}
            className="h-12 w-12"
          />
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-amber-900">Latte Art</span>
            {/* <span className="text-xs text-amber-700 font-medium">
              COFFEE SHOP
            </span> */}
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navigationLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-amber-900 transition-colors hover:text-amber-700 hover:underline underline-offset-4"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="h-6 w-6 text-amber-900" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[300px] sm:w-[400px] p-0 [&>button]:hidden"
          >
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <div className="flex items-center justify-between p-6 border-b border-amber-100">
              <div className="flex items-center space-x-3">
                <Image
                  src="/images/latte-art-logo.png"
                  alt="Latte Art Coffee Shop"
                  width={40}
                  height={40}
                  className="h-10 w-10"
                />
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-amber-900">
                    Latte Art
                  </span>
                  <span className="text-xs text-amber-700 font-medium">
                    COFFEE SHOP
                  </span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 shrink-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <nav className="flex flex-col p-6">
              {navigationLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-amber-900 transition-colors hover:text-amber-700 py-3 px-2 border-b border-amber-100 last:border-b-0 hover:bg-amber-50 rounded-md"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
