"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCategories, CategoryResponseDto } from '@/services/categoryService';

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
      <section className="hero-gradient text-white pt-24 pb-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
          Browse by Category
        </h1>
        <p className="text-green-100 text-lg md:text-xl mb-0 max-w-2xl mx-auto">
          Find exactly what you're looking for across our diverse marketplace.
        </p>
      </section>

      {/* Directory Section */}
      <section className="section bg-background">
        <div className="container max-w-5xl">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array(9).fill(0).map((_, i) => (
                <div key={i} className="skeleton h-32 rounded-2xl shadow-sm border border-border" />
              ))}
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center py-24 px-4 bg-white rounded-3xl border border-border shadow-sm">
              <h2 className="text-2xl font-bold text-stone-900 mb-2">No categories available</h2>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((c) => (
                <Link 
                  href={`/search?category=${encodeURIComponent(c.name)}`} 
                  key={c.id} 
                  className="card card-hover flex items-center p-6 bg-white group cursor-pointer"
                >
                  <div className="w-14 h-14 bg-green-50 text-green-700 rounded-xl flex items-center justify-center mr-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-stone-900 group-hover:text-green-700 transition-colors line-clamp-1">{c.name}</h3>
                    <p className="text-sm text-stone-500 mt-1">Explore businesses →</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
