"use client";

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { getBusinesses, BusinessResponseDto } from '@/services/businessService';

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const categoryFilter = searchParams.get('category') || '';

  const [businesses, setBusinesses] = useState<BusinessResponseDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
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

  const filtered = businesses.filter(b => {
    let matchesQuery = true;
    if (query) {
      const q = query.toLowerCase();
      matchesQuery = 
        b.name.toLowerCase().includes(q) || 
        (b.description && b.description.toLowerCase().includes(q)) ||
        (b.city && b.city.toLowerCase().includes(q));
    }
    
    // Fallback if category doesn't have an exact match in business DTO currently,
    // assuming business has a category name (or we just filter naively by description/name for now)
    // A robust backend would support ?categoryId=...
    let matchesCategory = true;
    if (categoryFilter) {
      const cat = categoryFilter.toLowerCase();
      // Temporarily doing text search on business name/desc for category as we don't have categoryName in BusinessResponseDto
      matchesCategory = 
        b.name.toLowerCase().includes(cat) || 
        (b.description && b.description.toLowerCase().includes(cat));
    }

    return matchesQuery && matchesCategory;
  });

  return (
    <div className="container py-12">
      <div className="mb-8 border-b border-border pb-6">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">
          Search Results
        </h1>
        <p className="text-stone-600">
          {query && <span>Showing results for "{query}" </span>}
          {categoryFilter && <span>in category "{categoryFilter}"</span>}
          {!query && !categoryFilter && <span>Showing all businesses</span>}
          <span className="font-semibold text-green-700 ml-2">({filtered.length} found)</span>
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array(6).fill(0).map((_, i) => (
            <div key={i} className="skeleton h-[280px] rounded-2xl shadow-sm border border-border" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24 px-4 bg-white rounded-3xl border border-border shadow-sm">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-stone-100 text-stone-400 rounded-full mb-4">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-stone-900 mb-2">No matches found</h2>
          <p className="text-stone-500 mb-6">Try adjusting your search terms or filters.</p>
          <Link href="/businesses" className="btn btn-outline">
            View All Businesses
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((b: any) => (
            <div key={b.id} className={`card card-hover flex flex-col h-full bg-white relative overflow-hidden group ${b.isFeatured ? 'ring-2 ring-green-500 ring-offset-2' : ''}`}>
              {b.isFeatured && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg shadow-sm z-10">
                  FEATURED
                </div>
              )}
              
              <div className="flex-grow">
                <h3 className="text-xl font-bold text-stone-900 group-hover:text-green-700 transition-colors line-clamp-1 mb-1">{b.name}</h3>
                
                <div className="flex flex-wrap gap-2 mb-3 mt-2">
                  {b.isVerified && (
                    <span className="badge bg-green-50 text-green-700 border border-green-200">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Verified
                    </span>
                  )}
                  <span className="badge badge-gray">★ {b.rating > 0 ? b.rating.toFixed(1) : 'New'}</span>
                </div>

                <p className="text-stone-600 text-sm line-clamp-3 mb-4">
                  {b.description || 'A proudly South African local business enterprise.'}
                </p>
                
                <div className="flex items-center gap-1.5 text-stone-500 text-sm mt-auto">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {[b.city, b.province].filter(Boolean).join(', ') || 'South Africa'}
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-stone-100">
                <Link href={`/business/${b.id}`} className="btn w-full bg-stone-50 hover:bg-green-50 text-green-800 border border-stone-200 hover:border-green-200">
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-background">
      <Suspense fallback={
        <div className="container py-24 text-center">
          <div className="inline-block skeleton h-8 w-64 rounded mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="skeleton h-[280px] rounded-2xl shadow-sm border border-border" />
            ))}
          </div>
        </div>
      }>
        <SearchResults />
      </Suspense>
    </main>
  );
}
