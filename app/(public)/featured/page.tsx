"use client";
import React, { useState } from 'react';
import Link from 'next/link';

export default function FeaturedPage() {
  // Mock featured businesses
  const [featuredBusinesses] = useState([
    {
      id: '1',
      name: 'Maboneng Boutique',
      category: 'Fashion',
      location: 'Johannesburg, GP',
      rating: 4.8,
      reviews: 124,
      bannerUrl: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80',
      themeColor: '#e11d48' // rose-600
    },
    {
      id: '2',
      name: 'Durban Spices',
      category: 'Food & Groceries',
      location: 'Durban, KZN',
      rating: 4.9,
      reviews: 89,
      bannerUrl: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80',
      themeColor: '#d97706' // amber-600
    },
    {
      id: '3',
      name: 'Kasi Tech Repairs',
      category: 'Electronics',
      location: 'Soweto, GP',
      rating: 4.7,
      reviews: 210,
      bannerUrl: '', // No banner
      themeColor: '#0284c7' // sky-600
    }
  ]);

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="container px-4 sm:px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-amber-100 text-amber-700 rounded-2xl mb-4 shadow-sm">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold text-stone-900 mb-4">Featured Businesses</h1>
          <p className="text-lg text-stone-600">Discover handpicked, top-rated local businesses offering the best products and services across South Africa.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {featuredBusinesses.map(biz => (
            <Link key={biz.id} href={`/business/${biz.id}`} className="card p-0 overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              
              <div className="h-48 relative bg-stone-200 bg-cover bg-center" style={{ 
                  backgroundColor: biz.bannerUrl ? 'transparent' : biz.themeColor,
                  backgroundImage: biz.bannerUrl ? `url(${biz.bannerUrl})` : 'none'
                }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-stone-900 shadow-sm">
                    {biz.category}
                  </div>
                  <div className="flex items-center gap-1 bg-black/40 backdrop-blur px-2 py-1 rounded-lg text-white text-sm font-semibold">
                    <span className="text-yellow-400">★</span> {biz.rating}
                  </div>
                </div>
              </div>

              <div className="p-6 relative">
                {/* Logo overlapping banner */}
                <div className="absolute -top-10 right-6 w-16 h-16 rounded-xl border-4 border-white flex items-center justify-center text-2xl font-bold bg-white shadow-md transition-transform group-hover:scale-105"
                     style={{ color: biz.themeColor }}>
                  {biz.name.charAt(0)}
                </div>
                
                <h3 className="text-xl font-bold text-stone-900 mb-1 pr-16">{biz.name}</h3>
                <p className="text-stone-500 text-sm mb-4 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {biz.location}
                </p>
                
                <div className="btn text-white w-full text-center" style={{ backgroundColor: biz.themeColor, borderColor: biz.themeColor }}>
                  View Profile
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-stone-500 mb-4">Want your business featured here?</p>
          <Link href="/dashboard/billing" className="btn btn-outline border-amber-500 text-amber-700 hover:bg-amber-50">
            Purchase Featured Spot
          </Link>
        </div>

      </div>
    </main>
  );
}
