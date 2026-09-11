"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getBusinesses, BusinessResponseDto } from '@/services/businessService';
import BusinessCard from '@/components/business/BusinessCard';

export default function BusinessesPage() {
  const [businesses, setBusinesses] = useState<BusinessResponseDto[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getBusinesses();
        setBusinesses(data);
      } catch (err) {
        console.error("Failed loading businesses", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filtered = businesses.filter(b => 
    b.name.toLowerCase().includes(search.toLowerCase()) || 
    (b.description && b.description.toLowerCase().includes(search.toLowerCase())) ||
    (b.city && b.city.toLowerCase().includes(search.toLowerCase())) ||
    (b.province && b.province.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <main className="min-h-screen hero-pattern">
      {/* Hero Section */}
      <section className="hero-gradient text-white pt-24 pb-16 px-4">
        <div className="container-sm text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Explore South African Businesses
          </h1>
          <p className="text-green-100 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Discover trusted local service providers, stores, accountants, handymen, and artisans near you.
          </p>
          
          <div className="relative max-w-2xl mx-auto shadow-2xl rounded-2xl overflow-hidden">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-6 w-6 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search by business name, service, or city (e.g. Durban, Plumber)..."
              className="w-full pl-12 pr-4 py-4 text-stone-900 border-none outline-none text-lg bg-white bg-opacity-95 backdrop-blur-sm placeholder-stone-400 focus:bg-white transition-colors"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Directory Section */}
      <section className="section bg-background">
        <div className="container">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="skeleton h-[320px] rounded-2xl shadow-sm border border-border" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24 px-4 bg-white rounded-3xl border border-border shadow-sm">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-stone-100 text-stone-400 rounded-full mb-4">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-stone-900 mb-2">No businesses found</h2>
              <p className="text-stone-500">We couldn't find anything matching &quot;{search}&quot;. Try adjusting your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map((b: any) => (
                <BusinessCard key={b.id} business={b} showFeaturedBadge={true} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}