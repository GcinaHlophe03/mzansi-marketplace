"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getCategories, CategoryResponseDto } from "@/services/categoryService";

const CATEGORY_VISUALS: Record<string, { icon: string; image: string; desc: string; subcategories: string[] }> = {
  "Food & Dining": {
    icon: "🍔",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
    desc: "Restaurants, fast food, shisanyama & catering",
    subcategories: ["Restaurants", "Fast Food", "Takeaways", "Cafes", "Shisa Nyama & Braai", "Bakeries", "Catering"],
  },
  "Home Services": {
    icon: "🏠",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80",
    desc: "Plumbers, electricians, solar & home repairs",
    subcategories: ["Plumbers", "Electricians", "Carpenters", "Painters", "Solar & Inverter", "Cleaning Services"],
  },
  "Beauty, Hair & Culture": {
    icon: "💇‍♀️",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80",
    desc: "Barbers, hair salons, braiders & nail care",
    subcategories: ["Barbers", "Hair Salons & Braiders", "Wig Makers", "Nail Salons", "Spas & Massages"],
  },
  "Electronics & Technology": {
    icon: "💻",
    image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80",
    desc: "Phone shops, repairs, IT support & solar tech",
    subcategories: ["Phone Shops", "Computer Stores", "Electronics Repairs", "IT Support"],
  },
  "Automotive & Mechanics": {
    icon: "🚗",
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80",
    desc: "Mechanics, mobile auto care, car wash & spares",
    subcategories: ["Mechanics", "Auto Repairs", "Car Wash & Detailing", "Auto Spares"],
  },
};

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=600&q=80";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<CategoryResponseDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        console.error("Failed loading categories", err);
      } finally {
        setLoading(false);
      }
    }
    loadCategories();
  }, []);

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-14 px-4 text-center">
        <div className="container max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3 tracking-tight">
            Browse All Categories & Subcategories
          </h1>
          <p className="text-emerald-100 text-sm sm:text-base max-w-xl mx-auto">
            Find local South African service providers and specialized businesses by category or tag.
          </p>
        </div>
      </section>

      {/* Directory Section */}
      <section className="section py-10 px-4">
        <div className="container max-w-6xl mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array(6)
                .fill(0)
                .map((_, i) => (
                  <div key={i} className="skeleton h-64 rounded-2xl border border-stone-200" />
                ))}
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-stone-200">
              <h2 className="text-xl font-bold text-stone-800">No categories found</h2>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((c) => {
                const visual = CATEGORY_VISUALS[c.name] || {
                  icon: "🏪",
                  image: DEFAULT_IMAGE,
                  desc: "Local products and services in your area",
                  subcategories: ["General Services", "Local Stores"],
                };

                return (
                  <div
                    key={c.id}
                    className="card card-hover p-0 overflow-hidden bg-white border border-stone-200 flex flex-col justify-between"
                  >
                    {/* Visual Image Header */}
                    <div>
                      <div className="relative h-36 w-full overflow-hidden bg-stone-900">
                        <img
                          src={visual.image}
                          alt={c.name}
                          className="w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = DEFAULT_IMAGE;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
                        <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                          <span className="text-2xl">{visual.icon}</span>
                          <h3 className="text-lg font-bold text-white tracking-wide">{c.name}</h3>
                        </div>
                      </div>

                      <div className="p-4">
                        <p className="text-xs text-stone-600 mb-3">{visual.desc}</p>
                        
                        {/* Subcategories list */}
                        <div className="mb-4">
                          <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block mb-2">
                            Subcategories & Services:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {visual.subcategories.map((sub) => (
                              <Link
                                key={sub}
                                href={`/search?q=${encodeURIComponent(sub)}`}
                                className="text-[11px] font-medium bg-stone-100 hover:bg-emerald-100 hover:text-emerald-900 text-stone-700 px-2.5 py-1 rounded-full border border-stone-200 transition-all"
                              >
                                {sub}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-4 pb-4 border-t border-stone-100 pt-3 mt-auto">
                      <Link
                        href={`/businesses?category=${encodeURIComponent(c.id)}`}
                        className="btn btn-outline btn-sm w-full justify-center text-xs font-bold text-emerald-800 border-emerald-800 hover:bg-emerald-800 hover:text-white"
                      >
                        Explore {c.name} →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
