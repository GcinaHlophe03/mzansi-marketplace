"use client";

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { searchBusinesses, BusinessResponseDto } from '@/services/businessService';
import BusinessCard from '@/components/business/BusinessCard';

const POPULAR_TAGS = [
  "plumbing", "electrical", "repairs", "solar", "braai", "hair", "braids", "mechanics", "towing", "food", "laptops"
];

const CITIES = ["Durban", "Johannesburg", "Cape Town", "Pretoria", "Bloemfontein"];

function SearchResults() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || '';
  const cityParam = searchParams.get('city') || '';

  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [selectedCity, setSelectedCity] = useState(cityParam);
  const [selectedTag, setSelectedTag] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('recommended');

  const [businesses, setBusinesses] = useState<BusinessResponseDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await searchBusinesses({
          query: searchTerm,
          categoryId: categoryParam,
          city: selectedCity,
          tag: selectedTag,
          verifiedOnly: verifiedOnly || undefined,
          minRating: minRating > 0 ? minRating : undefined,
          sortBy: sortBy
        });
        setBusinesses(data);
      } catch (err) {
        console.error("Failed loading businesses", err);
      } finally {
        setLoading(false);
      }
    }

    const timer = setTimeout(() => {
      loadData();
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm, categoryParam, selectedCity, selectedTag, verifiedOnly, minRating, sortBy]);

  // Update query state when URL parameter changes
  useEffect(() => {
    setSearchTerm(queryParam);
  }, [queryParam]);

  const sorted = businesses; // The backend already sorts it

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8">
      {/* Search Bar & Header */}
      <div className="mb-6 bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Smart Search: Type a service, suburb, tag or business name..."
            className="input flex-1 text-sm py-2.5"
          />
          <button type="submit" className="btn btn-primary px-6">
            Search
          </button>
        </form>

        {/* Popular Tags */}
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-stone-100 text-xs">
          <span className="font-bold text-stone-500">Popular Tags:</span>
          {POPULAR_TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                selectedTag === tag
                  ? "bg-emerald-800 text-white"
                  : "bg-stone-100 text-stone-700 hover:bg-emerald-100 hover:text-emerald-900"
              }`}
            >
              #{tag}
            </button>
          ))}
          {selectedTag && (
            <button onClick={() => setSelectedTag('')} className="text-red-600 font-bold underline ml-1">
              Clear Tag
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 bg-white p-5 rounded-2xl border border-stone-200 shadow-sm h-fit space-y-5">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h3 className="font-bold text-stone-900 text-base">Filter Results</h3>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCity('');
                setSelectedTag('');
                setVerifiedOnly(false);
                setMinRating(0);
                setSortBy('recommended');
              }}
              className="text-xs text-emerald-700 hover:underline font-semibold"
            >
              Reset All
            </button>
          </div>

          {/* City Selector */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
              City / Location
            </label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="input text-xs py-2"
            >
              <option value="">All Cities (Nationwide)</option>
              {CITIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input text-xs py-2"
            >
              <option value="recommended">Featured & Recommended</option>
              <option value="rating">Highest Rated ★</option>
              <option value="name">Alphabetical (A-Z)</option>
            </select>
          </div>

          {/* Rating Filter */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
              Minimum Rating
            </label>
            <div className="flex gap-1.5">
              {[0, 4, 4.5].map(r => (
                <button
                  key={r}
                  onClick={() => setMinRating(r)}
                  className={`flex-1 py-1.5 rounded text-xs font-bold border ${
                    minRating === r
                      ? "bg-emerald-800 text-white border-emerald-800"
                      : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
                  }`}
                >
                  {r === 0 ? "Any" : `${r}★+`}
                </button>
              ))}
            </div>
          </div>

          {/* Verified Toggle */}
          <div className="pt-2 border-t border-stone-100">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="rounded text-emerald-600 focus:ring-emerald-500 h-4 w-4"
              />
              <span className="text-xs font-semibold text-stone-800">Verified Businesses Only</span>
            </label>
          </div>
        </div>

        {/* Search Results List */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs sm:text-sm text-stone-600">
              Found <strong className="text-emerald-800 font-bold">{sorted.length}</strong> business listings
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="skeleton h-[280px] rounded-2xl border border-stone-200" />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <div className="text-center py-20 px-4 bg-white rounded-2xl border border-stone-200 shadow-sm">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-stone-100 text-stone-400 rounded-full mb-3 text-2xl">
                🔍
              </div>
              <h2 className="text-xl font-bold text-stone-900 mb-2">No matching businesses found</h2>
              <p className="text-xs text-stone-500 mb-5 max-w-sm mx-auto">
                Try searching for broader keywords, clearing tags, or selecting a different city.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCity('');
                  setSelectedTag('');
                  setVerifiedOnly(false);
                }}
                className="btn btn-outline btn-sm font-bold text-xs"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {sorted.map((b: any) => (
                <BusinessCard key={b.id} business={b} showFeaturedBadge={true} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-stone-50">
      <Suspense fallback={
        <div className="container py-24 text-center">
          <div className="inline-block skeleton h-8 w-64 rounded mb-8"></div>
        </div>
      }>
        <SearchResults />
      </Suspense>
    </main>
  );
}
