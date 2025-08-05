"use client";

import { useState } from "react";
import { Coffee, Snowflake, Cookie, Sandwich, Cake } from "lucide-react";

const menuData = {
  hot: {
    title: "Hot Drinks",
    icon: Coffee,
    items: [
      { name: "Double Espresso", prices: { small: "2.50" } },
      {
        name: "Latte",
        prices: { small: "3.50", medium: "4.00", large: "4.50" },
      },
      {
        name: "Cappuccino",
        prices: { small: "3.50", medium: "4.00", large: "4.50" },
      },
      { name: "Flat White", prices: { small: "4.00" } },
      { name: "Cortado", prices: { small: "4.00" } },
      {
        name: "Flavored Latte",
        prices: { small: "4.00", medium: "4.50", large: "5.00" },
      },
      {
        name: "Filtered Coffee",
        prices: { small: "3.00", medium: "3.50", large: "4.00" },
      },
      {
        name: "Americano",
        prices: { small: "3.00", medium: "3.50", large: "4.00" },
      },
      {
        name: "Lebanese Coffee",
        prices: { small: "2.00", medium: "3.50", large: "4.00" },
      },
      {
        name: "Mocha/White Mocha",
        prices: { small: "4.00", medium: "4.50", large: "5.00" },
      },
      {
        name: "Nutella Latte",
        prices: { small: "4.00", medium: "4.50", large: "5.00" },
      },
      {
        name: "Hot Chocolate",
        prices: { small: "3.00", medium: "4.00", large: "4.50" },
      },
      { name: "Tea", prices: { small: "2.00", medium: "2.50", large: "3.00" } },
    ],
  },
  cold: {
    title: "Cold Drinks",
    icon: Snowflake,
    items: [
      {
        name: "Iced Americano",
        prices: { small: "3.50", medium: "4.50", large: "5.00" },
      },
      {
        name: "Iced Latte",
        prices: { small: "4.00", medium: "5.00", large: "5.50" },
      },
      {
        name: "Iced Flavored Latte",
        prices: { small: "4.50", medium: "5.00", large: "5.50" },
      },
      {
        name: "Iced Mocha",
        prices: { small: "4.50", medium: "5.50", large: "6.00" },
      },
      {
        name: "Iced White Mocha",
        prices: { small: "4.50", medium: "5.50", large: "6.00" },
      },
      {
        name: "Iced Nutella Latte",
        prices: { small: "4.50", medium: "5.50", large: "6.00" },
      },
      {
        name: "Iced Tea (Peach/Lemon)",
        prices: { small: "3.00", medium: "4.00", large: "5.00" },
      },
      { name: "Orange Juice", prices: { medium: "4.00" } },
    ],
  },
  specialty: {
    title: "Specialty Coffee",
    icon: Coffee,
    items: [
      { name: "V60", prices: { large: "5.00" } },
      { name: "Cold Brew", prices: { large: "5.00" } },
      { name: "Chemex (serves 2)", prices: { large: "8.00" } },
      { name: "French Press (serves 2)", prices: { large: "8.00" } },
      {
        name: "Spanish Latte",
        prices: { small: "4.50", medium: "5.00", large: "5.50" },
      },
    ],
  },
  milkshakes: {
    title: "Milkshakes & Smoothies",
    icon: Cookie,
    items: [
      {
        name: "Vanilla Milkshake",
        prices: { small: "4.00", medium: "4.50", large: "5.00" },
      },
      {
        name: "Chocolate Milkshake",
        prices: { small: "4.00", medium: "4.50", large: "5.00" },
      },
      {
        name: "Strawberry Milkshake",
        prices: { small: "4.00", medium: "4.50", large: "5.00" },
      },
      {
        name: "Peanut Butter Milkshake",
        prices: { small: "5.00", medium: "5.50", large: "6.00" },
      },
      {
        name: "Nutella Milkshake",
        prices: { small: "5.00", medium: "5.50", large: "6.00" },
      },
      {
        name: "Mango Smoothie",
        prices: { small: "4.00", medium: "4.50", large: "5.00" },
      },
      {
        name: "Strawberry Smoothie",
        prices: { small: "4.00", medium: "4.50", large: "5.00" },
      },
    ],
  },
  food: {
    title: "Food & Bagels",
    icon: Sandwich,
    items: [
      { name: "Labneh Bagel", prices: { single: "5.00" } },
      { name: "Cream Cheese Bagel", prices: { single: "5.00" } },
      { name: "Halloumi Pesto Bagel", prices: { single: "6.00" } },
      { name: "Turkey & Cheese Bagel", prices: { single: "6.00" } },
      { name: "Three Cheese Bagel", prices: { single: "6.00" } },
      { name: "Turkey & Cream Cheese Bagel", prices: { single: "6.00" } },
      { name: "Smoked Salmon Bagel", prices: { single: "10.00" } },
      { name: "Plain Croissant", prices: { single: "2.50" } },
      { name: "Cheese Croissant", prices: { single: "3.00" } },
      { name: "Zaatar Croissant", prices: { single: "3.00" } },
      { name: "Chocolate Croissant", prices: { single: "3.00" } },
      { name: "Almond Croissant", prices: { single: "3.50" } },
    ],
  },
  sweets: {
    title: "Sweets & Desserts",
    icon: Cake,
    items: [
      { name: "Strawberry Tart", prices: { single: "4.00" } },
      { name: "Mango Tart", prices: { single: "4.00" } },
      { name: "Chocolate Éclair", prices: { single: "3.00" } },
      { name: "Strawberry Éclair", prices: { single: "3.00" } },
      { name: "Choux à la Crème", prices: { single: "3.00" } },
      { name: "Red Velvet Brownies", prices: { single: "3.00" } },
      { name: "Oreo Brownie", prices: { single: "3.50" } },
      { name: "Chocolate Brownie", prices: { single: "4.00" } },
      { name: "Kinder Cake", prices: { single: "4.00" } },
      { name: "Red Velvet Cup", prices: { single: "3.50" } },
      { name: "Fruit Cup", prices: { single: "4.00" } },
    ],
  },
};

const categories = [
  { key: "hot", label: "Hot Drinks" },
  { key: "cold", label: "Cold Drinks" },
  { key: "specialty", label: "Specialty" },
  { key: "milkshakes", label: "Shakes & Smoothies" },
  { key: "food", label: "Food" },
  { key: "sweets", label: "Sweets" },
];

export default function MenuCategories() {
  const [activeCategory, setActiveCategory] = useState("hot");

  const currentCategory = menuData[activeCategory as keyof typeof menuData];
  const IconComponent = currentCategory.icon;

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setActiveCategory(category.key)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeCategory === category.key
                    ? "bg-amber-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-amber-100 hover:text-amber-800"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Category Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center bg-amber-100 text-amber-800 rounded-full px-4 py-2 mb-4">
              <IconComponent className="h-5 w-5 mr-2" />
              <span className="font-medium">{currentCategory.title}</span>
            </div>
          </div>

          {/* Menu Items */}
          <div className="grid gap-4">
            {currentCategory.items.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="mb-2 md:mb-0">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {item.name}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {Object.entries(item.prices).map(([size, price]) => (
                      <div key={size} className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500 capitalize">
                          {size}:
                        </span>
                        <span className="font-semibold text-amber-600">
                          ${price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-12 bg-amber-50 rounded-xl p-6 border border-amber-100">
            <h3 className="text-xl font-semibold text-amber-900 mb-4">
              Menu Information
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div>
                <h4 className="font-medium text-amber-800 mb-2">
                  Milk Options Available:
                </h4>
                <p>
                  Full Fat, Oat Milk, Coconut Milk, Lactose Free Milk, Almond
                  Milk
                </p>
              </div>
              <div>
                <h4 className="font-medium text-amber-800 mb-2">
                  Add-ons Available:
                </h4>
                <p>Extra shots, syrups, whipped cream, and more</p>
              </div>
              <div>
                <h4 className="font-medium text-amber-800 mb-2">
                  Special Dietary Options:
                </h4>
                <p>Vegan and sugar-free alternatives available</p>
              </div>
              <div>
                <h4 className="font-medium text-amber-800 mb-2">
                  Fresh Daily:
                </h4>
                <p>All pastries and food items made fresh daily</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
