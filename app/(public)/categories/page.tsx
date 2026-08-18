"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getCategories, CategoryResponseDto } from "@/services/categoryService";

const CATEGORY_Visuals: Record<string, { icon: string; image: string; desc: string }> = {
  Electronics: {
    icon: "💻",
    image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80",
    desc: "Laptops, phones, repair & gadgets",
  },
  Automotive: {
    icon: "🚗",
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80",
    desc: "Mechanics, panel beaters & spare parts",
  },
  "Home Services": {
    icon: "🏠",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80",
    desc: "Plumbers, electricians & home repairs",
  },
  Food: {
    icon: "🍔",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
    desc: "Spaza shops, bakeries, shisanyama & catering",
  },
  Health: {
    icon: "💊",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80",
    desc: "Pharmacies, wellness & local clinics",
  },
  Fashion: {
    icon: "👗",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80",
    desc: "Traditional wear, tailors & local boutiques",
  },
  Beauty: {
    icon: "💄",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80",
    desc: "Hair salons, barbershops & nail care",
  },
  Education: {
    icon: "📚",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
    desc: "Tutors, driving schools & skills training",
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
    <main className="min-h-screen hero-pattern">
      {/* Hero Section */}
      <section className="hero-gradient text-white pt-20 pb-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
          Explore Business Categories
        </h1>
        <p className="text-green-100 text-lg md:text-xl mb-0 max-w-2xl mx-auto">
          Discover trusted local South African service providers and stores.
        </p>
      </section>

      {/* Directory Section */}
      <section className="section bg-background">
        <div className="container max-w-6xl">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array(9)
                .fill(0)
                .map((_, i) => (
                  <div key={i} className="skeleton h-56 rounded-2xl border border-border" />
                ))}
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center py-24 px-4 bg-white rounded-3xl border border-border shadow-sm">
              <h2 className="text-2xl font-bold text-stone-900 mb-2">No categories available</h2>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((c) => {
                const visual = CATEGORY_Visuals[c.name] || {
                  icon: "🏪",
                  image: DEFAULT_IMAGE,
                  desc: "Local products and services in your area",
                };

                return (
                  <Link
                    href={`/businesses?category=${encodeURIComponent(c.id)}`}
                    key={c.id}
                    className="card card-hover p-0 overflow-hidden bg-white group cursor-pointer border border-stone-200"
                  >
                    {/* Visual Image Header */}
                    <div className="relative h-36 w-full overflow-hidden bg-stone-900">
                      <img
                        src={visual.image}
                        alt={c.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = DEFAULT_IMAGE;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 to-transparent" />
                      <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                        <span className="text-2xl">{visual.icon}</span>
                        <h3 className="text-xl font-extrabold text-white tracking-wide">{c.name}</h3>
                      </div>
                    </div>

                    <div className="p-5">
                      <p className="text-sm text-stone-600 mb-4">{visual.desc}</p>
                      <span className="text-xs font-bold text-green-700 group-hover:text-green-800 flex items-center gap-1">
                        Browse Listings →
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
