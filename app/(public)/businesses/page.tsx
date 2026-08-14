"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getBusinesses, BusinessResponseDto } from '@/services/businessService';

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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((b: any) => {
                const banner = b.bannerImageUrl || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80';
                const logo = b.logoUrl;
                const theme = b.themeColor || '#059669';

                return (
                  <div key={b.id} className={`card card-hover flex flex-col h-full bg-white p-0 relative overflow-hidden group border border-border rounded-2xl shadow-sm ${b.isFeatured ? 'ring-2 ring-emerald-500' : ''}`}>
                    {b.isFeatured && (
                      <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-md z-10">
                        FEATURED
                      </div>
                    )}
                    
                    {/* Card Banner Header */}
                    <div className="h-36 w-full relative bg-cover bg-center" style={{ backgroundImage: `url(${banner})` }}>
                      <div className="absolute inset-0 bg-black bg-opacity-25 group-hover:bg-opacity-10 transition-all"></div>
                    </div>

                    <div className="p-6 pt-0 flex-grow relative flex flex-col">
                      {/* Logo Avatar */}
                      <div className="-mt-10 mb-4 w-16 h-16 rounded-2xl shadow-md border-4 border-white overflow-hidden bg-white flex items-center justify-center font-bold text-2xl z-10" style={{ color: theme }}>
                        {logo ? (
                          <img src={logo} alt={b.name} className="w-full h-full object-cover" />
                        ) : (
                          b.name.charAt(0).toUpperCase()
                        )}
                      </div>

                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-bold text-stone-900 group-hover:text-emerald-700 transition-colors line-clamp-1">{b.name}</h3>
                        </div>

                        <div className="flex items-center gap-1 text-stone-500 text-sm mb-3">
                          <svg className="w-4 h-4 text-emerald-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span className="font-medium">{[b.city, b.province].filter(Boolean).join(', ') || 'South Africa'}</span>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          {b.isVerified && (
                            <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <svg className="w-3.5 h-3.5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              Verified
                            </span>
                          )}
                          <span className="badge bg-stone-100 text-stone-700 flex items-center">
                            <span className="text-yellow-500 mr-1">★</span> {b.rating > 0 ? b.rating.toFixed(1) : '4.8'}
                          </span>
                        </div>

                        <p className="text-stone-600 text-sm line-clamp-2 mb-6">
                          {b.description || 'Proudly South African business ready to serve you.'}
                        </p>
                      </div>
                      
                      <div className="mt-auto pt-4 border-t border-stone-100">
                        <Link href={`/business/${b.id}`} className="btn w-full bg-stone-50 hover:bg-emerald-600 text-stone-800 hover:text-white border border-stone-200 hover:border-emerald-600 justify-between transition-all font-semibold">
                          <span>View Profile & Products</span>
                          <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </Link>
                      </div>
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